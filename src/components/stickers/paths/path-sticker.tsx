import type React from "react";
import { PixelSprite } from "./pixel-sprite";
import { SPRITES, type PathStickerName } from "./sprites";

/** One path sticker by name, e.g. <PathSticker name="database" />. Decorative unless given a title. */
export const PathSticker = ({
  name,
  className,
  style,
  title,
}: {
  name: PathStickerName;
  className?: string;
  style?: React.CSSProperties;
  title?: string;
}) => <PixelSprite rows={SPRITES[name]} className={className} style={style} title={title} />;
