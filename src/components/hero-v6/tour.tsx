import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CompleteScene, QuizScene } from "./tour-scenes";
import "./tour.css";

/* Inside Devspace: the product, one part at a time.
   Introduced like ploy (a big plain claim, one line under it), laid out like aria (one stage with
   the product floating in it, a title and three points along its bottom, a tab bar under it that
   plays on its own and can be paused), with lassie's habit of showing a real piece of the UI rather
   than a whole screen. Parts are either recordings of the real app (public/clips) or rebuilt live
   from its own pieces (tour-scenes), so visitors can answer the question themselves. */

type Part = {
  id: string;
  tab: string;
  title: string;
  points: [string, string][];
  clip?: string; // a recording in public/clips
  scene?: "quiz" | "complete"; // or a live rebuild
  ms?: number; // how long a live part plays before moving on
  bg?: string; // the recording's own background, to fill its window
};

const PARTS: Part[] = [
  {
    id: "path", tab: "Your path", clip: "path", bg: "#fafaf8",
    title: "A path built around your goal.",
    points: [["Tell Devy your goal", "Pick an area and a role. No jargon needed."], ["See the steps", "The skills you’ll build, in the order you need them."], ["Change it any time", "Nothing here locks you in."]],
  },
  {
    id: "learn", tab: "Lessons", scene: "quiz", ms: 8000,
    title: "Learn it. Then check it.",
    points: [["Short lessons", "One idea at a time, in plain words."], ["Quick checks", "Answer as you go, so it sticks."], ["Instant feedback", "Know straight away if you’ve got it."]],
  },
  {
    id: "devy", tab: "Ask Devy", clip: "devy", bg: "#ffffff",
    title: "Help, right beside the lesson.",
    points: [["Ask about any answer", "Devy explains why, not just what."], ["Hints when you’re stuck", "A nudge, not the answer."], ["Never leave the lesson", "Help opens beside your work."]],
  },
  {
    id: "code", tab: "Live code", clip: "code", bg: "#fafaf8",
    title: "Write real code from day one.",
    points: [["Code in the browser", "Nothing to install."], ["Run it, see it work", "Output the moment you hit Run."], ["Tasks check themselves", "Each one ticks off as you finish it."]],
  },
  {
    id: "earn", tab: "Progress", scene: "complete", ms: 10500,
    title: "Progress you can see.",
    points: [["XP for every lesson", "Watch it add up."], ["Daily quests", "Small goals that keep you moving."], ["Streaks", "Show up today, keep it going tomorrow."]],
  },
];

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Tour = () => {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(() => reduced());
  const [held, setHeld] = useState(false); // the visitor took over a live part
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const clock = useRef({ start: 0, spent: 0 }); // for live parts, which have no video clock

  const part = PARTS[active];
  const playing = inView && !paused && !held;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* a new part starts from the top */
  useEffect(() => {
    clock.current = { start: performance.now(), spent: 0 };
  }, [active]);
  const go = (i: number) => {
    setHeld(false);
    setActive(i);
  };

  /* play or pause the recording, or the live part's clock */
  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      if (playing) v.play().catch(() => {});
      else v.pause();
    }
    const c = clock.current;
    if (playing) c.start = performance.now();
    else c.spent += performance.now() - c.start;
  }, [playing, active]);

  /* the active tab fills with the part; a live part moves on when its time is up */
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const v = videoRef.current;
      let p: number;
      if (part.clip) p = v?.duration ? v.currentTime / v.duration : 0;
      else {
        const c = clock.current;
        const ms = c.spent + (playing ? performance.now() - c.start : 0);
        p = Math.min(1, ms / (part.ms ?? 8000));
        if (p >= 1 && playing) { go((active + 1) % PARTS.length); return; }
      }
      barRef.current?.style.setProperty("--t", p.toFixed(4));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [part, playing, active]);

  const next = () => go((active + 1) % PARTS.length);

  let stage: ReactNode;
  if (part.scene === "quiz") stage = <QuizScene key={part.id} playing={playing} onTakeOver={() => setHeld(true)} />;
  else if (part.scene === "complete") stage = <CompleteScene key={part.id} playing={playing} onTakeOver={() => setHeld(true)} />;
  else
    stage = (
      <video key={part.id} ref={videoRef} muted playsInline preload="metadata" poster={`/clips/${part.clip}-poster.jpg`} onEnded={next} aria-label={part.title}>
        <source src={`/clips/${part.clip}.webm`} type="video/webm" />
        <source src={`/clips/${part.clip}.mp4`} type="video/mp4" />
      </video>
    );

  return (
    <section ref={sectionRef} className="v6-tour" id="inside" aria-labelledby="v6-tour-title">
      <h2 id="v6-tour-title">
        <span>Here’s where</span>
        <span>you start.</span>
      </h2>
      <p className="v6-tour-sub">One place to learn it, try it and prove it. Pick a part, or let it play.</p>

      <div className="v6-tour-stage">
        <img className="v6-tour-cloud is-a" src="/hero-v6/sprites/sky-cloud.png" alt="" />
        <img className="v6-tour-cloud is-b" src="/hero-v6/sprites/sky-cloud.png" alt="" />

        <div className="v6-tour-window" style={{ "--clip-bg": part.bg ?? "#fafaf8" } as CSSProperties}>
          <div className="v6-tour-chrome" aria-hidden="true">
            <i /><i /><i />
            <span>devspace.app</span>
          </div>
          <div className="v6-tour-screen">{stage}</div>
        </div>

        <div className="v6-tour-copy" key={part.id}>
          <h3>{part.title}</h3>
          <ul>
            {part.points.map(([b, t]) => (
              <li key={b}><b>{b}</b><span>{t}</span></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="v6-tour-bar" ref={barRef}>
        <div className="v6-tour-tabs" role="tablist" aria-label="Parts of Devspace">
          {PARTS.map((p, i) => (
            <button key={p.id} type="button" role="tab" aria-selected={i === active} className={i === active ? "is-active" : undefined} onClick={() => go(i)}>
              {p.tab}
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
        <button type="button" className="v6-tour-pause" aria-label={paused ? "Play" : "Pause"} onClick={() => { setPaused((v) => !v); setHeld(false); }}>
          {paused ? (
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /></svg>
          ) : (
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5h2v9H3zM7 1.5h2v9H7z" fill="currentColor" /></svg>
          )}
        </button>
      </div>
    </section>
  );
};

export default Tour;
