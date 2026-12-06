import type React from "react";
import type { PathStickerName } from "./sprites";
import { VECTOR_ICONS } from "./vector/icons";
import { VectorSticker } from "./vector/kit";

/** One smooth (non-pixel) path sticker by name, e.g. <PathStickerVector name="database" />. */
export const PathStickerVector = ({
  name,
  className,
  style,
  title,
}: {
  name: PathStickerName;
  className?: string;
  style?: React.CSSProperties;
  title?: string;
}) => <VectorSticker icon={VECTOR_ICONS[name]} className={className} style={style} title={title} />;
