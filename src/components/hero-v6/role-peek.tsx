import type { ReactNode } from "react";
import "./role-peek.css";

/* The card a role sticker opens into on hover: what you would build on that path.
   Each scene is laid out on one 120 x 60 grid. The illustrations are the design's own pixel
   sprites (public/hero-v6/sprites/*.png, one element per file, from the hover-sprites pack);
   the simple shapes around them (cards, pills, bars, tiles) and all text are drawn here, as the
   pack's notes ask. Pieces that move are grouped, and each scene has its own motion
   (classes starting "pk-", animated in role-peek.css) that replays whenever a card opens. */

const C: Record<string, string> = {
  k: "#1b0a3c", // ink
  b: "#1f3fe8", // blue
  B: "#b4c2ff", // light blue tile
  w: "#fbf1dc", // cream
  W: "#ffffff",
  l: "#d4f716", // lime
  v: "#a99bf6", // lavender bar
  V: "#c4b5fd", // light lavender
  s: "#7b8ff0", // video sky
  S: "#6db7ff", // clip sky
  g: "#c6f20f", // clip lime
  u: "#c4b2fb", // clip lavender
  q: "#cdd9ff", // pale blue
  Y: "#ffeaa0", // pale yellow
  t: "#f6e6c8", // tan
  P: "#a256af", // security left
  Q: "#223ce2", // security right
};
const INK = C.k;

/* ── the sprite pack: full image size, with the same transparent margin on every file ── */
const SIZE: Record<string, [number, number]> = {
  "arrow-right": [259, 214],
  "badge-lime-blank": [330, 172],
  "basketball-hoop": [303, 326],
  basketball: [220, 226],
  "cap-cream": [288, 197],
  "detection-corner-top-left": [223, 228],
  document: [270, 316],
  "emphasis-rays": [249, 205],
  "grass-strip": [315, 121],
  "hoodie-yellow": [277, 275],
  "laptop-shell": [380, 273],
  "mountain-strip": [338, 145],
  "mouse-cursor": [172, 242],
  padlock: [228, 255],
  "pencil-lime": [253, 251],
  "phone-shell": [213, 340],
  "refresh-arrows": [258, 263],
  "saved-check": [269, 269],
  scissors: [205, 249],
  "shopping-cart": [285, 235],
  "sky-cloud": [249, 134],
  "sneaker-blue": [277, 203],
  spreadsheet: [278, 316],
  "star-lavender": [247, 236],
  "store-awning": [407, 130],
  "throw-trails": [293, 253],
  "upload-cloud": [293, 218],
  "web-globe": [270, 274],
};
const PAD = 15;

/* Place a sprite by its drawn content: (x, y) is the content's top-left, w its width.
   flip mirrors it horizontally ("x"), vertically ("y") or both ("xy") in place. */
const Sp = ({ n, x, y, w, flip, className }: { n: string; x: number; y: number; w: number; flip?: "x" | "y" | "xy"; className?: string }) => {
  const [W, H] = SIZE[n];
  const s = w / (W - PAD * 2);
  const h = (H - PAD * 2) * s;
  const sx = flip?.includes("x") ? -1 : 1;
  const sy = flip?.includes("y") ? -1 : 1;
  const t = flip ? `translate(${x + (sx < 0 ? w : 0)} ${y + (sy < 0 ? h : 0)}) scale(${sx} ${sy}) translate(${-x} ${-y})` : undefined;
  return (
    <g className={className}>
      <image href={`/hero-v6/sprites/${n}.png`} x={x - PAD * s} y={y - PAD * s} width={W * s} height={H * s} transform={t} style={{ imageRendering: "pixelated" }} />
    </g>
  );
};
/* content height of a sprite drawn w wide */
const hOf = (n: string, w: number) => {
  const [W, H] = SIZE[n];
  return ((H - PAD * 2) * w) / (W - PAD * 2);
};

type Rect = [number, number, number, number, string];

/* Simple pixel shapes for the parts around the sprites: boxes with stepped corners and a
   one-pixel ink outline, plain rects. Rendered as one <g>. */
