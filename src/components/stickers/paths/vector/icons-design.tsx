import type { ReactNode } from "react";
import { B, C, E, G, K, L, M, N, O, PB, R, S, T, V, W, Y } from "./colors";
import { Line } from "./kit";

/* Design: drawing tools, layout, type, colour, components and systems. */

export const DESIGN_ICONS = {
  "pen-tool": (
    <>
      <path d="M24 3 L37 22 L29 43 H19 L11 22 Z" fill={B} />
      <path d="M24 3 V22" stroke={W} strokeWidth={2} />
      <circle cx="24" cy="25" r="3.5" fill={W} />
      <rect x="17" y="40" width="14" height="6" rx="1.5" fill={N} />
    </>
  ),
  bezier: (
    <>
      <path d="M6 40 C 10 10, 38 38, 42 8" fill="none" stroke={K} strokeWidth={6} />
      <path d="M6 40 C 10 10, 38 38, 42 8" fill="none" stroke={B} strokeWidth={2.5} />
      <Line d="M6 40 L16 6 M42 8 L32 42" width={1.5} />
      <circle cx="16" cy="6" r="3" fill={W} />
      <circle cx="32" cy="42" r="3" fill={W} />
      <rect x="2" y="36" width="8" height="8" fill={L} />
      <rect x="38" y="4" width="8" height="8" fill={L} />
    </>
  ),
  pencil: (
    <>
      <path d="M33 4 L44 15 L16 43 L5 43 L5 32 Z" fill={Y} />
      <path d="M33 4 L44 15 L40 19 L29 8 Z" fill={M} />
      <path d="M29 8 L40 19 L37 22 L26 11 Z" fill={S} />
      <path d="M5 32 L16 43 H5 Z" fill={C} />
      <path d="M5 38 L10 43 H5 Z" fill={K} />
    </>
  ),
  ruler: (
    <>
      <rect x="2" y="14" width="44" height="20" rx="3" fill={Y} />
      <Line d="M8 14 V24 M14 14 V20 M20 14 V24 M26 14 V20 M32 14 V24 M38 14 V20" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="4" width="42" height="40" rx="5" fill={W} />
      <rect x="8" y="9" width="32" height="8" rx="2" fill={B} />
      <rect x="8" y="21" width="9" height="18" rx="2" fill={L} />
      <rect x="21" y="21" width="19" height="8" rx="2" fill={M} />
      <rect x="21" y="32" width="19" height="7" rx="2" fill={PB} />
    </>
  ),
  wireframe: (
    <>
      <rect x="3" y="4" width="42" height="40" rx="5" fill={W} />
      <rect x="8" y="9" width="32" height="5" rx="2" fill={E} />
      <rect x="8" y="18" width="16" height="14" fill={E} />
      <Line d="M8 18 L24 32 M24 18 L8 32" width={1.5} />
      <Line d="M28 20 H40 M28 25 H37 M28 30 H39 M8 38 H22" />
    </>
  ),
  prototype: (
    <>
      <path d="M17 12 C 30 12, 31 20, 31 26" fill="none" strokeWidth={2.5} strokeDasharray="3 3" />
      <path d="M27 24 L31 30 L35 24" fill="none" strokeWidth={2.5} />
      <rect x="3" y="3" width="15" height="22" rx="3" fill={N} />
      <rect x="6" y="7" width="9" height="6" rx="1" fill={B} />
      <rect x="6" y="15" width="9" height="3" rx="1" fill={W} />
      <rect x="27" y="23" width="17" height="23" rx="3" fill={N} />
      <rect x="30" y="27" width="11" height="6" rx="1" fill={L} />
      <rect x="30" y="35" width="11" height="3" rx="1" fill={W} />
    </>
  ),
  layers: (
    <>
      <path d="M24 26 L45 36 L24 46 L3 36 Z" fill={V} />
      <path d="M24 15 L45 25 L24 35 L3 25 Z" fill={B} />
      <path d="M24 3 L45 13 L24 23 L3 13 Z" fill={L} />
    </>
  ),
  component: (
    <>
      <path d="M24 2 L33 11 L24 20 L15 11 Z" fill={V} />
      <path d="M11 15 L20 24 L11 33 L2 24 Z" fill={V} />
      <path d="M37 15 L46 24 L37 33 L28 24 Z" fill={V} />
      <path d="M24 28 L33 37 L24 46 L15 37 Z" fill={B} />
    </>
  ),
  tokens: (
    <>
      <rect x="20" y="2" width="12" height="30" rx="3" fill={M} transform="rotate(30 26 36)" />
      <rect x="18" y="4" width="12" height="30" rx="3" fill={L} transform="rotate(12 24 36)" />
      <rect x="18" y="6" width="12" height="32" rx="3" fill={B} />
      <circle cx="24" cy="32" r="2.5" fill={W} />
    </>
  ),
  accessibility: (
    <>
      <circle cx="24" cy="24" r="21" fill={B} />
      <circle cx="24" cy="12" r="3.5" fill={W} />
      <path d="M12 18 L24 20 L36 18 M24 20 V28 L18 38 M24 28 L30 38" fill="none" stroke={W} strokeWidth={3.5} />
    </>
  ),
  guidelines: (
    <>
      <path d="M8 4 H40 V44 H8 Z" fill={O} />
      <rect x="8" y="4" width="6" height="40" fill={N} />
      <rect x="18" y="10" width="17" height="12" rx="2" fill={W} />
      <path d="M21 14 H32 M21 18 H28" fill="none" strokeWidth={1.8} />
      <rect x="18" y="26" width="7" height="7" rx="1.5" fill={L} />
      <rect x="28" y="26" width="7" height="7" rx="3.5" fill={B} />
    </>
  ),
  palette: (
    <>
      <path d="M24 4 C 36 4, 45 12, 45 22 C 45 30, 38 31, 34 30 C 30 29, 27 32, 29 36 C 31 41, 27 44, 23 44 C 11 44, 3 35, 3 24 C 3 12, 12 4, 24 4 Z" fill={C} />
      <circle cx="14" cy="17" r="4" fill={R} />
      <circle cx="25" cy="12" r="4" fill={Y} />
      <circle cx="36" cy="17" r="4" fill={L} />
      <circle cx="12" cy="29" r="4" fill={B} />
      <circle cx="20" cy="37" r="3.5" fill={M} />
    </>
  ),
  "color-wheel": (
    <>
      {[R, O, Y, L, G, T, B, V, M].map((c, i) => {
        const a0 = (i / 9) * Math.PI * 2 - Math.PI / 2;
        const a1 = ((i + 1) / 9) * Math.PI * 2 - Math.PI / 2;
        const p = (a: number, r: number) => `${(24 + Math.cos(a) * r).toFixed(2)} ${(24 + Math.sin(a) * r).toFixed(2)}`;
        return <path key={c} d={`M24 24 L${p(a0, 21)} A21 21 0 0 1 ${p(a1, 21)} Z`} fill={c} strokeWidth={1.2} />;
      })}
      <circle cx="24" cy="24" r="21" fill="none" />
      <circle cx="24" cy="24" r="7" fill={W} />
    </>
  ),
  typography: (
    <>
      <rect x="2" y="4" width="44" height="40" rx="6" fill={W} />
      <path d="M7 37 L16 11 H19 L28 37 M11 28 H24" fill="none" stroke={B} strokeWidth={4} />
      <circle cx="35" cy="31" r="5.5" fill="none" stroke={K} strokeWidth={3.5} />
      <path d="M40.5 24 V37" stroke={K} strokeWidth={3.5} />
    </>
  ),
  eyedropper: (
    <>
      <path d="M30 6 a6 6 0 0 1 9 0 l3 3 a6 6 0 0 1 0 9 l-5 5 l-12 -12 Z" fill={K} />
      <path d="M26 14 L34 22 L14 42 L7 43 L6 36 Z" fill={W} />
      <path d="M17 31 L23 31 L14 40 L8 41 Z" fill={B} />
      <circle cx="6" cy="45" r="2" fill={B} />
    </>
  ),
  brand: (
    <>
      <rect x="3" y="4" width="42" height="40" rx="6" fill={W} />
      <circle cx="24" cy="19" r="10" fill={B} />
      <path d="M19 19 L23 23 L30 15" fill="none" stroke={L} strokeWidth={3.5} />
      <path d="M12 35 H36" stroke={K} strokeWidth={3} />
      <path d="M17 40 H31" stroke={S} strokeWidth={2.5} />
    </>
  ),
  portfolio: (
    <>
      <path d="M3 12 a3 3 0 0 1 3 -3 h12 l4 4 h20 a3 3 0 0 1 3 3 v26 a3 3 0 0 1 -3 3 H6 a3 3 0 0 1 -3 -3 Z" fill={O} />
      <rect x="9" y="7" width="14" height="18" rx="1.5" fill={W} transform="rotate(-8 16 16)" />
      <rect x="22" y="6" width="16" height="18" rx="1.5" fill={PB} transform="rotate(6 30 15)" />
      <path d="M3 19 H45 V42 a3 3 0 0 1 -3 3 H6 a3 3 0 0 1 -3 -3 Z" fill={Y} />
    </>
  ),
} satisfies Record<string, ReactNode>;

