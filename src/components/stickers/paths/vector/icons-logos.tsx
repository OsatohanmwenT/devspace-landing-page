import type { ReactNode } from "react";
import { K, W } from "./colors";

/* Tool logos: the languages, frameworks and products the app's paths name in their tools and
   learning steps (explore-paths.json), drawn in the sticker style. Brand colours are the tools'
   own. These are other companies' trademarks, used here only to say what a path teaches. */

const JS = "#f7df1e";
const HTML = "#e44d26";
const HTML_LIGHT = "#f16529";
const CSS = "#1572b6";
const CSS_LIGHT = "#33a9dc";
const REACT = "#61dafb";
const REACT_BG = "#20232a";

const hex = Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 3) * i - Math.PI / 2;
  return [24 + Math.cos(a) * 19, 24 + Math.sin(a) * 19] as const;
});
const hexPath = `M${hex.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(" L")} Z`;
const triPath = `M${[hex[0], hex[2], hex[4]].map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(" L")} Z`;

export const LOGO_ICONS = {
  javascript: (
    <>
      <rect x="4" y="4" width="40" height="40" rx="4" fill={JS} />
      <path d="M23 22 V35 a4.5 4.5 0 0 1 -8.5 2" fill="none" strokeWidth={4} />
      <path d="M38.5 24 a4 4 0 0 0 -3.5 -2 h-1.5 a3.6 3.6 0 0 0 0 7.2 h1.5 a3.6 3.6 0 0 1 0 7.2 h-1.5 a4 4 0 0 1 -4 -2.5" fill="none" strokeWidth={4} />
    </>
  ),
  html5: (
    <>
      <path d="M6 3 H42 L38.5 40 L24 45 L9.5 40 Z" fill={HTML} />
      <path d="M24 6 H38.7 L35.7 37.8 L24 41.8 Z" fill={HTML_LIGHT} stroke="none" />
      <path d="M31.5 12 H16.5 L17.4 23.5 H30.8 L29.9 33 L24 35 L18.1 33 L17.7 29" fill="none" stroke={W} strokeWidth={3.5} />
    </>
  ),
  css3: (
    <>
      <path d="M6 3 H42 L38.5 40 L24 45 L9.5 40 Z" fill={CSS} />
      <path d="M24 6 H38.7 L35.7 37.8 L24 41.8 Z" fill={CSS_LIGHT} stroke="none" />
      <path d="M16.5 12 H31.5 L30.8 23.5 H19.5 M30.8 23.5 L29.9 33 L24 35 L18.1 33 L17.7 29" fill="none" stroke={W} strokeWidth={3.5} />
    </>
  ),
  react: (
    <>
      <circle cx="24" cy="24" r="22" fill={REACT_BG} />
      {[0, 60, 120].map((r) => (
        <ellipse key={r} cx="24" cy="24" rx="18" ry="7" fill="none" stroke={REACT} strokeWidth={2.4} transform={`rotate(${r} 24 24)`} />
      ))}
      <circle cx="24" cy="24" r="3.6" fill={REACT} stroke="none" />
    </>
  ),
  swift: (
    <>
      <rect x="3" y="3" width="42" height="42" rx="10" fill="#f05138" />
      <path
        d="M33 35 C 27 39, 17 37, 9 29 C 15 33, 21 33.5, 25 31.5 C 19 27.5, 13.5 21, 10.5 16 C 16 21, 22 25, 26.5 27.3 C 22.5 23, 18.5 17.5, 16.5 13 C 23.5 19.5, 30 25, 35 27.5 C 37 22.5, 35.5 16.5, 30 11.5 C 38.5 16, 42 24, 39 31 C 41 33.5, 41 36.5, 40.2 37.8 C 38.5 35, 35.5 34.2, 33 35 Z"
        fill={W}
        stroke="none"
      />
    </>
  ),
  kotlin: (
    <>
      <path d="M5 5 H43 L24 24 L43 43 H5 Z" fill="#7f52ff" />
      <path d="M5 5 H24 L5 24 Z" fill="#c711e1" stroke="none" />
      <path d="M43 5 L24 24 L14.5 14.5 L24 5 Z" fill="#e44857" stroke="none" />
      <path d="M5 5 H43 L24 24 L43 43 H5 Z" fill="none" />
    </>
  ),
  android: (
    <>
      <path d="M15 19 L10 11 M33 19 L38 11" strokeWidth={2.6} />
      <path d="M5 37 a19 19 0 0 1 38 0 Z" fill="#3ddc84" />
      <circle cx="16" cy="29" r="2.3" fill={K} stroke="none" />
      <circle cx="32" cy="29" r="2.3" fill={K} stroke="none" />
    </>
  ),
  dart: (
    <>
      <path d="M12 6 L30 6 L43 19 V36 L36 43 H19 L5 29 V13 Z" fill="#0175c2" />
      <path d="M12 6 L30 6 L43 19 H25 Z" fill="#13b9fd" />
      <path d="M12 6 L25 19 V36 L5 29 V13 Z" fill="#40c4ff" />
    </>
  ),
  docker: (
    <>
      {[
        [13, 13], [20, 13], [27, 13], [20, 6],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="6" height="6" fill={W} stroke="#2496ed" strokeWidth={1.6} />
      ))}
      <path d="M3 21 H38 C 40 17, 43 16, 46 17 C 44 19, 43 21, 42 22 C 38 34, 28 41, 16 41 C 7 41, 3 33, 3 21 Z" fill="#2496ed" />
      <circle cx="12" cy="29" r="1.8" fill={W} stroke="none" />
    </>
  ),
  git: (
    <>
      <rect x="8" y="8" width="32" height="32" rx="5" fill="#f05032" transform="rotate(45 24 24)" />
      <path d="M17 13 L33 29 M24 20 V33" fill="none" stroke={W} strokeWidth={3} />
      <circle cx="24" cy="34" r="3.3" fill={W} stroke="none" />
      <circle cx="33" cy="29" r="3.3" fill={W} stroke="none" />
      <circle cx="24" cy="20" r="3.3" fill={W} stroke="none" />
    </>
  ),
  excel: (
    <>
      <rect x="15" y="5" width="30" height="38" rx="3" fill={W} />
      <path d="M30 5 V43 M15 15 H45 M15 24 H45 M15 33 H45" fill="none" stroke="#21a366" strokeWidth={1.6} />
      <rect x="3" y="11" width="26" height="26" rx="3" fill="#107c41" />
      <path d="M10 18 L22 30 M22 18 L10 30" fill="none" stroke={W} strokeWidth={3.8} />
    </>
  ),
  "power-bi": (
    <>
      <rect x="7" y="27" width="10" height="17" rx="3" fill="#ffd23f" />
      <rect x="19" y="16" width="10" height="28" rx="3" fill="#f2c811" />
      <rect x="31" y="4" width="10" height="40" rx="3" fill="#e6a700" />
    </>
  ),
  figma: (
    <g transform="translate(24 24) scale(1.3) translate(-24 -19)" strokeWidth={1.5}>
      <path d="M24 4 H19 a5 5 0 0 0 0 10 H24 Z" fill="#f24e1e" />
      <path d="M24 4 H29 a5 5 0 0 1 0 10 H24 Z" fill="#ff7262" />
      <path d="M24 14 H19 a5 5 0 0 0 0 10 H24 Z" fill="#a259ff" />
      <circle cx="29" cy="19" r="5" fill="#1abcfe" />
      <path d="M24 24 H19 a5 5 0 0 0 0 10 a5 5 0 0 0 5 -5 Z" fill="#0acf83" />
    </g>
  ),
  jira: (
    <>
      <path d="M24 3 L45 24 L24 45 L3 24 Z" fill="#2684ff" />
      <path d="M24 3 L34.5 13.5 L24 24 L13.5 13.5 Z" fill="#0052cc" stroke="none" />
      <path d="M24 3 L45 24 L24 45 L3 24 Z" fill="none" />
      <path d="M24 16 L32 24 L24 32 L16 24 Z" fill={W} />
    </>
  ),
  trello: (
    <>
      <rect x="4" y="4" width="40" height="40" rx="7" fill="#0079bf" />
      <rect x="10" y="10" width="12" height="26" rx="2.5" fill={W} />
      <rect x="26" y="10" width="12" height="16" rx="2.5" fill={W} />
    </>
  ),
  pandas: (
    <>
      <rect x="8" y="3" width="7" height="9" rx="1" fill="#150458" />
      <rect x="8" y="16" width="7" height="29" rx="1" fill="#150458" />
      <rect x="20.5" y="15" width="7" height="7" rx="1" fill="#ffca00" />
      <rect x="20.5" y="26" width="7" height="7" rx="1" fill="#e70488" />
      <rect x="33" y="3" width="7" height="29" rx="1" fill="#150458" />
      <rect x="33" y="36" width="7" height="9" rx="1" fill="#150458" />
    </>
  ),
  graphql: (
    <>
      <path d={hexPath} fill="none" stroke={K} strokeWidth={6} />
      <path d={triPath} fill="none" stroke={K} strokeWidth={6} />
      <path d={hexPath} fill="none" stroke="#e10098" strokeWidth={2.6} />
      <path d={triPath} fill="none" stroke="#e10098" strokeWidth={2.6} />
      {hex.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#e10098" />
      ))}
    </>
  ),
  "google-play": (
    <>
      <path d="M9 4 L27 24 L9 44 Z" fill="#00a0ff" />
      <path d="M9 4 L33 18 L27 24 Z" fill="#00f076" />
      <path d="M33 18 L41 22.5 a2 2 0 0 1 0 3 L33 30 L27 24 Z" fill="#ffd400" />
      <path d="M27 24 L33 30 L9 44 Z" fill="#f23d4f" />
    </>
  ),
} satisfies Record<string, ReactNode>;