class Px {
  rs: Rect[] = [];
  rect(x: number, y: number, w: number, h: number, f: string) {
    if (w > 0 && h > 0) this.rs.push([x, y, w, h, C[f] ?? f]);
    return this;
  }
  shape(x: number, y: number, w: number, h: number, r: number, f: string) {
    if (r >= 2) return this.rect(x + 2, y, w - 4, h, f).rect(x + 1, y + 1, w - 2, h - 2, f).rect(x, y + 2, w, h - 4, f);
    if (r === 1) return this.rect(x + 1, y, w - 2, h, f).rect(x, y + 1, w, h - 2, f);
    return this.rect(x, y, w, h, f);
  }
  box(x: number, y: number, w: number, h: number, f: string, r = 1) {
    this.shape(x, y, w, h, r, "k");
    return this.shape(x + 1, y + 1, w - 2, h - 2, Math.max(0, r - 1), f);
  }
  g(className?: string) {
    return (
      <g className={className} shapeRendering="crispEdges">
        {this.rs.map(([x, y, w, h, f], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} fill={f} />
        ))}
      </g>
    );
  }
}
const px = () => new Px();

const T = ({ x, y, size = 7, children }: { x: number; y: number; size?: number; children: ReactNode }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fill={INK}>{children}</text>
);

/* ── the eight scenes ── */
const Frontend = () => {
  // laptop: content 72 wide; its screen is 17%-83% across and 20%-75% down the drawing
  const lx = 3, ly = 5, lw = 72, lh = hOf("laptop-shell", lw);
  const sx0 = lx + lw * 0.172, sx1 = lx + lw * 0.828, sy0 = ly + lh * 0.2;
  const tileW = (sx1 - sx0 - 4) / 3;
  const tiles = ["q", "Y", "t"].map((f, i) => px().box(Math.round(sx0 + 1 + i * (tileW + 1)), Math.round(sy0 + 15), Math.round(tileW), 12, f, 1));
  // phone: content 32 wide; its screen is 7%-93% across and 8%-92% down
  const pw = 31, ph = hOf("phone-shell", pw), px0 = 84, py0 = 3;
  const pin = px0 + pw * 0.071, pin1 = px0 + pw * 0.929;
  return (
    <>
      <Sp n="laptop-shell" x={lx} y={ly} w={lw} />
      <Sp n="store-awning" x={sx0 + 1} y={sy0 + 1} w={sx1 - sx0 - 2} />
      <g className="pk-pop pk-d1">{tiles[0].g()}<Sp n="sneaker-blue" x={sx0 + 2.5} y={sy0 + 18.5} w={tileW - 3} /></g>
      <g className="pk-pop pk-d2">{tiles[1].g()}<Sp n="hoodie-yellow" x={sx0 + 1 + tileW + 3} y={sy0 + 16.5} w={tileW - 5} /></g>
      <g className="pk-pop pk-d3">{tiles[2].g()}<Sp n="cap-cream" x={sx0 + 2 * (tileW + 1) + 2.5} y={sy0 + 19} w={tileW - 3} /></g>
      <g className="pk-rise">
        <Sp n="phone-shell" x={px0} y={py0} w={pw} />
        <Sp n="store-awning" x={pin + 1} y={py0 + ph * 0.1} w={pin1 - pin - 2} />
        {px().box(Math.round(pin + 2), Math.round(py0 + ph * 0.1 + 10), Math.round(pin1 - pin - 4), 15, "q", 1).box(Math.round(pin + 2), Math.round(py0 + ph * 0.1 + 27), Math.round(pin1 - pin - 4), 15, "Y", 1).g()}
        <Sp n="sneaker-blue" x={pin + 4.5} y={py0 + ph * 0.1 + 13} w={pin1 - pin - 9} />
        <Sp n="hoodie-yellow" x={pin + 7.5} y={py0 + ph * 0.1 + 28.5} w={pin1 - pin - 15} />
      </g>
    </>
  );
};

