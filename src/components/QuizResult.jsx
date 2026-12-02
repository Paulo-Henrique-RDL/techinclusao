import { useEffect, useRef } from "react";
import { moduleTheme } from "../styles/moduleTheme.js";

export function QuizResult({ result, moduleId, icone, titulo, descricao, children }) {
  const theme = moduleTheme[moduleId];
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      className="flex flex-col animate-surgir overflow-hidden rounded-lg border border-line bg-surface outline-none"
    >
      <div className={`h-1.5 shrink-0 ${result.passed ? theme.fill : "bg-alert"}`} />
      <div className="p-5 sm:p-6 lg:px-5 lg:py-4 flex-1 flex flex-col justify-center">
        <p
          className={`flex items-center gap-2 font-display text-2xl font-black tracking-tight ${
            result.passed ? theme.text : "text-alert"
          }`}
        >
          {result.passed && icone}
          {titulo}
        </p>
        <p className="mt-1 text-muted">
          {result.correctCount} de {result.total} corretas · {Math.round(result.score * 100)}%
        </p>
        {descricao && <p className="mt-2 lg:mt-1 text-base text-muted">{descricao}</p>}

        <ol
          className={`mt-5 lg:mt-3 grid grid-cols-5 gap-2 ${result.total > 5 ? "sm:grid-cols-10" : ""}`}
          aria-label="Acertos por questão"
        >
          {result.details.map((item, indice) => (
            <li
              key={item.questionId}
              style={{ animationDelay: `${indice * 40}ms` }}
              className={`flex h-10 animate-surgir items-center justify-center gap-1 rounded font-mono text-sm text-white ${
                item.correct ? theme.fill : "bg-alert"
              }`}
            >
              {indice + 1}
              <span aria-hidden="true">{item.correct ? "✓" : "✕"}</span>
              <span className="sr-only">{item.correct ? "certa" : "errada"}</span>
            </li>
          ))}
        </ol>

        <div className="mt-6 lg:mt-4 flex flex-wrap gap-3">{children}</div>
      </div>
    </div>
  );
}
