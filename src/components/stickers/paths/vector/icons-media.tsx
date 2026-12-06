import type { ReactNode } from "react";
import { B, D, G, K, L, LB, M, N, O, PB, R, S, T, V, W, Y } from "./colors";
import { Line } from "./kit";

/* Marketing, social and media: campaigns, engagement, filming, editing and publishing. */

export const MEDIA_ICONS = {
  megaphone: (
    <>
      <path d="M10 28 L14 42 H20 L17 28 Z" fill={S} />
      <path d="M6 17 H16 L36 6 V38 L16 28 H6 a3 3 0 0 1 -3 -3 V20 a3 3 0 0 1 3 -3 Z" fill={O} />
      <rect x="3" y="17" width="13" height="11" rx="3" fill={B} />
      <Line d="M41 16 L46 13 M42 22 H47 M41 28 L46 31" width={2.5} />
    </>
  ),
  funnel: (
    <>
      <path d="M3 5 H45 L29 25 V42 L19 46 V25 Z" fill={B} />
      <path d="M10 14 H38" stroke={LB} strokeWidth={3} />
      <path d="M19 25 H29 V42 L19 46 Z" fill={L} />
    </>
  ),
  envelope: (
    <>
      <rect x="3" y="9" width="42" height="30" rx="4" fill={W} />
      <path d="M4 11 L24 27 L44 11" fill="none" strokeWidth={2.5} />
      <circle cx="40" cy="10" r="6" fill={R} />
    </>
  ),
  heart: (
    <>
      <path d="M24 43 C 10 33, 3 25, 3 16 a10 10 0 0 1 21 -4 a10 10 0 0 1 21 4 c0 9 -7 17 -21 27 Z" fill={M} />
      <path d="M10 15 a6 6 0 0 1 6 -5" fill="none" stroke={W} strokeWidth={3} />
    </>
  ),
  "thumbs-up": (
    <>
      <rect x="3" y="21" width="9" height="23" rx="2" fill={B} />
      <path d="M15 22 L24 5 c4 0 6 3 5 7 l-2 8 H41 a4 4 0 0 1 4 5 l-4 15 a5 5 0 0 1 -5 4 H15 Z" fill={O} />
      <Line d="M33 28 H43 M33 35 H41" width={1.6} />
    </>
  ),
  hashtag: (
    <path
      d="M17 4 L14 15 H5 v7 h7 l-2 6 H3 v7 h5 L5 45 h7 l3 -10 h8 l-3 10 h7 l3 -10 h8 v-7 h-6 l2 -6 h8 v-7 h-6 l3 -11 h-7 l-3 11 h-8 l3 -11 Z M19 22 h8 l-2 6 h-8 Z"
      fill={B}
      fillRule="evenodd"
    />
  ),
  comment: (
    <>
      <path d="M4 10 a6 6 0 0 1 6 -6 h28 a6 6 0 0 1 6 6 v16 a6 6 0 0 1 -6 6 H20 l-10 10 v-10 a6 6 0 0 1 -6 -6 Z" fill={L} />
      <circle cx="15" cy="18" r="2.5" fill={K} />
      <circle cx="24" cy="18" r="2.5" fill={K} />
      <circle cx="33" cy="18" r="2.5" fill={K} />
    </>
  ),
  magnet: (
    <>
      <path d="M6 6 H18 V24 a6 6 0 0 0 12 0 V6 H42 V24 a18 18 0 0 1 -36 0 Z" fill={R} />
      <rect x="6" y="6" width="12" height="8" fill={W} />
      <rect x="30" y="6" width="12" height="8" fill={W} />
    </>
  ),
  clapper: (
    <>
      <rect x="4" y="19" width="40" height="25" rx="3" fill={N} />
      <path d="M4 12 L42 4 L44 11 L5 19 Z" fill={W} />
      <path d="M11 10.5 L15 17 M20 8.5 L24 15 M29 6.5 L33 13 M38 4.6 L42 11" stroke={K} strokeWidth={3.5} />
      <rect x="4" y="19" width="40" height="6" fill={W} />
      <path d="M11 19 L15 25 M20 19 L24 25 M29 19 L33 25 M38 19 L42 25" stroke={K} strokeWidth={3.5} />
      <Line d="M10 32 H22 M10 37 H18" />
      <circle cx="36" cy="35" r="3" fill={R} />
    </>
  ),
  film: (
    <>
      <rect x="2" y="9" width="44" height="30" rx="2" fill={K} />
      <rect x="8" y="16" width="14" height="16" rx="1.5" fill={LB} />
      <rect x="26" y="16" width="14" height="16" rx="1.5" fill={L} />
      {[6, 14, 22, 30, 38].map((x) => (
        <g key={x}>
          <rect x={x} y="11" width="4" height="3" rx="0.8" fill={W} stroke="none" />
          <rect x={x} y="34" width="4" height="3" rx="0.8" fill={W} stroke="none" />
        </g>
      ))}
    </>
  ),
  scissors: (
    <>
      <path d="M8 4 L30 32 M40 4 L18 32" stroke={K} strokeWidth={6} />
      <path d="M8 4 L30 32 M40 4 L18 32" stroke={S} strokeWidth={2.5} />
      <circle cx="13" cy="37" r="7" fill={R} />
      <circle cx="35" cy="37" r="7" fill={R} />
      <circle cx="13" cy="37" r="3" fill={W} />
      <circle cx="35" cy="37" r="3" fill={W} />
      <circle cx="24" cy="18" r="2.2" fill={Y} />
    </>
  ),
  timeline: (
    <>
      <rect x="2" y="10" width="44" height="34" rx="4" fill={N} />
      <rect x="5" y="14" width="18" height="7" rx="2" fill={LB} />
      <rect x="25" y="14" width="18" height="7" rx="2" fill={L} />
      <rect x="5" y="24" width="24" height="7" rx="2" fill={O} />
      <rect x="31" y="24" width="12" height="7" rx="2" fill={V} />
      <rect x="5" y="34" width="38" height="6" rx="2" fill={G} />
      <path d="M22 6 V43" stroke={R} strokeWidth={2} />
      <path d="M18 3 H26 L22 8 Z" fill={R} />
    </>
  ),
  waveform: (
    <>
      {[6, 12, 18, 10, 16, 8, 4].map((h, i) => (
        <rect key={i} x={3 + i * 6.3} y={24 - h} width="4" height={h * 2} rx="2" fill={T} />
      ))}
    </>
  ),
  headphones: (
    <>
      <path d="M8 30 V24 a16 16 0 0 1 32 0 V30" fill="none" stroke={K} strokeWidth={8} />
      <path d="M8 30 V24 a16 16 0 0 1 32 0 V30" fill="none" stroke={D} strokeWidth={4} />
      <rect x="3" y="26" width="12" height="17" rx="5" fill={B} />
      <rect x="33" y="26" width="12" height="17" rx="5" fill={B} />
    </>
  ),
  camera: (
    <>
      <path d="M15 11 L18 6 H30 L33 11 Z" fill={D} />
      <rect x="2" y="11" width="44" height="31" rx="6" fill={D} />
      <circle cx="24" cy="27" r="11" fill={K} />
      <circle cx="24" cy="27" r="7" fill={B} />
      <circle cx="21.5" cy="24.5" r="2.2" fill={W} stroke="none" />
      <circle cx="39" cy="17" r="2.2" fill={R} />
    </>
  ),
  microphone: (
    <>
      <path d="M10 22 a14 14 0 0 0 28 0" fill="none" strokeWidth={3} />
      <path d="M24 36 V44 M16 45 H32" fill="none" strokeWidth={3} />
      <rect x="15" y="2" width="18" height="30" rx="9" fill={S} />
      <path d="M15 12 H33 M15 18 H33" fill="none" stroke={D} strokeWidth={1.6} />
      <path d="M19 6 V14" stroke={W} strokeWidth={2.5} />
    </>
  ),
  "ring-light": (
    <>
      <path d="M24 38 V45 M16 46 H32" fill="none" strokeWidth={3} />
      <circle cx="24" cy="20" r="18" fill={Y} />
      <circle cx="24" cy="20" r="11" fill={W} />
      <circle cx="24" cy="18" r="4" fill={M} />
      <path d="M17 28 a7 7 0 0 1 14 0 Z" fill={M} />
    </>
  ),
  play: (
    <>
      <rect x="2" y="7" width="44" height="34" rx="10" fill={R} />
      <path d="M19 15 L33 24 L19 33 Z" fill={W} />
    </>
  ),
  picture: (
    <>
      <rect x="3" y="6" width="42" height="36" rx="5" fill={PB} />
      <circle cx="34" cy="15" r="4.5" fill={Y} />
      <path d="M3 34 L16 20 L27 31 L33 25 L45 36 V37 a5 5 0 0 1 -5 5 H8 a5 5 0 0 1 -5 -5 Z" fill={G} />
    </>
  ),
  keyframes: (
    <>
      <Line d="M2 32 H46" width={2.5} />
      <path d="M6 10 C 18 10, 22 30, 42 14" fill="none" strokeWidth={2} strokeDasharray="2 3" />
      <path d="M8 26 L14 32 L8 38 L2 32 Z" fill={Y} />
      <path d="M24 26 L30 32 L24 38 L18 32 Z" fill={Y} />
      <path d="M40 26 L46 32 L40 38 L34 32 Z" fill={L} />
      <circle cx="42" cy="13" r="5" fill={M} />
    </>
  ),
} satisfies Record<string, ReactNode>;

