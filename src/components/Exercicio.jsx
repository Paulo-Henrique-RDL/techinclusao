import { useEffect, useId, useRef, useState } from "react";
import { moduleTheme } from "../styles/moduleTheme.js";

const LETRAS = ["A", "B", "C", "D", "E", "F"];
const ESPERA_ACERTO_MS = 1045;
const ATUALIZACAO_MS = 50;

// Tempo para ler a explicação, proporcional ao tamanho do texto.
function esperaDoErro(explicacao) {
  return Math.min(9500, Math.max(5700, 2375 + explicacao.length * 42.75));
}

export function Exercicio({ session, moduleId, onSubmit }) {
  const theme = moduleTheme[moduleId];
  const tituloId = useId();
  const [answers, setAnswers] = useState({});
  const [passo, setPasso] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [decorrido, setDecorrido] = useState(0);
  const tituloRef = useRef(null);
  const retornoRef = useRef(null);
  const passoAnteriorRef = useRef(0);
  const enviadoRef = useRef(false);

  const question = session[passo];
  const total = session.length;
  const escolhida = question ? answers[question.id] : undefined;
  const respondida = Boolean(escolhida);
  const acertou = respondida && escolhida === question.correta;
  const errou = respondida && !acertou;
  const ultimo = passo === total - 1;
  const espera = errou ? esperaDoErro(question.explicacao) : ESPERA_ACERTO_MS;
  const letraCerta =
    question && LETRAS[question.alternativas.findIndex((item) => item.id === question.correta)];

  useEffect(() => {
    if (passoAnteriorRef.current === passo) return;
    passoAnteriorRef.current = passo;
    tituloRef.current?.focus({ preventScroll: true });
    tituloRef.current?.scrollIntoView({ block: "nearest" });
  }, [passo]);

  useEffect(() => {
    if (errou) retornoRef.current?.scrollIntoView({ block: "nearest" });
  }, [errou]);

  useEffect(() => {
    if (!respondida || pausado) return undefined;
    let anterior = performance.now();
    const timer = window.setInterval(() => {
      const agora = performance.now();
      const passou = agora - anterior;
      anterior = agora;
      setDecorrido((valor) => valor + passou);
    }, ATUALIZACAO_MS);
    return () => window.clearInterval(timer);
  }, [respondida, pausado, passo]);

  useEffect(() => {
    if (respondida && decorrido >= espera) avancar();
  }, [decorrido]);

  function responder(alternativaId) {
    if (respondida) return;
    setAnswers((previous) => ({ ...previous, [question.id]: alternativaId }));
  }

  function avancar() {
    if (enviadoRef.current) return;
    if (ultimo) {
      enviadoRef.current = true;
      onSubmit(answers);
      return;
    }
    setPausado(false);
    setDecorrido(0);
    setPasso(passo + 1);
  }

  if (!question) return null;

  const barra = (
    <div aria-hidden="true" className="h-2.5 flex-1 overflow-hidden rounded-full bg-line">
      <div
        className={`h-full rounded-full ${theme.fill}`}
        style={{ width: `${Math.min(100, (decorrido / espera) * 100)}%` }}
      />
    </div>
  );

  return (
    <div className="animate-surgir">
      <div className="rounded-lg border border-line bg-surface p-4 sm:px-6 lg:px-5 lg:py-3">
        <p className="font-display text-base font-bold text-ink">
          Questão {passo + 1} de {total}
        </p>
        <ol className="mt-3 grid grid-cols-5 gap-2 lg:mt-2" aria-label="Andamento do exercício">
          {session.map((item, indice) => {
            const resposta = answers[item.id];
            const certa = resposta === item.correta;
            return (
              <li
                key={item.id}
                aria-current={indice === passo ? "step" : undefined}
                className={`flex h-10 items-center justify-center gap-1 rounded border font-mono text-base transition-colors lg:h-9 ${
                  resposta
                    ? `border-transparent text-white ${certa ? theme.fill : "bg-alert"}`
                    : "border-line bg-surface text-muted"
                } ${indice === passo ? "ring-2 ring-ink ring-offset-2" : ""}`}
              >
                {indice + 1}
                {resposta && <span aria-hidden="true">{certa ? "✓" : "✕"}</span>}
                {resposta && <span className="sr-only">{certa ? "certa" : "errada"}</span>}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-4 overflow-hidden lg:mt-3">
        <section
          key={question.id}
          aria-labelledby={tituloId}
          className="animate-entrar-direita overflow-hidden rounded-lg border border-line bg-surface"
        >
          <div className={`h-1.5 ${errou ? "bg-alert" : theme.fill}`} />
          <div className="p-4 sm:p-6 lg:px-5 lg:py-3">
            <h3
              id={tituloId}
              ref={tituloRef}
              tabIndex={-1}
              className="font-display text-lg font-bold leading-snug tracking-tight text-ink outline-none sm:text-xl"
            >
              {question.enunciado}
            </h3>

            <div
              role="group"
              aria-labelledby={tituloId}
              className="mt-4 grid gap-3 lg:mt-3 lg:gap-2"
            >
              {question.alternativas.map((alternativa, indice) => {
                const correta = respondida && alternativa.id === question.correta;
                const errada = errou && alternativa.id === escolhida;
                return (
                  <button
                    key={alternativa.id}
                    type="button"
                    aria-disabled={respondida}
                    aria-pressed={alternativa.id === escolhida}
                    onClick={() => responder(alternativa.id)}
                    style={{ animationDelay: `${80 + indice * 60}ms` }}
                    className={`flex min-h-14 w-full animate-surgir items-center gap-4 rounded-lg border-2 px-3 py-2.5 text-left text-base transition-colors lg:min-h-12 lg:py-1 ${
                      correta
                        ? `${theme.border} ${theme.soft}`
                        : errada
                          ? "border-alert bg-alert/10"
                          : `border-line bg-surface ${respondida ? "" : "hover:border-muted"}`
                    } ${respondida ? "cursor-default" : ""}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded font-mono text-base font-medium transition-colors ${
                        correta
                          ? `${theme.fill} text-white`
                          : errada
                            ? "bg-alert text-white"
                            : "bg-canvas text-muted"
                      }`}
                    >
                      {LETRAS[indice]}
                    </span>
                    <span className="min-w-0 flex-1 text-ink">{alternativa.texto}</span>
                    {(correta || errada) && (
                      <span
                        aria-hidden="true"
                        className={`text-xl font-bold ${correta ? theme.text : "text-alert"}`}
                      >
                        {correta ? "✓" : "✕"}
                      </span>
                    )}
                    {correta && <span className="sr-only">Resposta certa</span>}
                    {errada && <span className="sr-only">Sua resposta, errada</span>}
                  </button>
                );
              })}
            </div>

            <div ref={retornoRef} aria-live="polite">
              {acertou && (
                <div className="mt-3 flex animate-surgir items-center gap-4">
                  <p className={`font-display font-bold ${theme.text}`}>Isso mesmo!</p>
                  {barra}
                </div>
              )}
              {errou && (
                <div className="mt-3 animate-surgir border-t border-line pt-3">
                  <p className="text-base leading-snug text-ink">
                    <strong className="font-display text-alert">Não é essa.</strong> A certa é a{" "}
                    <strong className={theme.text}>{letraCerta}</strong>. {question.explicacao}
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    {barra}
                    <button
                      type="button"
                      onClick={() => setPausado(!pausado)}
                      className="min-h-11 rounded border border-line px-4 font-display font-bold text-ink transition-colors hover:border-ink lg:min-h-10"
                    >
                      {pausado ? "Retomar" : "Pausar"}
                    </button>
                    <button
                      type="button"
                      onClick={avancar}
                      className={`min-h-11 rounded px-4 font-display font-bold text-white transition-opacity hover:opacity-90 lg:min-h-10 ${theme.fill}`}
                    >
                      {ultimo ? "Ver resultado" : "Próxima"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
