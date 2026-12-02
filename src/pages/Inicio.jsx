import { Link, Navigate } from "react-router-dom";
import { COURSE } from "../data/course.js";
import { BENEFICIOS_POR_CURSO } from "../data/beneficios.js";
import { IconeCurso } from "../components/IconeCurso.jsx";
import { useAuth } from "../state/useAuth.js";
import { Aviso } from "../components/Aviso.jsx";

const TOTAL_AULAS = COURSE.modules.reduce((soma, item) => soma + item.lessons.length, 0);

const COMO_FUNCIONA = [
  {
    titulo: "Assista a aula",
    texto: "Um vídeo curto, que você pode pausar e voltar quando quiser.",
  },
  { titulo: "Faça o exercício", texto: "Cinco perguntas sobre o que acabou de ver." },
  {
    titulo: "Avance",
    texto: "Acertando 80%, a próxima aula abre. Errou? Tenta de novo, sem limite.",
  },
];

function BotaoPrincipal({ children }) {
  return (
    <Link
      to="/criar-conta"
      className="inline-block min-h-12 rounded bg-ink px-8 py-3.5 font-display text-lg font-bold text-white transition-colors hover:bg-ink/85"
    >
      {children}
    </Link>
  );
}

export default function Inicio() {
  const { status } = useAuth();

  if (status === "checking") return <Aviso titulo="Carregando…" />;
  if (status === "signed_in") return <Navigate to="/grade" replace />;

  return (
    <div className="mx-auto w-full max-w-[76rem] px-4 py-12 sm:py-20 lg:grid lg:flex-1 lg:grid-cols-[1.5fr_1fr] lg:content-center lg:items-stretch lg:gap-10 lg:px-8 lg:py-4">
      <section>
        <h1 className="font-display text-4xl font-black leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[2.6rem]">
          Depois daqui, você sabe:
        </h1>

        <ul className="mt-8 border-t border-line lg:mt-4">
          {COURSE.modules.map((courseModule) => (
            <li
              key={courseModule.id}
              className="flex items-center gap-4 border-b border-line py-5 lg:py-2"
            >
              <IconeCurso id={courseModule.id} className="h-12 w-12 lg:h-14 lg:w-14" />
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted">{courseModule.titulo}</p>
                <p className="text-lg leading-snug text-ink">
                  {BENEFICIOS_POR_CURSO[courseModule.id]}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 lg:mt-5">
          <BotaoPrincipal>Criar minha conta — é de graça</BotaoPrincipal>
          <p className="mt-3 text-base text-muted">
            Já começou antes?{" "}
            <Link to="/entrar" className="font-medium text-ink underline">
              Entrar na minha conta
            </Link>
          </p>
        </div>
      </section>

      <div className="lg:flex lg:flex-col lg:justify-between lg:gap-5">
        <section className="mt-16 grid lg:mt-0 grid-cols-3 gap-px border border-line bg-line">
          {[
            [TOTAL_AULAS, "aulas em vídeo"],
            [COURSE.modules.length, "cursos, com prova"],
            ["R$ 0", "do começo ao fim"],
          ].map(([valor, rotulo]) => (
            <div key={rotulo} className="bg-canvas px-2 py-6 text-center lg:py-4">
              <p className="font-mono text-3xl lg:text-2xl text-ink">{valor}</p>
              <p className="mt-1 text-sm text-muted">{rotulo}</p>
            </div>
          ))}
        </section>

        <section className="mt-16 lg:mt-0">
          <h2 className="font-display text-2xl font-black tracking-tight text-ink">
            Como funciona
          </h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3 lg:mt-3 lg:grid-cols-1 lg:gap-3">
            {COMO_FUNCIONA.map((passo, indice) => (
              <li key={passo.titulo}>
                <p className="font-display text-lg font-bold text-ink">
                  <span className="mr-2 font-mono text-sm font-normal text-muted">
                    {String(indice + 1).padStart(2, "0")}
                  </span>
                  {passo.titulo}
                </p>
                <p className="mt-1 text-base text-muted">{passo.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 rounded-lg border border-line bg-surface p-6 lg:mt-0 lg:p-4">
          <h2 className="font-display text-2xl font-black tracking-tight text-ink">
            O que você precisa
          </h2>
          <p className="mt-2 max-w-xl text-muted">
            Um celular ou computador com internet. Só isso. Você escolhe por qual curso começar e
            para quando quiser — quando voltar, continua de onde parou.
          </p>
        </section>
      </div>

      <section className="mt-16 border-t border-line pt-10 text-center lg:hidden">
        <p className="font-display text-2xl font-black tracking-tight text-ink">
          Sua grade começa vazia. Vamos preencher?
        </p>
        <div className="mt-6">
          <BotaoPrincipal>Começar agora</BotaoPrincipal>
        </div>
      </section>
    </div>
  );
}