const Data = () => {
  const bar1 = px().box(66, 12, 42, 9, "b", 1).rect(98, 13, 9, 7, "l");
  return (
    <>
      <Sp n="spreadsheet" x={7} y={7} w={36} />
      <Sp n="sneaker-blue" x={47} y={10} w={15} />
      <Sp n="hoodie-yellow" x={48.5} y={24} w={12} />
      <Sp n="cap-cream" x={47} y={40} w={15} />
      {bar1.g("pk-grow pk-d1")}
      {px().box(66, 27, 26, 9, "v", 1).g("pk-grow pk-d2")}
      {px().box(66, 42, 16, 9, "v", 1).g("pk-grow pk-d3")}
      <Sp n="emphasis-rays" x={104} y={1} w={13} className="pk-pop pk-d4" />
    </>
  );
};

const Pm = () => {
  const cols = px();
  cols.box(28, 4, 40, 53, "w", 2).box(31, 7, 34, 10, "q", 2);
  cols.box(72, 4, 40, 53, "w", 2).box(75, 7, 34, 10, "q", 2);
  cols.box(76, 23, 32, 22, "V", 2);
  const card = px().box(33, 38, 30, 7, "w", 1).box(31, 21, 32, 21, "l", 2);
  return (
    <>
      {cols.g()}
      <Sp n="star-lavender" x={84} y={26} w={16} />
      <T x={48} y={14.4} size={6}>Build first</T>
      <T x={92} y={14.4} size={6}>Later</T>
      <g className="pk-move">
        {card.g()}
        <Sp n="shopping-cart" x={37} y={24} w={20} />
        <Sp n="mouse-cursor" x={56} y={35} w={8} />
      </g>
      <Sp n="emphasis-rays" x={13} y={14} w={13} flip="x" className="pk-pop pk-d4" />
    </>
  );
};

const Security = () => {
  const base = px().rect(0, 0, 60, 60, "P").rect(60, 0, 60, 60, "Q");
  const pills = px().box(8, 43, 42, 13, "w", 2).box(68, 43, 42, 13, "w", 2);
  return (
    <>
      {base.g()}
      <Sp n="document" x={12} y={3} w={33} />
      <Sp n="document" x={72} y={3} w={33} />
      <Sp n="padlock" x={23} y={17} w={13} className="pk-lock" />
      <Sp n="pencil-lime" x={81} y={16} w={16} className="pk-pencil" />
      {pills.g()}
      <T x={29} y={52.5}>View only</T>
      <T x={89} y={52.5}>Can edit</T>
    </>
  );
};

const Backend = () => {
  const boxes = px().box(8, 9, 42, 44, "w", 2).box(70, 9, 42, 44, "w", 2);
  return (
    <>
      {boxes.g()}
      <Sp n="shopping-cart" x={13} y={26} w={30} />
      <Sp n="sneaker-blue" x={21} y={15} w={17} />
      <T x={29.5} y={40} size={8}>1</T>
      <Sp n="shopping-cart" x={75} y={26} w={30} />
      <Sp n="sneaker-blue" x={83} y={15} w={17} className="pk-drop" />
      <T x={91.5} y={40} size={8}>1</T>
      <Sp n="refresh-arrows" x={52} y={22} w={16} className="pk-spin" />
      <Sp n="saved-check" x={101} y={3} w={14} className="pk-pop pk-d4" />
    </>
  );
};

const Ai = () => (
  <>
    {/* the photo: the design's pixel dog (wide transparent margin, so it is placed by hand) */}
    <image href="/hero-v6/sprites/dog.png" x="28" y="4" width="64" height="53" style={{ imageRendering: "pixelated" }} />
    <g className="pk-snap">
      <Sp n="detection-corner-top-left" x={28} y={4} w={12} />
      <Sp n="detection-corner-top-left" x={80} y={4} w={12} flip="x" />
      <Sp n="detection-corner-top-left" x={28} y={45} w={12} flip="y" />
      <Sp n="detection-corner-top-left" x={80} y={45} w={12} flip="xy" />
    </g>
    <g className="pk-pop pk-d3">
      <Sp n="badge-lime-blank" x={70} y={1} w={26} />
      <T x={83} y={11} size={8}>Dog</T>
    </g>
  </>
);

/* a window onto part of the grid: children use scene coordinates, anything outside is cut off */
const Clip = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: ReactNode }) => (
  <svg x={x} y={y} width={w} height={h} viewBox={`${x} ${y} ${w} ${h}`} overflow="hidden">{children}</svg>
);

