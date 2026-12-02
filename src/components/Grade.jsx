import { Link } from "react-router-dom";
import { COURSE } from "../data/course.js";
import { IconeAprovado } from "./IconesStatus.jsx";
import { IconeCurso } from "./IconeCurso.jsx";
import { moduleTheme } from "../styles/moduleTheme.js";
import {
  countApprovedLessons,
  getModuleStatus,
  isLessonApproved,
  isLessonUnlocked,
  isModuleApproved,
  isModuleExamUnlocked,
} from "../lib/rules.js";

const statusLabel = {
  not_started: "Não começou",
  in_progress: "Em andamento",
  retake: "Tentativas esgotadas",
  completed: "Concluído",
};

function cellClasses(state, theme) {
  if (state === "done") return `${theme.fill} border-transparent text-white`;
  if (state === "open") return `border-2 bg-surface ${theme.border} ${theme.text}`;
  return "border bg-canvas border-line text-muted";
}

function Cell({ label, state, theme, title }) {
  return (
    <span
      title={title}
      className={`flex h-9 w-9 lg:h-11 lg:w-11 items-center justify-center border font-mono text-sm font-medium ${cellClasses(state, theme)}`}
    >
      {label}
    </span>
  );
}

function lessonCellState(state, moduleId, lessonId) {
  if (isLessonApproved(state, moduleId, lessonId)) return "done";
  if (isLessonUnlocked(state, moduleId, lessonId)) return "open";
  return "shut";
}

function examCellState(state, moduleId) {
  if (isModuleApproved(state, moduleId)) return "done";
  if (isModuleExamUnlocked(state, moduleId)) return "open";
  return "shut";
}

export function Grade({ state }) {
  return (
    <ol className="border-t border-line lg:grid lg:flex-1 lg:auto-rows-fr">
      {COURSE.modules.map((courseModule) => {
        const theme = moduleTheme[courseModule.id];
        const status = getModuleStatus(state, courseModule.id);
        const approved = countApprovedLessons(state, courseModule.id);

        return (
          <li key={courseModule.id} className="border-b border-line">
            <Link
              to={`/modulo/${courseModule.id}`}
              className="flex h-full flex-col gap-4 bg-surface px-4 py-5 lg:py-2 transition-colors hover:bg-canvas md:flex-row md:items-center md:gap-6 sm:px-6"
            >
              <span
                aria-hidden="true"
                className={`hidden w-1.5 self-stretch sm:block ${theme.fill}`}
              />

              <div className="flex min-w-0 flex-1 items-center gap-4">
                <IconeCurso id={courseModule.id} className="h-14 w-14 lg:h-16 lg:w-16" />
                <div className="min-w-0">
                  <h2 className={`font-display text-2xl font-bold tracking-tight ${theme.text}`}>
                    {courseModule.titulo}
                  </h2>
                  <p className="mt-1 text-base text-muted">{courseModule.resumo}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {courseModule.lessons.map((lesson, lessonIndex) => (
                    <Cell
                      key={lesson.id}
                      label={lessonIndex + 1}
                      state={lessonCellState(state, courseModule.id, lesson.id)}
                      theme={theme}
                      title={`Aula ${lessonIndex + 1}: ${lesson.titulo}`}
                    />
                  ))}
                </div>
                <span aria-hidden="true" className="h-8 w-px bg-line" />
                <Cell
                  label="P"
                  state={examCellState(state, courseModule.id)}
                  theme={theme}
                  title="Prova do curso"
                />
              </div>

              <div className="sm:w-40 sm:text-right">
                <p className="font-mono text-sm text-muted">
                  {approved} de {courseModule.lessons.length} aulas
                </p>
                <p
                  className={`flex items-center gap-1.5 text-base font-medium md:justify-end ${
                    status === "completed"
                      ? theme.text
                      : status === "retake"
                        ? "text-alert"
                        : "text-ink"
                  }`}
                >
                  {status === "completed" && <IconeAprovado className="h-5 w-5" />}
                  {statusLabel[status]}
                </p>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
