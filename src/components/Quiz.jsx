import { useEffect, useId, useRef, useState } from "react";
import { moduleTheme } from "../styles/moduleTheme.js";

const LETRAS = ["A", "B", "C", "D", "E", "F"];
const ESPERA_ENTRE_PASSOS_MS = 400;

export function Quiz({ session, moduleId, onSubmit, cabecalho = null }) {
  const theme = moduleTheme[moduleId];
  const prefixo = useId();
  const [answers, setAnswers] = useState({});
  const [passo, setPasso] = useState(0);
  const [direcao, setDirecao] = useState("avancar");
  const [aviso, setAviso] = useState("");
  const tituloRef = useRef(null);
  const ultimaTrocaRef = useRef(0);
  const passoAnteriorRef = useRef(0);

  const question = session[passo];
  const total = session.length;
  const answeredCount = session.filter((item) => answers[item.id]).length;
  const ultimo = passo === total - 1;
  const tudoRespondido = answeredCount === total;

  useEffect(() => {
    if (passoAnteriorRef.current === passo) return;
    passoAnteriorRef.current = passo;
    tituloRef.current?.focus({ preventScroll: true });
    tituloRef.current?.scrollIntoView({ block: "nearest" });
  }, [passo]);

  function irPara(indice) {
    if (indice === passo || indice < 0 || indice >= total) return;
    ultimaTrocaRef.current = Date.now();
    setDirecao(indice > passo ? "avancar" : "voltar");
    setAviso("");
    setPasso(indice);
  }

  function responder(alternativaId) {
    setAviso("");
    setAnswers((previous) => ({ ...previous, [question.id]: alternativaId }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    // Evita que um clique duplo em "Próxima" pule uma questão ou envie sem querer.
    if (Date.now() - ultimaTrocaRef.current < ESPERA_ENTRE_PASSOS_MS) return;

    if (!ultimo) {
      irPara(passo + 1);
      return;
    }
    if (!tudoRespondido) {
      const pendente = session.findIndex((item) => !answers[item.id]);
      irPara(pendente);
      setAviso(`Falta responder a questão ${pendente + 1}.`);
      return;
    }
    onSubmit(answers);
  }

  if (!question) return null;

  const tituloId = `${prefixo}-titulo`;

  return (
    <form
      onSubmit={handleSubmit}
      className={`animate-surgir ${
        cabecalho ? "lg:grid lg:grid-cols-[19rem_1fr] lg:items-start lg:gap-8" : ""
      }`}
    >
      <div>
        {cabecalho}
        <div className="rounded-lg border border-line bg-surface p-4 sm:px-6 lg:px-5 lg:py-3">
          <div
            className={`flex items-baseline justify-between gap-4 ${
              cabecalho ? "lg:flex-col lg:gap-1" : ""
            }`}
          >
            <p className="font-display text-base font-bold text-ink">
              Questão {passo + 1} de {total}
            </p>
            <p className="font-mono text-sm text-muted" aria-live="polite">
              {answeredCount} de {total} respondidas
            </p>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded bg-canvas">
            <div
              className={`h-full origin-left transition-transform duration-500 ease-out ${theme.fill}`}
              style={{ transform: `scaleX(${answeredCount / total})` }}
            />
          </div>
          <nav
            aria-label="Ir para a questão"
            className={`mt-3 grid grid-cols-5 gap-2 ${cabecalho ? "sm:grid-cols-10 lg:grid-cols-5" : ""}`}
          >
            {session.map((item, indice) => {
              const respondida = Boolean(answers[item.id]);
              const atual = indice === passo;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => irPara(indice)}
                  aria-current={atual ? "step" : undefined}
                  aria-label={`Questão ${indice + 1}${respondida ? ", respondida" : ""}`}
                  className={`h-10 lg:h-9 rounded border font-mono text-base transition-colors ${
                    respondida
                      ? `${theme.fill} border-transparent text-white`
                      : "border-line bg-surface text-muted hover:border-muted"
                  } ${atual ? "ring-2 ring-ink ring-offset-2" : ""}`}
                >
                  {indice + 1}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div>
        {aviso && (
          <p
            role="alert"
            className="my-4 animate-surgir lg:my-2 rounded-lg border border-alert bg-surface px-4 py-3 text-base text-alert"
          >
            {aviso}
          </p>
        )}

        <div className={`mt-4 overflow-hidden lg:mt-3 ${cabecalho ? "lg:!mt-0" : ""}`}>
          <section
            key={question.id}
            aria-labelledby={tituloId}
            className={`overflow-hidden rounded-lg border border-line bg-surface ${
              direcao === "avancar" ? "animate-entrar-direita" : "animate-entrar-esquerda"
            }`}
          >
            <div className={`h-1.5 ${theme.fill}`} />
            <div className="p-4 sm:p-6 lg:px-5 lg:py-4">
              <h3
                id={tituloId}
                ref={tituloRef}
                tabIndex={-1}
                className="font-display text-lg font-bold leading-snug tracking-tight text-ink outline-none sm:text-xl"
              >
                {question.enunciado}
              </h3>

              <div
                role="radiogroup"
                aria-labelledby={tituloId}
                className="mt-4 grid gap-3 lg:mt-3 lg:gap-2"
              >
                {question.alternativas.map((alternativa, indice) => {
                  const selected = answers[question.id] === alternativa.id;
                  return (
                    <label
                      key={alternativa.id}
                      style={{ animationDelay: `${80 + indice * 60}ms` }}
                      className={`relative flex min-h-14 lg:min-h-12 animate-surgir cursor-pointer items-center gap-4 rounded-lg border-2 px-3 py-2.5 text-base lg:py-1.5 transition-colors focus-within:ring-2 focus-within:ring-ink focus-within:ring-offset-2 ${
                        selected
                          ? `${theme.border} ${theme.soft}`
                          : "border-line bg-surface hover:border-muted"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`${prefixo}-${question.id}`}
                        value={alternativa.id}
                        checked={selected}
                        onChange={() => responder(alternativa.id)}
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                      />
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded font-mono text-base font-medium transition-colors ${
                          selected ? `${theme.fill} text-white` : "bg-canvas text-muted"
                        }`}
                      >
                        {LETRAS[indice]}
                      </span>
                      <span className="min-w-0 flex-1 text-ink">{alternativa.texto}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        <div className="mt-4 flex items-center justify-between lg:mt-3 gap-3">
          <button
            type="button"
            onClick={() => irPara(passo - 1)}
            disabled={passo === 0}
            className="min-h-12 rounded border border-line bg-surface px-5 py-3 font-display font-bold text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:text-muted disabled:opacity-50 disabled:hover:border-line"
          >
            Anterior
          </button>
          <button
            type="submit"
            className={`min-h-12 rounded px-6 py-3 font-display font-bold text-white transition-opacity hover:opacity-90 ${theme.fill}`}
          >
            {ultimo ? "Enviar respostas" : "Próxima"}
          </button>
        </div>
      </div>
    </form>
  );
}
