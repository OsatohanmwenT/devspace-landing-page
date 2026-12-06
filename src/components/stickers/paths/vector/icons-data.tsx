import type { ReactNode } from "react";
import { B, D, E, G, K, L, LB, M, N, O, PB, R, S, V, W, Y } from "./colors";
import { Line } from "./kit";

/* Data: storing, querying, moving and charting it. */

export const DATA_ICONS = {
  database: (
    <>
      <path d="M8 10 V38 a16 6 0 0 0 32 0 V10" fill={B} />
      <path d="M8 19 a16 6 0 0 0 32 0 M8 28 a16 6 0 0 0 32 0" fill="none" />
      <ellipse cx="24" cy="10" rx="16" ry="6" fill={PB} />
      <path d="M12 22 v4 M12 31 v4" stroke={W} strokeWidth={2.5} />
    </>
  ),
  table: (
    <>
      <rect x="4" y="7" width="40" height="34" rx="4" fill={W} />
      <path d="M4 11 a4 4 0 0 1 4 -4 h32 a4 4 0 0 1 4 4 v5 H4 Z" fill={B} />
      <rect x="4" y="24" width="40" height="8" fill={L} />
      <Line d="M4 24 H44 M4 32 H44 M17 16 V41 M31 16 V41" />
    </>
  ),
  venn: (
    <>
      <circle cx="17" cy="24" r="13" fill={B} />
      <circle cx="31" cy="24" r="13" fill={V} />
      <path d="M24 13 a13 13 0 0 1 0 22 a13 13 0 0 1 0 -22 Z" fill={L} />
    </>
  ),
  magnifier: (
    <>
      <path d="M29 29 L42 42" stroke={K} strokeWidth={9} />
      <path d="M30 30 L41 41" stroke={O} strokeWidth={5} />
      <circle cx="20" cy="20" r="14" fill={N} />
      <circle cx="20" cy="20" r="10" fill={PB} />
      <path d="M14 17 a7 7 0 0 1 5 -5" fill="none" stroke={W} strokeWidth={3} />
    </>
  ),
  "bar-chart": (
    <>
      <rect x="8" y="28" width="8" height="14" rx="1.5" fill={O} />
      <rect x="20" y="18" width="8" height="24" rx="1.5" fill={B} />
      <rect x="32" y="7" width="8" height="35" rx="1.5" fill={L} />
      <Line d="M4 4 V43 H45" width={2.5} />
    </>
  ),
  "line-chart": (
    <>
      <rect x="3" y="6" width="42" height="36" rx="5" fill={W} />
      <Line d="M9 34 H39" />
      <path d="M9 31 L17 23 L23 27 L33 15" fill="none" stroke={B} strokeWidth={3.5} />
      <circle cx="35" cy="13" r="4" fill={L} />
    </>
  ),
  "pie-chart": (
    <>
      <circle cx="22" cy="26" r="17" fill={B} />
      <path d="M22 26 V9 A17 17 0 0 0 5 26 Z" fill={O} />
      <path d="M26 22 V5 A17 17 0 0 1 43 22 Z" fill={L} />
    </>
  ),
  spreadsheet: (
    <>
      <rect x="4" y="5" width="40" height="38" rx="4" fill={W} />
      <path d="M4 9 a4 4 0 0 1 4 -4 h32 a4 4 0 0 1 4 4 v4 H4 Z" fill={G} />
      <rect x="17" y="21" width="14" height="8" fill={L} stroke={G} strokeWidth={2.5} />
      <Line d="M4 21 H44 M4 29 H44 M4 37 H44 M17 13 V43 M31 13 V43" width={1.5} />
    </>
  ),
  gauge: (
    <>
      <path d="M4 36 a20 20 0 0 1 40 0 Z" fill={W} />
      <path d="M4 36 a20 20 0 0 1 6 -14.1 l5.6 5.6 a12 12 0 0 0 -3.6 8.5 Z" fill={G} />
      <path d="M10 21.9 a20 20 0 0 1 28 0 l-5.6 5.6 a12 12 0 0 0 -16.8 0 Z" fill={Y} />
      <path d="M38 21.9 a20 20 0 0 1 6 14.1 h-8 a12 12 0 0 0 -3.6 -8.5 Z" fill={R} />
      <path d="M24 36 L33 22" strokeWidth={3} />
      <circle cx="24" cy="36" r="3.5" fill={K} />
      <Line d="M2 40 H46" width={2.5} />
    </>
  ),
  flask: (
    <>
      <path d="M18 4 H30 V16 L41 38 a4 4 0 0 1 -3.6 6 H9.6 a4 4 0 0 1 -3.6 -6 L18 16 Z" fill={W} />
      <path d="M12.5 28 H35.5 L41 38 a4 4 0 0 1 -3.6 6 H9.6 a4 4 0 0 1 -3.6 -6 Z" fill={L} />
      <circle cx="20" cy="35" r="2" fill={W} />
      <circle cx="28" cy="38" r="1.5" fill={W} />
      <circle cx="31" cy="20" r="2" fill={W} />
      <Line d="M16 4 H32" width={3} />
    </>
  ),
  scatter: (
    <>
      <rect x="3" y="4" width="42" height="40" rx="5" fill={W} />
      <path d="M9 38 L39 10" stroke={O} strokeWidth={3} />
      {[
        [12, 30], [17, 36], [20, 24], [26, 28], [24, 18], [31, 22], [33, 12], [38, 18],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" fill={B} />
      ))}
    </>
  ),
  "bell-curve": (
    <>
      <path d="M2 40 C 14 40, 16 8, 24 8 S 34 40, 46 40 Z" fill={B} />
      <path d="M14 40 C 18 30, 20 8, 24 8 S 30 30, 34 40 Z" fill={LB} stroke="none" />
      <path d="M2 40 C 14 40, 16 8, 24 8 S 34 40, 46 40" fill="none" />
      <path d="M24 9 V40" stroke={L} strokeWidth={3} />
      <Line d="M1 41 H47" width={2.5} />
    </>
  ),
  panda: (
    <>
      <circle cx="11" cy="11" r="6" fill={K} />
      <circle cx="37" cy="11" r="6" fill={K} />
      <ellipse cx="24" cy="26" rx="19" ry="17" fill={W} />
      <ellipse cx="16" cy="24" rx="5" ry="6" fill={K} transform="rotate(-25 16 24)" />
      <ellipse cx="32" cy="24" rx="5" ry="6" fill={K} transform="rotate(25 32 24)" />
      <circle cx="17" cy="23" r="1.8" fill={W} stroke="none" />
      <circle cx="31" cy="23" r="1.8" fill={W} stroke="none" />
      <ellipse cx="24" cy="31" rx="3" ry="2" fill={K} />
      <path d="M20 35 q4 3 8 0" fill="none" />
      <circle cx="11" cy="32" r="2.5" fill={M} stroke="none" />
      <circle cx="37" cy="32" r="2.5" fill={M} stroke="none" />
    </>
  ),
  pipe: (
    <>
      <path d="M2 10 H30 a8 8 0 0 1 8 8 V30" fill="none" stroke={K} strokeWidth={14} strokeLinecap="butt" />
      <path d="M2 10 H30 a8 8 0 0 1 8 8 V30" fill="none" stroke={S} strokeWidth={10} strokeLinecap="butt" />
      <path d="M2 8 H30" stroke={E} strokeWidth={2.5} strokeLinecap="butt" />
      <rect x="12" y="2" width="6" height="16" rx="1.5" fill={D} />
      <rect x="30" y="22" width="16" height="6" rx="1.5" fill={D} />
      <path d="M38 33 c-3 4 -3 7 0 8 c3 -1 3 -4 0 -8 Z" fill={B} />
      <path d="M38 43 c-2 3 -2 4 0 4.5 c2 -.5 2 -1.5 0 -4.5 Z" fill={B} />
    </>
  ),
  conveyor: (
    <>
      <rect x="5" y="9" width="10" height="10" rx="1.5" fill={B} />
      <rect x="19" y="9" width="10" height="10" rx="5" fill={L} />
      <path d="M33 19 L38 9 L43 19 Z" fill={O} />
      <rect x="2" y="24" width="44" height="14" rx="7" fill={S} />
      {[9, 19, 29, 39].map((x) => (
        <circle key={x} cx={x} cy="31" r="3" fill={E} />
      ))}
    </>
  ),
  warehouse: (
    <>
      <path d="M3 18 L24 5 L45 18 V44 H3 Z" fill={B} />
      <rect x="9" y="22" width="30" height="22" fill={E} />
      <rect x="12" y="34" width="9" height="9" fill={O} />
      <rect x="27" y="34" width="9" height="9" fill={L} />
      <rect x="19.5" y="26" width="9" height="8" fill={LB} />
      <Line d="M1 44 H47" width={2.5} />
    </>
  ),
  cube: (
    <>
      <path d="M24 4 L43 14 L24 24 L5 14 Z" fill={L} />
      <path d="M5 14 L24 24 V45 L5 35 Z" fill={B} />
      <path d="M43 14 L24 24 V45 L43 35 Z" fill={N} />
      <path d="M14 19 V40 M34 19 V40 M14.5 9 L33.5 19 M33.5 9 L14.5 19" fill="none" stroke={W} strokeOpacity={0.5} strokeWidth={1.2} />
    </>
  ),
  formula: (
    <>
      <rect x="3" y="6" width="42" height="36" rx="6" fill={W} />
      <path d="M22 13 c-4 -1 -6 1 -6.5 4 L12 36 c-.5 3 -2.5 4 -5 3.5" fill="none" stroke={B} strokeWidth={3.5} />
      <path d="M11 22 H21" stroke={B} strokeWidth={3.5} />
      <path d="M26 22 L38 36 M38 22 L26 36" stroke={O} strokeWidth={3.5} />
    </>
  ),
  sigma: (
    <>
      <rect x="4" y="4" width="40" height="40" rx="8" fill={L} />
      <path d="M34 13 H14 L25 24 L14 35 H34" fill="none" strokeWidth={4} />
    </>
  ),
} satisfies Record<string, ReactNode>;

