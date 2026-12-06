import type React from "react";
import { buildSprite, type BuiltSprite, type Sprite } from "./sprite-build";

/* Renders a path sprite as crisp SVG runs. How sprites are drawn and built: see sprite-build.ts. */

const cache = new Map<Sprite, BuiltSprite>();
const built = (rows: Sprite) => {
  let b = cache.get(rows);
  if (!b) {
    b = buildSprite(rows);
    cache.set(rows, b);
  }
  return b;
};

export const PixelSprite = ({
  rows,
  className,
  style,
  title,
}: {
  rows: Sprite;
  className?: string;
  style?: React.CSSProperties;
  title?: string;
}) => {
  const { runs, w, h } = built(rows);
  return (
    <svg
      className={className}
      style={style}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {runs.map((r) => (
        <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
      ))}
    </svg>
  );
};
