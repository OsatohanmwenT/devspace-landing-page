import type { ReactNode } from "react";
import type { PathStickerName } from "../sprites";
import { AI_ICONS } from "./icons-ai";
import { CODE_ICONS } from "./icons-code";
import { DATA_ICONS } from "./icons-data";
import { DESIGN_ICONS } from "./icons-design";
import { LOGO_ICONS } from "./icons-logos";
import { MEDIA_ICONS } from "./icons-media";
import { MOBILE_ICONS } from "./icons-mobile";
import { PRODUCT_ICONS } from "./icons-product";
import { SYSTEMS_ICONS } from "./icons-systems";

/** Every vector sticker, by the same names as the pixel set: the type fails if one is missing. */
export const VECTOR_ICONS: Record<PathStickerName, ReactNode> = {
  ...CODE_ICONS,
  ...DATA_ICONS,
  ...SYSTEMS_ICONS,
  ...AI_ICONS,
  ...MOBILE_ICONS,
  ...DESIGN_ICONS,
  ...PRODUCT_ICONS,
  ...MEDIA_ICONS,
  ...LOGO_ICONS,
};
