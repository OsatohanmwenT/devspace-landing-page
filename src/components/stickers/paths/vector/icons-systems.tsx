import type { ReactNode } from "react";
import { B, D, E, G, K, L, LB, N, O, PB, R, S, T, V, W, Y } from "./colors";
import { Line, Tube } from "./kit";

/* Systems: servers, APIs, cloud, containers, delivery and security. */

const rack = (y: number, light: string) => (
  <g key={y}>
    <rect x="6" y={y} width="36" height="11" rx="3" fill={N} />
    <path d={`M11 ${y + 5.5} H26`} stroke={S} strokeWidth={2.5} />
    <circle cx="32" cy={y + 5.5} r="2" fill={light} />
    <circle cx="37" cy={y + 5.5} r="2" fill={G} />
  </g>
);

export const SYSTEMS_ICONS = {
  server: (
    <>
      {rack(4, L)}
      {rack(17, L)}
      {rack(30, O)}
      <Line d="M12 42 V45 M36 42 V45" width={3} />
    </>
  ),
  plug: (
    <>
      <Tube d="M24 33 V37 C 24 43, 30 44, 42 44" color={N} width={4} />
      <rect x="17" y="3" width="4" height="10" rx="1" fill={E} />
      <rect x="27" y="3" width="4" height="10" rx="1" fill={E} />
      <path d="M10 12 H38 V20 a14 14 0 0 1 -28 0 Z" fill={B} />
      <path d="M15 16 V21" stroke={LB} strokeWidth={3} />
    </>
  ),
  key: (
    <>
      <path d="M22 21 H44 V28 H40 V33 H34 V28 H22 Z" fill={Y} />
      <circle cx="14" cy="24" r="11" fill={Y} />
      <circle cx="11" cy="24" r="3.5" fill={W} />
    </>
  ),
  padlock: (
    <>
      <path d="M14 22 V14 a10 10 0 0 1 20 0 V22" fill="none" stroke={K} strokeWidth={8} />
      <path d="M14 22 V14 a10 10 0 0 1 20 0 V22" fill="none" stroke={S} strokeWidth={4} />
      <rect x="7" y="20" width="34" height="25" rx="5" fill={Y} />
      <circle cx="24" cy="30" r="3.5" fill={K} />
      <path d="M24 32 V38" strokeWidth={3.5} />
    </>
  ),
  shield: (
    <>
      <path d="M24 3 L42 9 V22 C 42 34, 33 41, 24 45 C 15 41, 6 34, 6 22 V9 Z" fill={B} />
      <path d="M24 3 V45 C 15 41, 6 34, 6 22 V9 Z" fill={LB} />
      <path d="M15 24 L22 31 L34 17" fill="none" stroke={L} strokeWidth={4.5} />
    </>
  ),
  gear: (
    <>
      <path
        d="M21 3 h6 l1 6 l4 2 l5 -4 l4 4 l-4 5 l2 4 l6 1 v6 l-6 1 l-2 4 l4 5 l-4 4 l-5 -4 l-4 2 l-1 6 h-6 l-1 -6 l-4 -2 l-5 4 l-4 -4 l4 -5 l-2 -4 l-6 -1 v-6 l6 -1 l2 -4 l-4 -5 l4 -4 l5 4 l4 -2 Z"
        fill={S}
      />
      <circle cx="24" cy="24" r="7" fill={E} />
    </>
  ),
  cloud: (
    <path d="M12 38 a9 9 0 0 1 -1 -18 a12 12 0 0 1 23 -4 a10 10 0 0 1 4 22 Z" fill={W} />
  ),
  "cloud-upload": (
    <>
      <path d="M12 36 a9 9 0 0 1 -1 -18 a12 12 0 0 1 23 -4 a10 10 0 0 1 4 22 Z" fill={W} />
      <path d="M24 44 V22 M16 29 L24 21 L32 29" fill="none" stroke={K} strokeWidth={8} />
      <path d="M24 44 V22 M16 29 L24 21 L32 29" fill="none" stroke={L} strokeWidth={4} />
    </>
  ),
  network: (
    <>
      <Line d="M24 10 V38 M9 24 H39 M24 24 L36 36" width={2.5} />
      <circle cx="24" cy="24" r="6" fill={N} />
      <circle cx="24" cy="7" r="5" fill={B} />
      <circle cx="7" cy="24" r="5" fill={L} />
      <circle cx="41" cy="24" r="5" fill={O} />
      <circle cx="24" cy="41" r="5" fill={V} />
      <circle cx="37" cy="37" r="3.5" fill={T} />
    </>
  ),
  microservices: (
    <>
      <Line d="M18 13 H30 M13 18 V30 M35 18 V30 M18 35 H30" width={2.5} />
      <rect x="4" y="4" width="15" height="15" rx="4" fill={B} />
      <rect x="29" y="4" width="15" height="15" rx="4" fill={L} />
      <rect x="4" y="29" width="15" height="15" rx="4" fill={O} />
      <rect x="29" y="29" width="15" height="15" rx="4" fill={V} />
    </>
  ),
  bolt: <path d="M29 2 L9 27 H22 L17 46 L39 19 H26 Z" fill={Y} />,
  schema: (
    <>
      <Line d="M20 14 H26 V32 H28" width={2.5} />
      <rect x="3" y="4" width="18" height="20" rx="3" fill={W} />
      <path d="M3 7 a3 3 0 0 1 3 -3 h12 a3 3 0 0 1 3 3 v3 H3 Z" fill={B} />
      <Line d="M7 15 H16 M7 20 H13" />
      <rect x="27" y="24" width="18" height="20" rx="3" fill={W} />
      <path d="M27 27 a3 3 0 0 1 3 -3 h12 a3 3 0 0 1 3 3 v3 H27 Z" fill={L} />
      <Line d="M31 35 H40 M31 40 H37" />
    </>
  ),
  floppy: (
    <>
      <path d="M5 5 H36 L43 12 V43 H5 Z" fill={B} />
      <rect x="13" y="5" width="20" height="12" fill={S} />
      <rect x="26" y="7" width="4" height="8" fill={K} stroke="none" />
      <rect x="10" y="24" width="28" height="19" rx="2" fill={W} />
      <Line d="M14 30 H34 M14 36 H28" />
    </>
  ),
  whale: (
    <>
      <path d="M3 22 H38 C 42 22, 44 18, 44 14 C 47 16, 47 22, 44 26 C 40 36, 30 42, 18 42 C 9 42, 3 34, 3 22 Z" fill={B} />
      <path d="M5 32 C 12 38, 26 38, 38 32 C 32 40, 24 42, 18 42 C 12 42, 7 38, 5 32 Z" fill={PB} />
      <circle cx="12" cy="28" r="2" fill={K} stroke="none" />
      <path d="M24 16 C 24 10, 21 7, 18 5 M24 16 C 24 10, 27 7, 30 5" fill="none" stroke={LB} strokeWidth={2.5} />
    </>
  ),
  container: (
    <>
      <rect x="2" y="11" width="44" height="26" rx="2" fill={O} />
      <path d="M8 15 V33 M14 15 V33 M20 15 V33 M26 15 V33 M32 15 V33 M38 15 V33" fill="none" strokeWidth={2.5} />
    </>
  ),
  containers: (
    <>
      <rect x="10" y="3" width="28" height="12" rx="1.5" fill={B} />
      <rect x="3" y="17" width="20" height="12" rx="1.5" fill={O} />
      <rect x="25" y="17" width="20" height="12" rx="1.5" fill={L} />
      <rect x="3" y="31" width="20" height="13" rx="1.5" fill={T} />
      <rect x="25" y="31" width="20" height="13" rx="1.5" fill={R} />
      <Line d="M17 6 V12 M24 6 V12 M31 6 V12 M10 20 V26 M16 20 V26 M32 20 V26 M38 20 V26 M10 34 V41 M16 34 V41 M32 34 V41 M38 34 V41" width={1.5} />
    </>
  ),
  ship: (
    <>
      <rect x="10" y="11" width="9" height="9" fill={B} />
      <rect x="20" y="11" width="9" height="9" fill={O} />
      <rect x="15" y="4" width="9" height="7" fill={L} />
      <rect x="32" y="9" width="7" height="11" fill={W} />
      <path d="M2 21 H46 L40 34 H8 Z" fill={N} />
      <path d="M6 28 H42" stroke={R} strokeWidth={3} />
      <path d="M1 40 q5.5 -4 11.5 0 t11.5 0 t11.5 0 t11.5 0" fill="none" stroke={LB} strokeWidth={3} />
    </>
  ),
  penguin: (
    <>
      <ellipse cx="24" cy="25" rx="15" ry="19" fill={K} />
      <ellipse cx="24" cy="30" rx="10" ry="13" fill={W} />
      <circle cx="19" cy="16" r="2.5" fill={W} stroke="none" />
      <circle cx="29" cy="16" r="2.5" fill={W} stroke="none" />
      <path d="M20 21 L24 18 L28 21 L24 24 Z" fill={O} />
      <ellipse cx="17" cy="44" rx="5" ry="2.5" fill={O} />
      <ellipse cx="31" cy="44" rx="5" ry="2.5" fill={O} />
    </>
  ),
  infinity: (
    <>
      <path d="M24 24 C 18 8, 3 8, 3 24 S 18 40, 24 24" fill="none" stroke={K} strokeWidth={10} />
      <path d="M24 24 C 30 8, 45 8, 45 24 S 30 40, 24 24" fill="none" stroke={K} strokeWidth={10} />
      <path d="M24 24 C 18 8, 3 8, 3 24 S 18 40, 24 24" fill="none" stroke={B} strokeWidth={6} />
      <path d="M24 24 C 30 8, 45 8, 45 24 S 30 40, 24 24" fill="none" stroke={L} strokeWidth={6} />
    </>
  ),
  pipeline: (
    <>
      <circle cx="24" cy="24" r="20" fill={G} />
      <path d="M14 24 L21 31 L34 17" fill="none" stroke={W} strokeWidth={5} />
    </>
  ),
  globe: (
    <>
      <circle cx="24" cy="24" r="20" fill={B} />
      <path d="M10 12 c5 0 9 3 8 8 c-1 4 3 6 2 10 c-1 4 -5 4 -7 8 C 8 34 5 28 5 22 c0 -4 2 -7 5 -10 Z" fill={G} />
      <path d="M30 6 c-2 4 2 6 6 7 c3 1 2 6 6 7 c1 0 2 0 2 0 C 43 13 37 7 30 6 Z" fill={G} />
      <path d="M33 30 c3 -2 7 -1 8 2 c-2 5 -6 8 -10 10 c0 -4 -1 -9 2 -12 Z" fill={G} />
    </>
  ),
  coins: (
    <>
      <path d="M4 30 v8 a12 5 0 0 0 24 0 v-8" fill={O} />
      <ellipse cx="16" cy="30" rx="12" ry="5" fill={Y} />
      <path d="M20 14 v8 a12 5 0 0 0 24 0 v-8" fill={O} />
      <ellipse cx="32" cy="14" rx="12" ry="5" fill={Y} />
      <path d="M20 26 v8 a12 5 0 0 0 24 0 v-8" fill={O} />
      <ellipse cx="32" cy="26" rx="12" ry="5" fill={Y} />
    </>
  ),
  siren: (
    <>
      <Line d="M24 2 V7 M8 8 L12 12 M40 8 L36 12 M2 22 H7 M41 22 H46" width={2.5} />
      <path d="M10 36 V26 a14 14 0 0 1 28 0 V36 Z" fill={R} />
      <path d="M16 26 a8 8 0 0 1 6 -7" fill="none" stroke={W} strokeWidth={3} />
      <rect x="5" y="36" width="38" height="8" rx="2" fill={S} />
    </>
  ),
  hacker: (
    <>
      <path d="M6 45 C 6 30, 10 20, 24 4 C 38 20, 42 30, 42 45 Z" fill={D} />
      <ellipse cx="24" cy="27" rx="11" ry="12" fill={K} />
      <rect x="15" y="23" width="7" height="4" rx="1.5" fill={L} />
      <rect x="26" y="23" width="7" height="4" rx="1.5" fill={L} />
      <path d="M18 34 H30" stroke={PB} strokeWidth={1.5} />
    </>
  ),
} satisfies Record<string, ReactNode>;
