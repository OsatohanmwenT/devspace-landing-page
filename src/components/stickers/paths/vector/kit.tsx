import { useId, type ReactNode } from "react";
import type React from "react";
import { K, PAPER } from "./colors";

/* Vector path stickers: the same subjects as the pixel set, drawn smooth. Each icon is drawn on a
   48×48 grid with a 2px ink stroke (set once here, so shapes only give their fill). The sticker
   look comes from an SVG filter, not from the drawing: the silhouette is grown into a paper
   die-cut edge, and that edge casts a hard ink shadow down and to the right, like the page's cards. */

/** A thick coloured line with an ink edge (cables, pipes, branches). */
export const Tube = ({ d, color, width = 6 }: { d: string; color: string; width?: number }) => (
  <>
    <path d={d} fill="none" stroke={K} strokeWidth={width + 4} />
    <path d={d} fill="none" stroke={color} strokeWidth={width} />
  </>
);

/** A thin ink line with no fill (details: hands, seams, links, text lines). */
export const Line = ({ d, width = 2 }: { d: string; width?: number }) => <path d={d} fill="none" strokeWidth={width} />;

export const VectorSticker = ({
  icon,
  className,
  style,
  title,
}: {
  icon: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  title?: string;
}) => {
  const id = `vs${useId().replace(/:/g, "")}`;
  return (
    <svg
      className={className}
      style={style}
      viewBox="-6 -6 60 60"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          {/* paper edge: the silhouette, grown */}
          <feMorphology in="SourceAlpha" operator="dilate" radius="2.6" result="grown" />
          <feFlood floodColor={PAPER} />
          <feComposite in2="grown" operator="in" result="paper" />
          {/* thin ink rim round the paper, then the hard shadow */}
          <feMorphology in="grown" operator="dilate" radius="0.7" result="rimShape" />
          <feFlood floodColor={K} floodOpacity="0.9" />
          <feComposite in2="rimShape" operator="in" result="rim" />
          <feOffset in="rimShape" dx="2.2" dy="2.6" result="shadowShape" />
          <feFlood floodColor={K} />
          <feComposite in2="shadowShape" operator="in" result="shadow" />
          <feMerge>
            <feMergeNode in="shadow" />
            <feMergeNode in="rim" />
            <feMergeNode in="paper" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#${id})`} stroke={K} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
        {icon}
      </g>
    </svg>
  );
};
