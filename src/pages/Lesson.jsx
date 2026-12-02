import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { findLesson } from "../data/course.js";
import { videoDaAula } from "../data/videos.js";
import { questionBanksByLesson } from "../data/questions/index.js";
import { VideoPlayer } from "../components/VideoPlayer.jsx";
import { Exercicio } from "../components/Exercicio.jsx";
import { QuizResult } from "../components/QuizResult.jsx";
import { IconeConcluido } from "../components/IconesStatus.jsx";
import { moduleTheme } from "../styles/moduleTheme.js";
import { IconeCurso } from "../components/IconeCurso.jsx";
import { useCourseState } from "../state/useCourseState.js";
import { buildQuizSession } from "../lib/quiz.js";
import { QUESTIONS_PER_LESSON_QUIZ } from "../lib/constants.js";
import { getNextStepInModule, isLessonApproved } from "../lib/rules.js";

// A key recria a página a cada aula; sem ela, o resultado da aula anterior
// continuava na tela e escondia o exercício da seguinte.
export default function Lesson() {
  const { moduleId, lessonId } = useParams();
  return <ConteudoDaAula key={`${moduleId}/${lessonId}`} />;
}

function ConteudoDaAula() {
  const { moduleId, lessonId } = useParams();
  const { state, registrarProgressoVideo, concluirVideo, enviarQuizAula } = useCourseState();
  const navigate = useNavigate();
  const [quizAttempt, setQuizAttempt] = useState(0);
  const [quizResult, setQuizResult] = useState(null);
  const [refazendoExercicio, setRefazendoExercicio] = useState(false);

  const { courseModule, lesson } = findLesson(moduleId, lessonId);
  const questionBank = questionBanksByLesson[lessonId];
  const watchedSecondsRef = useRef(0);
  const exercicioRef = useRef(null);
  const exercicioVisivelAntesRef = useRef(null);

  const quizSession = useMemo(
    () =>
      questionBank
        ? buildQuizSession(questionBank, QUESTIONS_PER_LESSON_QUIZ, { comExplicacao: true })
        : [],
    [lessonId, quizAttempt],
  );

  const handleProgress = useCallback(
    (seconds) => {
      watchedSecondsRef.current = seconds;
      registrarProgressoVideo(moduleId, lessonId, seconds);
    },
    [moduleId, lessonId, registrarProgressoVideo],
  );

  const handleWatchedThreshold = useCallback(() => {
    concluirVideo(moduleId, lessonId, watchedSecondsRef.current);
  }, [moduleId, lessonId, concluirVideo]);

  const lessonState = state.modules[moduleId]?.lessons[lessonId];
  const emRevisao = isLessonApproved(state, moduleId, lessonId);
  const mostrarExercicio =
    !quizResult && Boolean(emRevisao ? refazendoExercicio : lessonState?.completed);

  useEffect(() => {
    const apareceuAgora = exercicioVisivelAntesRef.current === false && mostrarExercicio;
    exercicioVisivelAntesRef.current = mostrarExercicio;
    if (apareceuAgora) {
      const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      exercicioRef.current?.scrollIntoView({
        behavior: semMovimento ? "auto" : "smooth",
        block: "start",
      });
    }
  }, [mostrarExercicio]);

  if (!courseModule || !lesson) {
    return <Navigate to="/grade" replace />;
  }

  const theme = moduleTheme[moduleId];
  const lessonNumber = courseModule.lessons.findIndex((item) => item.id === lessonId) + 1;
  const videoId = videoDaAula(lessonId);

  function handleQuizSubmit(answers) {
    setQuizResult(enviarQuizAula(moduleId, lessonId, quizSession, answers));
  }

  function handleRetry() {
    setQuizResult(null);
    setQuizAttempt((value) => value + 1);
  }

  function refazerExercicio() {
    setQuizResult(null);
    setQuizAttempt((value) => value + 1);
    setRefazendoExercicio(true);
  }

  // Ao fim do vídeo o exercício sempre volta. Não interrompe quem já está
  // respondendo nem apaga um resultado aprovado que ainda está na tela.
  function handleVideoEnded() {
    if (mostrarExercicio || quizResult?.passed) return;
    if (quizResult) handleRetry();
    else if (emRevisao) refazerExercicio();
  }

  function goToNext() {
    const next = getNextStepInModule(state, moduleId);
    if (next.type === "lesson") {
      navigate(`/modulo/${moduleId}/aula/${next.lessonId}`);
    } else {
      navigate(`/modulo/${moduleId}`);
    }
  }

  const comAtividade = mostrarExercicio || Boolean(quizResult);

  return (
    <div className="mx-auto w-full max-w-[76rem] px-4 py-10 sm:py-14 lg:flex lg:flex-1 lg:flex-col lg:px-8 lg:py-4">
      <div
        className={`lg:grid lg:flex-1 lg:content-center lg:gap-x-6 ${
          comAtividade
            ? `lg:items-start ${quizResult ? "lg:grid-cols-[1.25fr_1fr]" : "lg:grid-cols-[1fr_1.35fr] lg:grid-rows-[auto_1fr]"}`
            : "lg:mx-auto lg:w-[min(100%,(100vh-15.4rem)*16/9)] lg:grid-cols-[1fr_auto] lg:items-center"
        }`}
      >
        <div className="min-w-0">
          <Link
            to={`/modulo/${moduleId}`}
            className="font-mono text-sm uppercase tracking-widest text-muted hover:text-ink"
          >
            ← {courseModule.titulo}
          </Link>

          <header className="mb-6 mt-3 flex items-center gap-4 lg:mb-4">
            <IconeCurso id={moduleId} className="h-16 w-16" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="font-mono text-sm text-muted">
                  Aula {lessonNumber} de {courseModule.lessons.length}
                </p>
                {emRevisao && (
                  <p
                    className={`flex animate-surgir items-center gap-1.5 text-sm font-medium ${theme.text}`}
                  >
                    <IconeConcluido />
                    Aula concluída
                  </p>
                )}
              </div>
              <h1 className="mt-1 font-display text-3xl font-black tracking-tight text-ink">
                {lesson.titulo}
              </h1>
            </div>
          </header>
        </div>

        <div className={`min-w-0 lg:row-start-2 ${comAtividade ? "" : "lg:col-span-2"}`}>
          {videoId ? (
            <VideoPlayer
              youtubeId={videoId}
              initialSeconds={lessonState.completed ? 0 : lessonState.watchedSeconds}
              onProgress={handleProgress}
              onWatchedThreshold={handleWatchedThreshold}
              onEnded={handleVideoEnded}
            />
          ) : (
            <p className="border border-dashed border-line px-5 py-10 text-center text-base text-muted">
              O vídeo desta aula ainda não está disponível. Volte em breve.
            </p>
          )}
        </div>

        <section
          ref={exercicioRef}
          className={`mt-10 scroll-mt-6 lg:col-start-2 lg:row-start-1 lg:mt-0 ${
            mostrarExercicio
              ? "lg:row-span-2"
              : quizResult
                ? "lg:!row-start-2 lg:self-stretch lg:[&>div]:h-full"
                : "lg:mb-4 lg:max-w-[29rem]"
          }`}
        >
          {emRevisao && !mostrarExercicio && !quizResult && (
            <div className="animate-surgir">
              <p className="mt-1 text-base text-muted lg:hidden">
                Você já passou nesta aula. Reveja o vídeo quantas vezes quiser — o exercício só se
                você quiser treinar de novo.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 lg:mt-0 lg:flex-nowrap">
                <button
                  type="button"
                  onClick={refazerExercicio}
                  className="min-h-11 rounded border border-ink bg-transparent px-5 py-2.5 font-display font-bold lg:px-4 lg:whitespace-nowrap text-ink transition-colors hover:bg-ink/10"
                >
                  Refazer o exercício
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  className={`min-h-11 rounded px-5 py-2.5 font-display font-bold text-white transition-opacity hover:opacity-90 lg:whitespace-nowrap lg:px-4 ${theme.fill}`}
                >
                  Continuar de onde parei
                </button>
              </div>
            </div>
          )}

          {!emRevisao && videoId && !lessonState.completed && (
            <p className="rounded-lg border border-dashed border-line bg-surface p-5 text-base lg:px-4 lg:py-3 text-muted">
              Assista o vídeo até o final para liberar o exercício desta aula.
            </p>
          )}

          {mostrarExercicio && (
            <>
              <h2 className="mb-2 font-display text-xl font-bold tracking-tight text-ink">
                {emRevisao ? "Exercício — só para treinar" : "Exercício da aula"}
              </h2>
              <Exercicio
                key={quizAttempt}
                moduleId={moduleId}
                session={quizSession}
                onSubmit={handleQuizSubmit}
              />
            </>
          )}

          {quizResult && (
            <QuizResult
              result={quizResult}
              moduleId={moduleId}
              icone={<IconeConcluido className="h-8 w-8" />}
              titulo={quizResult.passed ? "Aula concluída" : "Quase lá"}
              descricao={
                quizResult.passed
                  ? null
                  : "Você precisa acertar 80%. Reveja o vídeo se quiser e tente de novo."
              }
            >
              {quizResult.passed ? (
                <button
                  type="button"
                  onClick={goToNext}
                  className="min-h-11 rounded bg-ink px-6 py-3 lg:px-2.5 lg:text-[0.9rem] lg:whitespace-nowrap lg:py-2 font-display font-bold text-white transition-colors hover:bg-ink/85"
                >
                  Continuar
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="min-h-11 rounded bg-ink px-6 py-3 lg:px-2.5 lg:text-[0.9rem] lg:whitespace-nowrap lg:py-2 font-display font-bold text-white transition-colors hover:bg-ink/85"
                  >
                    Tentar novamente
                  </button>
                  {emRevisao && (
                    <button
                      type="button"
                      onClick={goToNext}
                      className="min-h-11 rounded border border-line bg-canvas px-6 py-3 lg:px-2.5 lg:text-[0.9rem] lg:whitespace-nowrap lg:py-2 font-display font-bold text-ink transition-colors hover:border-ink"
                    >
                      Continuar de onde parei
                    </button>
                  )}
                </>
              )}
            </QuizResult>
          )}
        </section>
      </div>
    </div>
  );
}
