import type { ReactNode } from "react";
import { B, D, E, G, K, L, LB, M, N, O, PB, R, S, T, V, W, Y } from "./colors";

/* Mobile: phones, apps, touch, the stores. */

const apps = [B, L, O, M, T, Y];

export const MOBILE_ICONS = {
  phone: (
    <>
      <rect x="11" y="2" width="26" height="44" rx="6" fill={N} />
      <rect x="14" y="6" width="20" height="36" rx="3.5" fill={B} />
      <rect x="20" y="5" width="8" height="3" rx="1.5" fill={K} />
      {apps.map((c, i) => (
        <rect key={c} x={17 + (i % 2) * 8} y={13 + Math.floor(i / 2) * 8} width="6" height="6" rx="1.8" fill={c} strokeWidth={1.4} />
      ))}
    </>
  ),
  "android-phone": (
    <>
      <rect x="11" y="2" width="26" height="44" rx="5" fill={G} />
      <rect x="14" y="7" width="20" height="32" rx="2" fill={W} />
      <circle cx="24" cy="4.5" r="1.3" fill={K} stroke="none" />
      <rect x="17" y="11" width="14" height="6" rx="2" fill={L} />
      <rect x="17" y="21" width="14" height="14" rx="2" fill={PB} />
      <path d="M19 42.5 h2 M23 42.5 h2 M27 42.5 h2" strokeWidth={1.8} />
    </>
  ),
  "app-grid": (
    <>
      {[B, L, O, M, T, Y, V, G, R].map((c, i) => (
        <rect key={c} x={3 + (i % 3) * 15} y={3 + Math.floor(i / 3) * 15} width="12" height="12" rx="3.5" fill={c} />
      ))}
    </>
  ),
  notification: (
    <>
      <path d="M8 36 C 11 32, 11 28, 11 22 a13 13 0 0 1 26 0 c0 6 0 10 3 14 Z" fill={Y} />
      <path d="M19 38 a5 5 0 0 0 10 0" fill={O} />
      <path d="M16 20 a8 8 0 0 1 5 -6" fill="none" stroke={W} strokeWidth={3} />
      <circle cx="37" cy="10" r="7" fill={R} />
      <path d="M37 7 V13" stroke={W} strokeWidth={2.5} />
    </>
  ),
  touch: (
    <>
      <path d="M18 6 a8 8 0 0 0 -8 8 M30 6 a8 8 0 0 1 8 8" fill="none" strokeWidth={2.5} />
      <path d="M19 30 V14 a4 4 0 0 1 8 0 V24 l9 2 a5 5 0 0 1 4 6 l-2 10 a4 4 0 0 1 -4 4 H23 a4 4 0 0 1 -3 -1.5 L11 34 a3 3 0 0 1 4.5 -4 Z" fill={W} />
      <circle cx="23" cy="9" r="2" fill={L} />
    </>
  ),
  watch: (
    <>
      <rect x="16" y="2" width="16" height="44" rx="4" fill={S} />
      <rect x="9" y="11" width="30" height="26" rx="8" fill={N} />
      <rect x="13" y="15" width="22" height="18" rx="5" fill={B} />
      <path d="M17 27 L21 23 L25 26 L31 19" fill="none" stroke={L} strokeWidth={2.5} />
      <rect x="39" y="19" width="3" height="6" rx="1.5" fill={D} />
    </>
  ),
  jetpack: (
    <>
      <path d="M13 36 L10 46 L16 42 L22 46 L19 36 Z" fill={Y} />
      <path d="M29 36 L26 46 L32 42 L38 46 L35 36 Z" fill={Y} />
      <path d="M14 36 L16 42 L18 36 M30 36 L32 42 L34 36" fill={O} />
      <rect x="9" y="6" width="14" height="30" rx="7" fill={S} />
      <rect x="25" y="6" width="14" height="30" rx="7" fill={S} />
      <rect x="20" y="14" width="8" height="12" rx="2" fill={B} />
      <path d="M13 12 V24 M29 12 V24" stroke={E} strokeWidth={3} />
    </>
  ),
  widget: (
    <>
      <rect x="3" y="3" width="27" height="20" rx="5" fill={B} />
      <path d="M8 10 H20" stroke={W} strokeWidth={3} />
      <path d="M8 16 H15" stroke={LB} strokeWidth={3} />
      <rect x="33" y="3" width="12" height="20" rx="5" fill={L} />
      <rect x="3" y="26" width="12" height="19" rx="5" fill={M} />
      <rect x="18" y="26" width="27" height="19" rx="5" fill={T} />
      <circle cx="31.5" cy="35.5" r="5" fill={W} />
    </>
  ),
  download: (
    <>
      <path d="M24 4 V28 M13 18 L24 29 L35 18" fill="none" stroke={K} strokeWidth={11} />
      <path d="M24 4 V28 M13 18 L24 29 L35 18" fill="none" stroke={B} strokeWidth={6} />
      <path d="M5 30 V40 a4 4 0 0 0 4 4 H39 a4 4 0 0 0 4 -4 V30" fill="none" stroke={K} strokeWidth={9} />
      <path d="M5 30 V40 a4 4 0 0 0 4 4 H39 a4 4 0 0 0 4 -4 V30" fill="none" stroke={L} strokeWidth={4.5} />
    </>
  ),
  devices: (
    <>
      <rect x="2" y="6" width="32" height="26" rx="4" fill={N} />
      <rect x="5" y="9" width="26" height="20" rx="2" fill={B} />
      <path d="M9 14 H20" stroke={W} strokeWidth={2.5} />
      <path d="M9 20 H16" stroke={L} strokeWidth={2.5} />
      <rect x="28" y="18" width="17" height="28" rx="4" fill={N} />
      <rect x="31" y="22" width="11" height="18" rx="1.5" fill={L} />
      <circle cx="36.5" cy="43" r="1.2" fill={W} stroke="none" />
    </>
  ),
  sync: (
    <>
      <path d="M9 22 a15 15 0 0 1 27 -9" fill="none" stroke={K} strokeWidth={9} />
      <path d="M9 22 a15 15 0 0 1 27 -9" fill="none" stroke={B} strokeWidth={5} />
      <path d="M41 6 V19 H28 Z" fill={B} />
      <path d="M39 26 a15 15 0 0 1 -27 9" fill="none" stroke={K} strokeWidth={9} />
      <path d="M39 26 a15 15 0 0 1 -27 9" fill="none" stroke={L} strokeWidth={5} />
      <path d="M7 42 V29 H20 Z" fill={L} />
    </>
  ),
  "phone-camera": (
    <>
      <rect x="6" y="2" width="36" height="44" rx="8" fill={N} />
      <rect x="10" y="6" width="22" height="22" rx="6" fill={D} />
      <circle cx="16.5" cy="12.5" r="4.5" fill={K} />
      <circle cx="16.5" cy="12.5" r="2" fill={B} stroke="none" />
      <circle cx="16.5" cy="22" r="4.5" fill={K} />
      <circle cx="16.5" cy="22" r="2" fill={B} stroke="none" />
      <circle cx="26" cy="12.5" r="2.5" fill={Y} />
      <circle cx="26" cy="22" r="1.5" fill={E} />
    </>
  ),
} satisfies Record<string, ReactNode>;

