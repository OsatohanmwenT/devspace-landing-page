/* Path stickers: the same pixel-sticker look as hero-v6/pixel-stickers.tsx (palette-letter grids,
   rendered as one-colour runs with crisp edges, a paper edge all round), with one addition so the
   set stays quick to draw: sprites are drawn as fills, and the ink outline is added for you.

   - Every empty pixel that touches (up/down/left/right) a coloured, non-ink pixel becomes ink.
     That gives the rounded-corner outline the hero sprites draw by hand. Ink pixels you draw
     yourself (eyes, seams, hands of a clock, thin lines) are left as they are.
   - Every empty pixel that touches anything (all eight neighbours) becomes paper: the sticker edge.

   So a sprite only needs its colours; "k" inside it is for details. */

export const PALETTE: Record<string, string> = {
  k: "#10004a", // ink
  b: "#253bdf", // brand blue
  B: "#5c7dff", // light blue
  p: "#d6e4fb", // pale blue
  w: "#ffffff",
  l: "#d9fa3e", // lime
  v: "#b9b3f0", // lavender
  n: "#1f3473", // Devy navy
  o: "#ff7b00", // orange
  r: "#ff3b30", // red
  y: "#ffd23f", // yellow
  s: "#aab3d6", // grey-blue
  // accents added for the path set
  g: "#21b26b", // green
  m: "#ff6fae", // pink
  t: "#19c2c9", // teal
  c: "#9a5b34", // brown
  e: "#e4e6f2", // light grey
  d: "#5a5f86", // slate
  // tool-logo brand colours
  h: "#e44d26", // HTML orange
  j: "#f7df1e", // JavaScript yellow
  x: "#107c41", // Excel green
  u: "#7f52ff", // Kotlin purple
  a: "#3ddc84", // Android green
  q: "#e10098", // GraphQL pink
  z: "#61dafb", // React cyan
  f: "#2496ed", // Docker blue
  i: "#f05032", // Git orange
};
export const EDGE = "#f7f6f3"; // the sticker's paper edge
const INK = "k";

export type Sprite = readonly string[];

type Run = { x: number; y: number; w: number; fill: string };
export type BuiltSprite = { runs: Run[]; w: number; h: number };

/** Sprite rows → one-colour horizontal runs, with the ink outline and paper edge added (2px padding). */
export const buildSprite = (rows: Sprite): BuiltSprite => {
  const w0 = Math.max(...rows.map((r) => r.length));
  const h0 = rows.length;
  const W = w0 + 4;
  const H = h0 + 4;
  // grid of palette letters, "." for empty, padded by 2 on every side
  const grid: string[][] = Array.from({ length: H }, (_, y) =>
    Array.from({ length: W }, (_, x) => rows[y - 2]?.[x - 2] ?? "."),
  );
  const at = (x: number, y: number) => (y < 0 || y >= H || x < 0 || x >= W ? "." : grid[y][x]);

  // 1. ink outline around coloured pixels
  const inked = grid.map((row, y) =>
    row.map((c, x) => {
      if (c !== ".") return c;
      const n = [at(x, y - 1), at(x, y + 1), at(x - 1, y), at(x + 1, y)];
      return n.some((v) => v !== "." && v !== INK) ? INK : ".";
    }),
  );
  // 2. paper edge around everything
  const atI = (x: number, y: number) => (y < 0 || y >= H || x < 0 || x >= W ? "." : inked[y][x]);
  const runs: Run[] = [];
  for (let y = 0; y < H; y++) {
    const cells: (string | null)[] = [];
    for (let x = 0; x < W; x++) {
      const c = inked[y][x];
      if (c !== ".") {
        cells.push(PALETTE[c] ?? PALETTE.k);
        continue;
      }
      let edge = false;
      for (let dy = -1; dy <= 1 && !edge; dy++) for (let dx = -1; dx <= 1; dx++) if (atI(x + dx, y + dy) !== ".") edge = true;
      cells.push(edge ? EDGE : null);
    }
    let start = 0;
    for (let x = 1; x <= cells.length; x++) {
      if (x === cells.length || cells[x] !== cells[start]) {
        const fill = cells[start];
        if (fill) runs.push({ x: start, y, w: x - start, fill });
        start = x;
      }
    }
  }
  return { runs, w: W, h: H };
};