const Video = () => {
  const scene = px().box(3, 2, 114, 37, "s", 2);
  const timeline = px().box(3, 41, 114, 15, "k", 1).rect(5, 43, 35, 11, "u").rect(42, 43, 36, 11, "S").rect(80, 43, 35, 11, "g");
  return (
    <>
      {scene.g()}
      <Sp n="sky-cloud" x={10} y={7} w={12} />
      <Sp n="sky-cloud" x={48} y={30} w={10} />
      <Sp n="throw-trails" x={17} y={12} w={20} />
      <Sp n="basketball-hoop" x={78} y={5} w={31} />
      <Sp n="basketball" x={38} y={6} w={15} className="pk-ball" />
      {timeline.g()}
      <Clip x={5} y={43} w={35} h={11}><Sp n="mountain-strip" x={6} y={46} w={33} /></Clip>
      <Clip x={42} y={43} w={36} h={11}><Sp n="sky-cloud" x={52} y={45} w={10} /></Clip>
      <Clip x={80} y={43} w={35} h={11}><Sp n="grass-strip" x={81} y={47} w={33} /></Clip>
      <g className="pk-playhead">
        {px().box(77, 37, 4, 17, "l", 0).g()}
        <Sp n="scissors" x={75} y={51} w={8} />
      </g>
    </>
  );
};

const Devops = () => {
  const left = px().box(4, 8, 42, 44, "w", 2).box(8, 38, 34, 11, "w", 2);
  const store = px().box(64, 6, 52, 42, "w", 2).rect(77, 9, 36, 4, "k").box(68, 32, 21, 14, "B", 0).box(92, 32, 21, 14, "B", 0);
  return (
    <>
      {left.g()}
      <T x={25} y={46}>Publish</T>
      <Sp n="upload-cloud" x={12} y={13} w={26} className="pk-bob" />
      <Sp n="arrow-right" x={49} y={24} w={10} />
      {store.g()}
      <Sp n="store-awning" x={67} y={15} w={46} />
      <Sp n="hoodie-yellow" x={73} y={33.5} w={11} />
      <Sp n="sneaker-blue" x={95} y={35} w={15} />
      <Sp n="web-globe" x={62} y={2} w={13} />
      <g className="pk-pop pk-d3">
        <Sp n="emphasis-rays" x={66} y={43} w={10} flip="x" />
        <Sp n="emphasis-rays" x={108} y={43} w={10} />
        <Sp n="badge-lime-blank" x={77} y={44} w={30} />
        <T x={92} y={54} size={8}>Live</T>
      </g>
    </>
  );
};

const SCENES: Record<string, { tone: string; task: string; scene: ReactNode }> = {
  frontend: { tone: "#cdc6ff", task: "Build a responsive store", scene: <Frontend /> },
  data: { tone: "#d7f5e3", task: "Find the best-selling product", scene: <Data /> },
  pm: { tone: "#cdc6ff", task: "Prioritize what to build", scene: <Pm /> },
  security: { tone: C.P, task: "Control who can edit a file", scene: <Security /> },
  backend: { tone: "#fbe0c4", task: "Save a shopping cart", scene: <Backend /> },
  ai: { tone: "#a7f7ed", task: "Recognize objects in photos", scene: <Ai /> },
  video: { tone: "#dcd9f9", task: "Trim and assemble a video", scene: <Video /> },
  devops: { tone: "#ffc27a", task: "Publish a website", scene: <Devops /> },
};

export const RolePeek = ({ id, role }: { id: string; role: string }) => {
  const s = SCENES[id];
  if (!s) return null;
  return (
    <div className="v6-peek">
      <div className="v6-peek-head">
        <b>{role}</b>
        <span aria-hidden="true">×</span>
      </div>
      <div className="v6-peek-art" style={{ background: s.tone }}>
        <svg viewBox="0 0 120 60">{s.scene}</svg>
      </div>
      <div className="v6-peek-foot">
        <i className="v6-peek-play" />
        <span>{s.task}</span>
        <span className="v6-peek-bar"><b /></span>
      </div>
    </div>
  );
};
