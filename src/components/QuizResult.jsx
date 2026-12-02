import { useEffect, useRef } from "react";

export function QuizResult({ result, titulo, descricao, children }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      className="animate-surgir overflow-hidden rounded-lg border border-line bg-surface outline-none"
    >
      <div className={`h-1.5 ${result.passed ? "bg-success" : "bg-alert"}`} />
      <div className="p-5 sm:p-6">
        <p
          className={`font-display text-2xl font-black tracking-tight ${
            result.passed ? "text-success" : "text-alert"
          }`}
        >
          {titulo}
        </p>
        <p className="mt-1 text-muted">
          {result.correctCount} de {result.total} corretas · {Math.round(result.score * 100)}%
        </p>
        {descricao && <p className="mt-2 text-base text-muted">{descricao}</p>}

        <ol
          className={`mt-5 grid grid-cols-5 gap-2 ${result.total > 5 ? "sm:grid-cols-10" : ""}`}
          aria-label="Acertos por questão"
        >
          {result.details.map((item, indice) => (
            <li
              key={item.questionId}
              style={{ animationDelay: `${indice * 40}ms` }}
              className={`flex h-10 animate-surgir items-center justify-center gap-1 rounded font-mono text-sm text-white ${
                item.correct ? "bg-success" : "bg-alert"
              }`}
            >
              {indice + 1}
              <span aria-hidden="true">{item.correct ? "✓" : "✕"}</span>
              <span className="sr-only">{item.correct ? "certa" : "errada"}</span>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap gap-3">{children}</div>
      </div>
    </div>
  );
}
