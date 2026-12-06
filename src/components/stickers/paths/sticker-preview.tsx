import { useState } from "react";
import "./sticker-preview.css";
import { PATH_STICKERS } from "./manifest";
import { PathSticker } from "./path-sticker";
import { PathStickerVector } from "./path-sticker-vector";
import { SPRITES, type PathStickerName } from "./sprites";

/* Review sheet for the path stickers: /?stickers=paths (add &style=vector for the smooth set, &view=all for every sticker). Every path with its set, then every
   sprite once (with the paths that use it), so gaps and orphans are easy to spot. */

const ALL = Object.keys(SPRITES) as PathStickerName[];
const usedBy = (name: PathStickerName) => PATH_STICKERS.filter((p) => (p.stickers as readonly string[]).includes(name));
// a fixed, gentle tilt per position, like stickers slapped on
const TILT = [-6, 4, -2, 7, -4, 3, -7, 5];

const StickerPreview = () => {
  const [look, setLook] = useState<"pixel" | "vector">(
    new URLSearchParams(window.location.search).get("style") === "vector" ? "vector" : "pixel",
  );
  const Sticker = look === "vector" ? PathStickerVector : PathSticker;
  const [size, setSize] = useState(72);
  const [view, setView] = useState<"paths" | "all">(
    new URLSearchParams(window.location.search).get("view") === "all" ? "all" : "paths",
  );
  const categories = [...new Set(PATH_STICKERS.map((p) => p.category))];

  return (
    <main className="sp" style={{ ["--sp-size" as string]: `${size}px` }}>
      <header className="sp-head">
        <h1>Path stickers</h1>
        <p>
          {PATH_STICKERS.length} paths · {ALL.length} stickers. Ids match the app's paths
          (devspace_frontend_v2 <code>explore-paths.json</code>).
        </p>
        <div className="sp-controls">
          <button type="button" aria-pressed={view === "paths"} onClick={() => setView("paths")}>
            By path
          </button>
          <button type="button" aria-pressed={view === "all"} onClick={() => setView("all")}>
            All stickers
          </button>
          <span className="sp-sep" />
          <button type="button" aria-pressed={look === "pixel"} onClick={() => setLook("pixel")}>
            Pixel
          </button>
          <button type="button" aria-pressed={look === "vector"} onClick={() => setLook("vector")}>
            Vector
          </button>
          <label>
            Size
            <input type="range" min={32} max={160} step={8} value={size} onChange={(e) => setSize(Number(e.target.value))} />
            {size}px
          </label>
        </div>
      </header>

      {view === "paths" &&
        categories.map((cat) => (
          <section key={cat} className="sp-cat">
            <h2>{cat}</h2>
            <div className="sp-paths">
              {PATH_STICKERS.filter((p) => p.category === cat).map((p) => (
                <article key={p.id} className="sp-path">
                  <h3>
                    {p.title} <span>{p.type === "skill" ? "Skill" : "Career"}</span>
                  </h3>
                  <code>{p.id}</code>
                  <ul>
                    {p.stickers.map((s, i) => (
                      <li key={s} title={s}>
                        <Sticker name={s} className="sp-sticker" style={{ rotate: `${TILT[i % TILT.length]}deg` }} />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        ))}

      {view === "all" && (
        <ul className="sp-all">
          {ALL.map((s) => {
            const paths = usedBy(s);
            return (
              <li key={s} className={paths.length ? undefined : "is-unused"}>
                <Sticker name={s} className="sp-sticker" />
                <span>{s}</span>
                <small>{paths.length ? `${paths.length} path${paths.length > 1 ? "s" : ""}` : "unused"}</small>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
};

export default StickerPreview;
