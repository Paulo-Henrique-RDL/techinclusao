import { useMemo, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { COURSE } from "../data/course.js";
import { getModuleQuestionBank } from "../data/questions/index.js";
import { Quiz } from "../components/Quiz.jsx";
import { QuizResult } from "../components/QuizResult.jsx";
import { IconeAprovado } from "../components/IconesStatus.jsx";
import { IconeCurso } from "../components/IconeCurso.jsx";
import { moduleTheme } from "../styles/moduleTheme.js";
import { useCourseState } from "../state/useCourseState.js";
import { buildQuizSession } from "../lib/quiz.js";
import { MAX_ATTEMPTS, QUESTIONS_PER_MODULE_EXAM } from "../lib/constants.js";
import { isModuleApproved, isModuleInRetake, remainingExamAttempts } from "../lib/rules.js";

export default function ModuleExam() {
  const { moduleId } = useParams();
  return <ConteudoDaProva key={moduleId} />;
}

function ConteudoDaProva() {
  const { moduleId } = useParams();
  const { state, enviarProvaModulo } = useCourseState();
  const navigate = useNavigate();
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  const courseModule = COURSE.modules.find((item) => item.id === moduleId);

  const session = useMemo(
    () =>
      courseModule
        ? buildQuizSession(getModuleQuestionBank(courseModule), QUESTIONS_PER_MODULE_EXAM)
        : [],
    [moduleId, attempt],
  );

  if (!courseModule) {
    return <Navigate to="/grade" replace />;
  }
  // Com um resultado na tela, espera a pessoa ler antes de sair da prova.
  if (!result && (isModuleApproved(state, moduleId) || isModuleInRetake(state, moduleId))) {
    return <Navigate to={`/modulo/${moduleId}`} replace />;
  }

  const theme = moduleTheme[moduleId];
  const { exam } = state.modules[moduleId];
  const remaining = remainingExamAttempts(exam.attempts);

  function handleSubmit(answers) {
    setResult(enviarProvaModulo(moduleId, session, answers));
  }

  function handleRetry() {
    setResult(null);
    setAttempt((value) => value + 1);
  }

  const cabecalho = (
    <>
      <Link
        to={`/modulo/${moduleId}`}
        className="font-mono text-sm uppercase tracking-widest text-muted hover:text-ink"
      >
        ← {courseModule.titulo}
      </Link>

      <header className="mb-8 mt-4 border-b border-line pb-6 lg:mb-5 lg:pb-4">
        <IconeCurso id={moduleId} className="mb-3 h-14 w-14 lg:h-16 lg:w-16" />
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-muted">Prova do curso</p>
        <h1 className={`mt-2 font-display text-3xl font-black tracking-tight ${theme.text}`}>
          {courseModule.titulo}
        </h1>
        <p className="mt-2 max-w-lg text-muted">
          {QUESTIONS_PER_MODULE_EXAM} questões sorteadas das cinco aulas. Você precisa acertar 80%.
        </p>
        <p className="mt-3 font-mono text-base text-muted">
          Tentativa {result ? exam.attempts : exam.attempts + 1} de {MAX_ATTEMPTS}
        </p>
      </header>
    </>
  );

  return (
    <div className="mx-auto w-full max-w-[76rem] px-4 py-10 sm:py-14 lg:flex lg:flex-1 lg:flex-col lg:px-8 lg:py-6 lg:justify-center">
      {!result && (
        <Quiz
          key={attempt}
          moduleId={moduleId}
          cabecalho={cabecalho}
          session={session}
          onSubmit={handleSubmit}
        />
      )}

      {result && (
        <>
          {cabecalho}
          <QuizResult
            result={result}
            moduleId={moduleId}
            icone={<IconeAprovado className="h-9 w-9" />}
            titulo={result.passed ? "Aprovado" : "Você não atingiu 80% desta vez"}
          >
            {result.passed || remaining === 0 ? (
              <button
                type="button"
                onClick={() => navigate(`/modulo/${moduleId}`)}
                className="min-h-11 rounded bg-ink px-6 py-3 font-display font-bold text-white transition-colors hover:bg-ink/85"
              >
                Voltar para o curso
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRetry}
                className="min-h-11 rounded bg-ink px-6 py-3 font-display font-bold text-white transition-colors hover:bg-ink/85"
              >
                Tentar novamente · {remaining} restante{remaining > 1 ? "s" : ""}
              </button>
            )}
          </QuizResult>
        </>
      )}
    </div>
  );
}
