import { Link, Navigate, useParams } from "react-router-dom";
import { COURSE } from "../data/course.js";
import { LessonList } from "../components/LessonList.jsx";
import { IconeAprovado } from "../components/IconesStatus.jsx";
import { IconeCurso } from "../components/IconeCurso.jsx";
import { moduleTheme } from "../styles/moduleTheme.js";
import { useCourseState } from "../state/useCourseState.js";
import { MAX_ATTEMPTS } from "../lib/constants.js";
import {
  countApprovedLessons,
  isModuleApproved,
  isModuleExamUnlocked,
  isModuleInRetake,
  remainingExamAttempts,
} from "../lib/rules.js";

function ExamPanel({ courseModule, state, onRetake }) {
  const theme = moduleTheme[courseModule.id];
  const { exam } = state.modules[courseModule.id];
  const remaining = remainingExamAttempts(exam.attempts);

  if (isModuleApproved(state, courseModule.id)) {
    return (
      <div className="rounded-lg border border-line bg-surface p-6">
        <p className={`flex items-center gap-2 font-display text-lg font-bold ${theme.text}`}>
          <IconeAprovado className="h-8 w-8" />
          Curso concluído
        </p>
        <p className="mt-1 text-base text-muted">
          Você foi aprovado na prova com {Math.round(exam.bestScore * 100)}%.
        </p>
      </div>
    );
  }

  if (isModuleInRetake(state, courseModule.id)) {
    return (
      <div className="border border-alert bg-surface p-6">
        <p className="font-display text-lg font-bold text-alert">Tentativas esgotadas</p>
        <p className="mt-1 max-w-lg text-base text-muted">
          Você usou as {MAX_ATTEMPTS} tentativas da prova deste curso. Refazer o curso zera as aulas
          e a prova daqui — seus outros cursos continuam como estão.
        </p>
        <button
          type="button"
          onClick={onRetake}
          className="mt-4 min-h-11 rounded bg-alert px-6 py-3 font-display font-bold text-white transition-opacity hover:opacity-90"
        >
          Refazer este curso
        </button>
      </div>
    );
  }

  if (isModuleExamUnlocked(state, courseModule.id)) {
    return (
      <div className="rounded-lg border border-line bg-surface p-6">
        <p className="font-display text-lg font-bold text-ink">Prova do curso liberada</p>
        <p className="mt-1 text-base text-muted">
          São 20 questões sorteadas das cinco aulas. Você precisa acertar 80%. Tentativas usadas:{" "}
          {exam.attempts} de {MAX_ATTEMPTS} — restam {remaining}.
        </p>
        <Link
          to={`/modulo/${courseModule.id}/prova`}
          className={`mt-4 inline-block min-h-11 rounded px-6 py-3 font-display font-bold text-white transition-opacity hover:opacity-90 ${theme.fill}`}
        >
          Fazer a prova
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-dashed border-muted/50 bg-surface/60 p-6">
      <p className="font-display text-lg font-bold text-muted">Prova do curso</p>
      <p className="mt-1 text-base text-muted">
        Conclua as cinco aulas do curso para liberar a prova.
      </p>
    </div>
  );
}

export default function Module() {
  const { moduleId } = useParams();
  const { state, refazerModulo } = useCourseState();
  const courseModule = COURSE.modules.find((item) => item.id === moduleId);

  if (!courseModule) {
    return <Navigate to="/grade" replace />;
  }

  const theme = moduleTheme[moduleId];
  const approved = countApprovedLessons(state, moduleId);

  return (
    <div className="mx-auto w-full max-w-[76rem] px-4 py-10 sm:py-14 lg:flex lg:flex-1 lg:flex-col lg:px-8 lg:py-6">
      <Link
        to="/grade"
        className="font-mono text-sm uppercase tracking-widest text-muted hover:text-ink"
      >
        ← Grade
      </Link>

      <header className="mb-8 mt-4 flex items-center gap-5 border-b border-line pb-6 lg:mb-5 lg:pb-5">
        <IconeCurso id={moduleId} className="h-16 w-16 sm:h-24 sm:w-24" />
        <div className="min-w-0">
          <h1
            className={`font-display text-3xl font-black sm:text-5xl tracking-tight ${theme.text}`}
          >
            {courseModule.titulo}
          </h1>
          <p className="mt-2 text-muted">{courseModule.resumo}</p>
          <p className="mt-2 font-mono text-base text-muted">
            {approved} de {courseModule.lessons.length} aulas concluídas
          </p>
        </div>
      </header>

      <div className="lg:grid lg:flex-1 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
        <LessonList courseModule={courseModule} state={state} />

        <div className="mt-8 lg:mt-0">
          <ExamPanel
            courseModule={courseModule}
            state={state}
            onRetake={() => refazerModulo(moduleId)}
          />
        </div>
      </div>
    </div>
  );
}
