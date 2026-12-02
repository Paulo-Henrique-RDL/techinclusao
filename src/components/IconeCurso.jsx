import { moduleTheme } from "../styles/moduleTheme.js";

const DESENHOS = {
  word: (
    <>
      <path d="M6 3h8.5L19 7.5V21H6z" />
      <path d="M14 3v5h5M9 12h7M9 15h7M9 18h4" />
    </>
  ),
  excel: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="1.5" />
      <path d="M3 9.3h18M3 14.6h18M9 4v16M15 9.3V20" />
    </>
  ),
  ppt: (
    <>
      <path d="M2.5 4h19M4 4v11.5h16V4M12 15.5V18M8 21l4-3 4 3" />
      <path d="M8.5 12.5v-2M12 12.5V7.5M15.5 12.5V9" />
    </>
  ),
  html5: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />,
  css3: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.9 0-1.6-1.2-1.8-1.2-3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.1 17 3 12 3z" />
      <path d="M7.5 12h.01M9.5 7.8h.01M14.5 7.5h.01" strokeWidth="2.6" />
    </>
  ),
};

export function IconeCurso({ id, className = "h-12 w-12" }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-lg text-white ${moduleTheme[id].fill} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[62%] w-[62%]"
      >
        {DESENHOS[id]}
      </svg>
    </span>
  );
}
