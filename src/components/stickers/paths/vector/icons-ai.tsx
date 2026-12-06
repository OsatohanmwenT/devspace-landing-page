import type { ReactNode } from "react";
import { B, E, G, K, L, M, N, O, PB, R, S, V, W, Y } from "./colors";
import { Line } from "./kit";

/* Machine learning and AI: models, training, language models, automation. */

export const AI_ICONS = {
  "neural-net": (
    <>
      <Line d="M8 12 L24 8 M8 12 L24 24 M8 12 L24 40 M8 36 L24 8 M8 36 L24 24 M8 36 L24 40 M24 8 L40 24 M24 24 L40 24 M24 40 L40 24" width={1.6} />
      <circle cx="8" cy="12" r="5" fill={B} />
      <circle cx="8" cy="36" r="5" fill={B} />
      <circle cx="24" cy="8" r="5" fill={L} />
      <circle cx="24" cy="24" r="5" fill={L} />
      <circle cx="24" cy="40" r="5" fill={L} />
      <circle cx="40" cy="24" r="6" fill={O} />
    </>
  ),
  brain: (
    <>
      <path d="M24 7 C 18 2, 8 5, 9 13 C 3 15, 3 24, 7 27 C 4 33, 9 41, 16 39 C 19 44, 24 43, 24 41 C 24 43, 29 44, 32 39 C 39 41, 44 33, 41 27 C 45 24, 45 15, 39 13 C 40 5, 30 2, 24 7 Z" fill={M} />
      <Line d="M24 7 V41 M15 15 c3 0 4 3 3 5 M12 26 c4 -1 6 2 5 5 M33 15 c-3 0 -4 3 -3 5 M36 26 c-4 -1 -6 2 -5 5" width={1.8} />
    </>
  ),
  "loss-curve": (
    <>
      <rect x="3" y="4" width="42" height="40" rx="5" fill={W} />
      <path d="M9 9 C 12 28, 18 34, 39 35" fill="none" stroke={R} strokeWidth={3.5} />
      <circle cx="39" cy="35" r="3.5" fill={L} />
      <Line d="M8 40 H41" width={1.5} />
    </>
  ),
  "decision-tree": (
    <>
      <Line d="M24 14 V18 H12 V26 M24 18 H36 V26 M12 32 L6 38 M12 32 L18 38 M36 32 L30 38 M36 32 L42 38" width={2.5} />
      <rect x="15" y="3" width="18" height="11" rx="3" fill={B} />
      <circle cx="12" cy="29" r="5" fill={L} />
      <circle cx="36" cy="29" r="5" fill={O} />
      <circle cx="6" cy="41" r="3.5" fill={G} />
      <circle cx="18" cy="41" r="3.5" fill={G} />
      <circle cx="30" cy="41" r="3.5" fill={R} />
      <circle cx="42" cy="41" r="3.5" fill={G} />
    </>
  ),
  target: (
    <>
      <circle cx="22" cy="26" r="19" fill={R} />
      <circle cx="22" cy="26" r="13.5" fill={W} />
      <circle cx="22" cy="26" r="8" fill={R} />
      <circle cx="22" cy="26" r="3" fill={W} />
      <path d="M22 26 L42 6" strokeWidth={3} />
      <path d="M38 4 L44 4 L44 10" fill={Y} />
    </>
  ),
  chat: (
    <>
      <path d="M4 8 a5 5 0 0 1 5 -5 h22 a5 5 0 0 1 5 5 v10 a5 5 0 0 1 -5 5 H14 L7 29 V23 a5 5 0 0 1 -3 -5 Z" fill={B} />
      <circle cx="13" cy="13" r="2" fill={W} stroke="none" />
      <circle cx="20" cy="13" r="2" fill={W} stroke="none" />
      <circle cx="27" cy="13" r="2" fill={W} stroke="none" />
      <path d="M44 25 a5 5 0 0 0 -5 -5 h-17 a5 5 0 0 0 -5 5 v9 a5 5 0 0 0 5 5 h12 l6 6 v-6 a5 5 0 0 0 4 -5 Z" fill={L} />
      <Line d="M23 27 H38 M23 32 H33" />
    </>
  ),
  sparkle: (
    <>
      <path d="M20 4 C 22 16, 24 18, 36 20 C 24 22, 22 24, 20 36 C 18 24, 16 22, 4 20 C 16 18, 18 16, 20 4 Z" fill={Y} />
      <path d="M37 28 C 38 34, 39 35, 45 36 C 39 37, 38 38, 37 44 C 36 38, 35 37, 29 36 C 35 35, 36 34, 37 28 Z" fill={L} />
      <circle cx="39" cy="9" r="3" fill={V} />
    </>
  ),
  prompt: (
    <>
      <rect x="3" y="6" width="42" height="36" rx="6" fill={W} />
      <Line d="M9 14 H30 M9 20 H24" width={2.5} />
      <rect x="7" y="28" width="34" height="9" rx="4.5" fill={E} />
      <path d="M12 32.5 H26" stroke={L} strokeWidth={3} />
      <path d="M29 30 V35" strokeWidth={2.5} />
      <circle cx="37" cy="32.5" r="3" fill={O} />
    </>
  ),
  embeddings: (
    <>
      <path d="M6 4 V42 H45" fill="none" strokeWidth={2.5} />
      <circle cx="32" cy="10" r="3.5" fill={B} />
      <circle cx="39" cy="13" r="3.5" fill={B} />
      <circle cx="34" cy="17" r="3.5" fill={B} />
      <circle cx="14" cy="18" r="3.5" fill={L} />
      <circle cx="20" cy="22" r="3.5" fill={L} />
      <circle cx="14" cy="26" r="3.5" fill={L} />
      <circle cx="30" cy="33" r="3.5" fill={O} />
      <circle cx="37" cy="35" r="3.5" fill={O} />
      <circle cx="32" cy="27" r="3.5" fill={O} />
    </>
  ),
  rag: (
    <>
      <path d="M4 3 H24 L31 10 V38 H4 Z" fill={W} />
      <Line d="M9 12 H20 M9 18 H25 M9 24 H18" />
      <path d="M33 33 L43 43" stroke={K} strokeWidth={8} />
      <path d="M34 34 L42 42" stroke={O} strokeWidth={4} />
      <circle cx="27" cy="27" r="10" fill={N} />
      <circle cx="27" cy="27" r="6.5" fill={PB} />
    </>
  ),
  wand: (
    <>
      <path d="M6 42 L30 18" stroke={K} strokeWidth={8} />
      <path d="M6 42 L30 18" stroke={N} strokeWidth={4} />
      <path d="M25 23 L30 18" stroke={W} strokeWidth={4} />
      <path d="M36 4 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 Z" fill={Y} />
      <circle cx="22" cy="8" r="2" fill={L} />
      <circle cx="42" cy="28" r="2" fill={M} />
    </>
  ),
  robot: (
    <>
      <Line d="M24 4 V10" width={2.5} />
      <circle cx="24" cy="4" r="3" fill={O} />
      <rect x="7" y="10" width="34" height="26" rx="8" fill={S} />
      <rect x="3" y="18" width="4" height="10" rx="2" fill={E} />
      <rect x="41" y="18" width="4" height="10" rx="2" fill={E} />
      <circle cx="17" cy="21" r="4.5" fill={L} />
      <circle cx="31" cy="21" r="4.5" fill={L} />
      <rect x="15" y="29" width="18" height="3" rx="1.5" fill={K} />
      <rect x="14" y="38" width="20" height="7" rx="3" fill={B} />
    </>
  ),
  flowchart: (
    <>
      <Line d="M24 12 V16 M24 30 V34 H10 V36 M24 34 H38 V36" width={2.5} />
      <rect x="13" y="3" width="22" height="9" rx="4.5" fill={B} />
      <path d="M24 16 L32 23 L24 30 L16 23 Z" fill={Y} />
      <rect x="3" y="36" width="14" height="9" rx="2" fill={L} />
      <rect x="31" y="36" width="14" height="9" rx="2" fill={G} />
    </>
  ),
  stopwatch: (
    <>
      <rect x="19" y="2" width="10" height="5" rx="1.5" fill={O} />
      <path d="M38 9 L42 13" strokeWidth={3.5} />
      <circle cx="24" cy="27" r="18" fill={W} />
      <path d="M24 27 V15" strokeWidth={3} />
      <path d="M24 27 L32 31" strokeWidth={3} />
      <circle cx="24" cy="27" r="2.5" fill={K} />
      <path d="M24 9 v3 M24 42 v3 M6 27 h3 M39 27 h3" fill="none" strokeWidth={2} />
    </>
  ),
} satisfies Record<string, ReactNode>;
