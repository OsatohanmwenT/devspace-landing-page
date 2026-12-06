import type { ReactNode } from "react";
import { B, C, E, G, K, L, LB, M, O, PB, R, S, V, W, Y } from "./colors";
import { Line } from "./kit";

/* Product and delivery: discovery, planning, requirements and people. */

const person = (x: number, y: number, head: string, body: string, s = 1) => (
  <g key={`${x}-${y}`}>
    <path d={`M${x - 8 * s} ${y + 15 * s} a${8 * s} ${8 * s} 0 0 1 ${16 * s} 0 Z`} fill={body} />
    <circle cx={x} cy={y} r={5 * s} fill={head} />
  </g>
);

export const PRODUCT_ICONS = {
  roadmap: (
    <>
      <path d="M3 9 L16 4 L32 9 L45 4 V39 L32 44 L16 39 L3 44 Z" fill={PB} />
      <path d="M16 4 V39 M32 9 V44" fill="none" stroke={K} strokeWidth={1.2} />
      <path d="M8 37 C 14 30, 12 24, 20 23 S 28 16, 34 16" fill="none" stroke={K} strokeWidth={2.5} strokeDasharray="1 4" />
      <path d="M36 4 a6 6 0 0 1 6 6 c0 5 -6 10 -6 10 s-6 -5 -6 -10 a6 6 0 0 1 6 -6 Z" fill={R} />
      <circle cx="36" cy="10" r="2" fill={W} />
    </>
  ),
  kanban: (
    <>
      <rect x="2" y="4" width="44" height="40" rx="5" fill={E} />
      <Line d="M16.5 4 V44 M31.5 4 V44" width={1.5} />
      <rect x="5" y="9" width="9" height="8" rx="1.5" fill={Y} />
      <rect x="5" y="20" width="9" height="8" rx="1.5" fill={Y} />
      <rect x="5" y="31" width="9" height="8" rx="1.5" fill={Y} />
      <rect x="19.5" y="9" width="9" height="8" rx="1.5" fill={LB} />
      <rect x="19.5" y="20" width="9" height="8" rx="1.5" fill={LB} />
      <rect x="34.5" y="9" width="9" height="8" rx="1.5" fill={L} />
    </>
  ),
  persona: (
    <>
      <rect x="2" y="7" width="44" height="34" rx="5" fill={W} />
      <circle cx="15" cy="20" r="5.5" fill={O} />
      <path d="M6 37 a9 9 0 0 1 18 0 Z" fill={B} />
      <Line d="M29 17 H40 M29 24 H38 M29 31 H40" width={2.5} />
    </>
  ),
  interview: (
    <>
      <rect x="25" y="3" width="20" height="13" rx="4" fill={W} />
      <path d="M29 16 L28 21 L34 16" fill={W} />
      <Line d="M29 8 H40 M29 12 H36" width={1.6} />
      {person(12, 16, O, B)}
      {person(36, 28, M, G, 0.95)}
      <rect x="2" y="38" width="44" height="7" rx="2" fill={C} />
    </>
  ),
  clipboard: (
    <>
      <rect x="6" y="6" width="36" height="39" rx="4" fill={C} />
      <rect x="10" y="11" width="28" height="31" rx="2" fill={W} />
      <rect x="16" y="2" width="16" height="8" rx="3" fill={S} />
      <path d="M14 19 l2 2 l4 -4 M14 28 l2 2 l4 -4" fill="none" stroke={G} strokeWidth={2.5} />
      <rect x="14" y="35" width="5" height="5" rx="1" fill={E} />
      <Line d="M23 19 H34 M23 28 H32 M23 37 H33" />
    </>
  ),
  speech: (
    <>
      <path d="M3 8 a5 5 0 0 1 5 -5 h20 a5 5 0 0 1 5 5 v9 a5 5 0 0 1 -5 5 H12 l-6 5 v-5.5 a5 5 0 0 1 -3 -4.5 Z" fill={W} />
      <Line d="M9 10 H27 M9 15 H21" width={1.8} />
      <path d="M45 27 a5 5 0 0 0 -5 -5 h-17 a5 5 0 0 0 -5 5 v8 a5 5 0 0 0 5 5 h12 l6 5 v-5.5 a5 5 0 0 0 4 -4.5 Z" fill={B} />
      <Line d="M24 29 H39 M24 34 H33" width={1.8} />
    </>
  ),
  people: (
    <>
      {person(11, 13, O, B)}
      {person(37, 13, M, V)}
      {person(24, 21, Y, L, 1.2)}
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="7" width="40" height="37" rx="5" fill={W} />
      <path d="M4 12 a5 5 0 0 1 5 -5 h30 a5 5 0 0 1 5 5 v6 H4 Z" fill={R} />
      <Line d="M14 3 V11 M34 3 V11" width={3} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={10 + (i % 4) * 8} y={23 + Math.floor(i / 4) * 9} width="5" height="5" rx="1" fill={i === 5 ? L : E} strokeWidth={i === 5 ? 2 : 1.2} />
      ))}
    </>
  ),
  hourglass: (
    <>
      <path d="M12 6 H36 C 36 16, 28 20, 26 24 C 28 28, 36 32, 36 42 H12 C 12 32, 20 28, 22 24 C 20 20, 12 16, 12 6 Z" fill={W} />
      <path d="M16 13 H32 C 30 17, 26 19, 24 23 C 22 19, 18 17, 16 13 Z" fill={Y} stroke="none" />
      <path d="M15 40 C 17 33, 22 31, 24 31 C 26 31, 31 33, 33 40 Z" fill={Y} stroke="none" />
      <path d="M24 25 V31" stroke={Y} strokeWidth={2} />
      <path d="M12 6 H36 C 36 16, 28 20, 26 24 C 28 28, 36 32, 36 42 H12 C 12 32, 20 28, 22 24 C 20 20, 12 16, 12 6 Z" fill="none" />
      <rect x="8" y="2" width="32" height="5" rx="2" fill={C} />
      <rect x="8" y="41" width="32" height="5" rx="2" fill={C} />
    </>
  ),
  flag: (
    <>
      <path d="M10 4 V45" strokeWidth={3.5} />
      <path d="M10 6 C 18 2, 24 10, 32 7 L42 6 L36 15 L42 24 C 32 26, 26 19, 18 22 L10 24 Z" fill={R} />
      <path d="M14 11 C 18 9, 21 11, 24 12" fill="none" stroke={W} strokeWidth={2.5} />
      <rect x="4" y="42" width="12" height="4" rx="2" fill={K} />
    </>
  ),
  warning: (
    <>
      <path d="M24 4 L45 41 a2 2 0 0 1 -2 3 H5 a2 2 0 0 1 -2 -3 Z" fill={Y} />
      <path d="M24 16 V29" strokeWidth={4.5} />
      <circle cx="24" cy="36" r="2.6" fill={K} />
    </>
  ),
  sticky: (
    <>
      <path d="M3 5 H26 V24 L20 30 H3 Z" fill={Y} transform="rotate(-6 14 17)" />
      <path d="M18 16 H45 V38 L38 45 H18 Z" fill={M} transform="rotate(5 31 30)" />
      <Line d="M23 25 H39 M23 31 H36 M23 37 H33" width={1.8} />
      <Line d="M7 11 H20 M7 16 H17" width={1.8} />
    </>
  ),
  idea: (
    <>
      <Line d="M24 1 V4 M8 8 l2 2 M40 8 l-2 2 M2 22 h3 M43 22 h3" width={2.5} />
      <path d="M24 7 a14 14 0 0 1 8 25 v4 H16 v-4 a14 14 0 0 1 8 -25 Z" fill={Y} />
      <path d="M17 18 a8 8 0 0 1 6 -5" fill="none" stroke={W} strokeWidth={3} />
      <rect x="16" y="36" width="16" height="5" rx="1.5" fill={S} />
      <rect x="19" y="41" width="10" height="4" rx="1.5" fill={S} />
    </>
  ),
  process: (
    <>
      <path d="M2 12 H14 L22 24 L14 36 H2 L10 24 Z" fill={B} />
      <path d="M15 12 H27 L35 24 L27 36 H15 L23 24 Z" fill={L} />
      <path d="M28 12 H38 L46 24 L38 36 H28 L36 24 Z" fill={O} />
    </>
  ),
  gantt: (
    <>
      <rect x="2" y="3" width="44" height="42" rx="5" fill={W} />
      <rect x="6" y="8" width="16" height="6" rx="3" fill={B} />
      <rect x="14" y="17" width="18" height="6" rx="3" fill={L} />
      <rect x="22" y="26" width="14" height="6" rx="3" fill={O} />
      <rect x="30" y="35" width="12" height="6" rx="3" fill={M} />
      <path d="M27 5 V43" stroke={R} strokeWidth={1.6} strokeDasharray="2 2" />
    </>
  ),
} satisfies Record<string, ReactNode>;

