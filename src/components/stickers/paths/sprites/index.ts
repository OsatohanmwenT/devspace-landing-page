import { AI } from "./ai";
import { CODE } from "./code";
import { DATA } from "./data";
import { DESIGN } from "./design";
import { LOGOS } from "./logos";
import { MEDIA } from "./media";
import { MOBILE } from "./mobile";
import { PRODUCT } from "./product";
import { SYSTEMS } from "./systems";

/** Every path sticker, by name. Families are only for drawing; the manifest groups them by path. */
export const SPRITES = { ...CODE, ...DATA, ...SYSTEMS, ...AI, ...MOBILE, ...DESIGN, ...PRODUCT, ...MEDIA, ...LOGOS };

export type PathStickerName = keyof typeof SPRITES;

export const SPRITE_FAMILIES = { CODE, DATA, SYSTEMS, AI, MOBILE, DESIGN, PRODUCT, MEDIA, LOGOS } as const;
