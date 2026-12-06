import type { ReactNode } from "react";
import { B, E, K, L, LB, M, N, O, PB, R, S, W, Y, G } from "./colors";
import { Line, Tube } from "./kit";

/* Writing code. 48×48, ink stroke set by the sticker. */

export const CODE_ICONS = {
  /* Python: the two interlocking snakes */
  python: (
    <>
      <path d="M18 3 H28 A5 5 0 0 1 33 8 V17 H23 V27 A5 5 0 0 1 18 32 H8 A5 5 0 0 1 3 27 V18 A5 5 0 0 1 8 13 H13 V8 A5 5 0 0 1 18 3 Z" fill={B} />
      <path d="M18 3 H28 A5 5 0 0 1 33 8 V17 H23 V27 A5 5 0 0 1 18 32 H8 A5 5 0 0 1 3 27 V18 A5 5 0 0 1 8 13 H13 V8 A5 5 0 0 1 18 3 Z" fill={Y} transform="rotate(180 24 24)" />
      <circle cx="18" cy="8" r="2" fill={W} />
      <circle cx="30" cy="40" r="2" fill={W} />
    </>
  ),
  "code-file": (
    <>
      <path d="M9 4 H30 L39 13 V44 H9 Z" fill={W} />
      <path d="M30 4 V13 H39" fill={E} />
      <Line d="M14 20 H24" />
      <path d="M18 26 H32" stroke={B} strokeWidth={3} />
      <path d="M18 32 H28" stroke={L} strokeWidth={3} />
      <path d="M14 38 H22" stroke={M} strokeWidth={3} />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="7" width="42" height="34" rx="5" fill={N} />
      <path d="M3 12 a5 5 0 0 1 5 -5 h32 a5 5 0 0 1 5 5 v3 H3 Z" fill={E} />
      <circle cx="9" cy="11" r="1.6" fill={R} stroke="none" />
      <circle cx="14" cy="11" r="1.6" fill={Y} stroke="none" />
      <circle cx="19" cy="11" r="1.6" fill={G} stroke="none" />
      <path d="M11 22 L18 27 L11 32" fill="none" stroke={L} strokeWidth={3} />
      <path d="M22 33 H32" stroke={L} strokeWidth={3} />
    </>
  ),
  "html-tag": (
    <>
      <rect x="3" y="8" width="42" height="32" rx="7" fill={B} />
      <path d="M16 17 L9 24 L16 31 M32 17 L39 24 L32 31" fill="none" stroke={W} strokeWidth={3.5} />
      <path d="M27 14 L21 34" stroke={L} strokeWidth={3.5} />
    </>
  ),
  browser: (
    <>
      <rect x="3" y="6" width="42" height="36" rx="5" fill={W} />
      <path d="M3 11 a5 5 0 0 1 5 -5 h32 a5 5 0 0 1 5 5 v3 H3 Z" fill={PB} />
      <circle cx="9" cy="10" r="1.5" fill={R} stroke="none" />
      <circle cx="14" cy="10" r="1.5" fill={Y} stroke="none" />
      <rect x="8" y="19" width="15" height="11" rx="2" fill={B} />
      <path d="M27 21 H39" stroke={L} strokeWidth={3} />
      <path d="M27 27 H35" stroke={S} strokeWidth={3} />
      <rect x="8" y="34" width="9" height="4" rx="1" fill={PB} />
      <rect x="20" y="34" width="9" height="4" rx="1" fill={PB} />
      <rect x="32" y="34" width="8" height="4" rx="1" fill={PB} />
    </>
  ),
  cursor: (
    <>
      <path d="M16 12 L16 42 L23 35 L28 45 L33 43 L28 33 L38 33 Z" fill={W} />
      <Line d="M10 6 L13 10 M4 15 L9 16 M18 3 L18 8" width={2.5} />
    </>
  ),
  "paint-roller": (
    <>
      <rect x="4" y="5" width="32" height="12" rx="4" fill={B} />
      <path d="M8 9 H30" stroke={LB} strokeWidth={3} />
      <path d="M36 11 H42 V24 H24 V30" fill="none" strokeWidth={3} />
      <rect x="20" y="30" width="8" height="15" rx="3" fill={O} />
      <path d="M10 17 V24 a2.5 2.5 0 0 0 5 0 V17" fill={B} />
    </>
  ),
  "box-model": (
    <>
      <rect x="3" y="5" width="42" height="38" rx="3" fill={O} />
      <rect x="9" y="11" width="30" height="26" rx="2" fill={K} />
      <rect x="12" y="14" width="24" height="20" rx="1" fill={L} />
      <rect x="17" y="19" width="14" height="10" rx="1" fill={B} />
    </>
  ),
  bug: (
    <>
      <Line d="M17 8 L20 13 M31 8 L28 13" width={2.5} />
      <Line d="M8 20 L14 23 M6 30 H13 M8 40 L14 36 M40 20 L34 23 M42 30 H35 M40 40 L34 36" width={2.5} />
      <circle cx="24" cy="16" r="6" fill={N} />
      <ellipse cx="24" cy="30" rx="11" ry="13" fill={R} />
      <Line d="M24 18 V43" />
      <circle cx="18.5" cy="28" r="2.3" fill={K} stroke="none" />
      <circle cx="29.5" cy="28" r="2.3" fill={K} stroke="none" />
      <circle cx="20" cy="36" r="1.8" fill={K} stroke="none" />
      <circle cx="28" cy="36" r="1.8" fill={K} stroke="none" />
    </>
  ),
  "git-branch": (
    <>
      <Tube d="M14 10 V38" color={N} width={4} />
      <Tube d="M34 12 C 34 24, 14 22, 14 30" color={N} width={4} />
      <circle cx="14" cy="9" r="5" fill={O} />
      <circle cx="34" cy="11" r="5" fill={L} />
      <circle cx="14" cy="39" r="5" fill={B} />
    </>
  ),
  merge: (
    <>
      <Tube d="M12 9 C 12 22, 24 20, 24 30" color={N} width={4} />
      <Tube d="M36 9 C 36 22, 24 20, 24 30 V38" color={N} width={4} />
      <circle cx="12" cy="9" r="5" fill={L} />
      <circle cx="36" cy="9" r="5" fill={B} />
      <circle cx="24" cy="39" r="5.5" fill={O} />
    </>
  ),
  commits: (
    <>
      <Tube d="M11 10 C 30 10, 36 14, 36 24 C 36 34, 18 32, 13 38" color={N} width={4} />
      <circle cx="11" cy="10" r="6" fill={B} />
      <circle cx="36" cy="24" r="6" fill={L} />
      <circle cx="12" cy="39" r="6" fill={O} />
      <circle cx="9.5" cy="8.5" r="1.6" fill={W} stroke="none" />
    </>
  ),
  tag: (
    <>
      <path d="M4 24 L16 11 H43 V37 H16 Z" fill={Y} />
      <circle cx="16" cy="24" r="3" fill={W} />
      <Line d="M24 20 H37 M24 28 H33" width={2.5} />
    </>
  ),
  stack: (
    <>
      <path d="M24 30 L44 36 L24 43 L4 36 Z" fill={N} />
      <path d="M24 19 L44 25 L24 32 L4 25 Z" fill={B} />
      <path d="M24 6 L44 13 L24 20 L4 13 Z" fill={L} />
    </>
  ),
} satisfies Record<string, ReactNode>;

