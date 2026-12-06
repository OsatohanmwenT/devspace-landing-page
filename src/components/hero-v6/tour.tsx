import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { PixelSticker, type SpriteName } from "./pixel-stickers";
import "./tour.css";

/* The product, after Calendly's feature sections and Ploy's way of opening.
   Drawn in the page's own language: flat brand colour, ink outlines with a hard ink drop, lime,
   pixel stickers. A short claim first (Ploy), then three sections, one per area of the product (Calendly): a product
   label, a plain headline, and an accordion of concrete features where the open one says exactly
   what you get. Beside it, a flat brand-colour panel holds a large piece of the real app, rebuilt from
   its own elements and data, that changes with the open feature and runs off the panel's bottom
   edge. A small cursor shows the moment being used. Features turn over by themselves while on
   screen; picking one resets the turn. Sections alternate sides. */

type Feature = { icon: SpriteName; title: string; body: string; ui: ReactNode };
type Area = { id: string; label: string; icon: SpriteName; badge?: string; title: string; grad: string; stickers: [SpriteName, SpriteName]; features: Feature[] };

/* ── a cursor that travels to a spot in the card and clicks ── */
const Cursor = ({ x, y, delay = 0.5 }: { x: string; y: string; delay?: number }) => (
  <svg className="pc-cursor" style={{ "--x": x, "--y": y, "--d": `${delay}s` } as CSSProperties} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 2.5l15 9.2-6.6 1.5 3.7 6.9-2.6 1.4-3.7-6.9L5 19.3z" fill="#111" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

/* ── Paths ── */
const ROLES = ["Frontend Developer", "Full-Stack Developer", "UI Engineer"];
const RoleUI = () => (
  <div className="pc-card">
    <div className="pc-head"><img src="/app/neutral.svg" alt="" /><b>Which of these sounds most like you?</b></div>
    <div className="pc-list">
      {ROLES.map((r, i) => <span key={r} className={`pc-opt${i === 0 ? " is-pick" : ""}`}>{r}</span>)}
    </div>
    <div className="pc-result">
      <span className="pc-eyebrow">Your learning path</span>
      <b>Frontend Developer it is.</b>
      <ol>{["HTML & CSS basics", "JavaScript fundamentals", "DOM and interactivity", "Your first real project"].map((s, i) => <li key={s} style={{ "--i": i } as CSSProperties}><span>{i + 1}</span>{s}</li>)}</ol>
    </div>
    <Cursor x="40%" y="17%" />
  </div>
);

const LEVELS = ["Complete beginner", "I’ve watched tutorials", "I’ve built small projects", "I’ve worked with clients or teams"];
const LevelUI = () => (
  <div className="pc-card">
    <div className="pc-head"><img src="/app/neutral.svg" alt="" /><b>Where are you starting from?</b></div>
    <p className="pc-muted">Be honest. It only affects where we begin, not what you can reach.</p>
    <div className="pc-list">
      {LEVELS.map((r, i) => <span key={r} className={`pc-opt${i === 2 ? " is-pick" : ""}`}>{r}</span>)}
    </div>
    <div className="pc-toast"><img src="/app/celebrating.svg" alt="" /><span><b>We’ll start at your level.</b>Skipping the basics you already know.</span></div>
    <Cursor x="46%" y="43%" />
  </div>
);

const PATHS: [string, string, string][] = [
  ["Frontend Developer", "Create polished, accessible web interfaces.", "#d9fa3e"],
  ["Data Analyst", "Answer practical questions with data.", "#b9b3f0"],
  ["Product Manager", "Guide decisions from customer problems.", "#a7f7ed"],
  ["UI/UX Designer", "Design clear, inclusive experiences.", "#ffc27a"],
  ["DevOps Engineer", "Build, deploy and run software well.", "#cdd9ff"],
  ["Video Editor", "Shape footage, sound and pacing.", "#fbe0c4"],
];
const ExploreUI = () => (
  <div className="pc-card">
    <div className="pc-row"><b className="pc-h">Explore paths</b><span className="pc-pill">35 paths</span></div>
    <div className="pc-tabs"><span className="is-on">All</span><span>Career paths</span><span>Skill paths</span></div>
    <div className="pc-grid">
      {PATHS.map(([t, d, c], i) => (
        <span key={t} className="pc-path" style={{ "--c": c, "--i": i } as CSSProperties}><em>Career path</em><b>{t}</b><small>{d}</small></span>
      ))}
    </div>
    <span className="pc-ghost">+ Create custom path</span>
  </div>
);

/* ── Lessons ── */
const ArticleUI = () => (
  <div className="pc-card">
    <span className="pc-eyebrow">Writing programs</span>
    <b className="pc-h">Variables and expressions</b>
    <p className="pc-muted">A variable gives a value a useful name. Store it once as <code>hours_per_week</code>, then reuse it.</p>
    <div className="pc-flow">
      {["Weekly hours", "Named variable", "Yearly calculation", "Printed result"].map((n, i) => (
        <span key={n} style={{ "--i": i } as CSSProperties}>{n}</span>
      ))}
    </div>
    <div className="pc-devy-line"><img src="/app/neutral.svg" alt="" /><span>Keep an eye on the part you could actually use.</span></div>
  </div>
);

const QuizUI = () => (
  <div className="pc-card">
    <b className="pc-h">What do computers use variables for?</b>
    <div className="pc-list">
      <span className="pc-opt">To display information on the screen</span>
      <span className="pc-opt is-right">To store information for later use<i>✓</i></span>
      <span className="pc-opt">To make the program run faster</span>
    </div>
    <div className="pc-correct"><b>Correct</b>A variable names a value once so you can reuse it later.</div>
    <div className="pc-why"><img src="/app/neutral.svg" alt="" /><span><b>Want the why?</b>Devy can unpack why this answer works.</span><em>Ask Devy</em></div>
    <Cursor x="52%" y="22%" />
  </div>
);

const DevyUI = () => (
  <div className="pc-card pc-chat">
    <div className="pc-head"><img src="/app/neutral.svg" alt="" /><span><b>Devy</b><small>Helping with Writing programs</small></span></div>
    <span className="pc-msg is-you">Why do we need a variable here?</span>
    <span className="pc-msg is-devy">So you only write the number once. Change <code>hours_per_week</code> and every calculation that uses it updates with it.</span>
    <div className="pc-chips"><span>Explain the concept</span><span>Show me the example</span></div>
    <div className="pc-input">Ask Devy<i>→</i></div>
  </div>
);

const HintUI = () => (
  <div className="pc-card">
    <div className="pc-row"><b className="pc-h">Try the calculation</b><span className="pc-pill is-amber">Hint 1 of 3</span></div>
    <div className="pc-code-mini"><code>hours_per_week = 40</code><code>weeks_per_year = 52</code><code className="pc-cm"># Calculate and print the yearly total</code></div>
    <div className="pc-hint"><img src="/app/neutral.svg" alt="" /><span><b>A nudge, not the answer</b>Multiplication in Python uses <code>*</code>. A new variable is just a name, <code>=</code>, and the calculation on the right.</span></div>
    <span className="pc-ghost">Show another hint</span>
    <Cursor x="22%" y="65%" delay={1.6} />
  </div>
);

/* ── Practice ── */
const EditorUI = () => (
  <div className="pc-card pc-editor">
    <div className="pc-file"><span>yearly_hours.py</span><em>Python</em></div>
    <pre>
      <code><span className="ln">1</span>hours_per_week = <span className="c-v">40</span></code>
      <code><span className="ln">2</span>weeks_per_year = <span className="c-v">52</span></code>
      <code><span className="ln">3</span></code>
      <code><span className="ln">4</span><span className="c-c"># Calculate and print the yearly total</span></code>
      <code><span className="ln">5</span><span className="pc-type">yearly_total = hours_per_week * weeks_per_year</span></code>
      <code><span className="ln">6</span><span className="pc-type is-2"><span className="c-f">print</span>(yearly_total)</span></code>
    </pre>
    <div className="pc-run"><span className="pc-run-btn">▶ Run</span><kbd>Ctrl Enter</kbd></div>
    <div className="pc-output"><span>Output</span><code>2080</code></div>
    <Cursor x="12%" y="45%" delay={2.6} />
  </div>
);

const TasksUI = () => (
  <div className="pc-card">
    <span className="pc-eyebrow">Your tasks</span>
    <b className="pc-h">Build the yearly-hours program</b>
    <div className="pc-tasks">
      <span style={{ "--i": 0 } as CSSProperties}><i>✓</i><b>Calculate the yearly total.</b> Multiply the two variables and save the result.</span>
      <span style={{ "--i": 1 } as CSSProperties}><i>✓</i><b>Print the result.</b> Use print() with the variable you created.</span>
    </div>
    <div className="pc-passed"><span className="pc-pill is-green">All tasks passed</span><span className="pc-cta">Continue lesson →</span></div>
    <div className="pc-devy-line is-win"><img src="/app/celebrating.svg" alt="" /><span>That’s it. It runs and every task checks out. Nice work.</span></div>
  </div>
);

const RewardsUI = () => (
  <div className="pc-card pc-center">
    <img className="pc-devy-big" src="/app/celebrating.svg" alt="" />
    <span className="pc-eyebrow">Lesson complete</span>
    <b className="pc-h">You built something real with Python.</b>
    <div className="pc-results">
      {[["245 180 0", "Total XP", "+25"], ["34 197 94", "Perfect", "100%"], ["59 130 246", "Speedy", "0:43"]].map(([t, l, v], i) => (
        <span key={l} style={{ "--tone": t, "--i": i } as CSSProperties}><em>{l}</em><b>{v}</b></span>
      ))}
    </div>
    <div className="pc-quests">
      {([["/app/lightning-bolt.webp", "Earn 50 XP", "50/50", 1], ["/app/daily-tasks-notebook.webp", "Finish a lesson", "1/1", 1], ["/app/devy-dumbbell.webp", "Warm up or practice", "0/1", 0]] as const).map(([ic, t, v, w], i) => (
        <span key={t} style={{ "--w": w, "--i": i } as CSSProperties}><img src={ic} alt="" /><span><b>{t}</b><i><s /></i></span><em>{v}</em></span>
      ))}
    </div>
  </div>
);

const AREAS: Area[] = [
  {
    id: "paths", label: "Paths", icon: "compass", title: "A path built around where you’re going", grad: "paths", stickers: ["compass", "summit"],
    features: [
      { icon: "compass", title: "A path for your goal", body: "Tell Devy what you want to do. Pick an area and a role, and get the skills you need in the order you need them.", ui: <RoleUI /> },
      { icon: "summit", title: "Starts at your level", body: "Complete beginner or already building? Your path begins where you are, not at lesson one.", ui: <LevelUI /> },
      { icon: "rocket", title: "35 career and skill paths", body: "Frontend, Data, Product, Design, DevOps, Video editing and more. Switch paths or build your own any time.", ui: <ExploreUI /> },
    ],
  },
  {
    id: "lessons", label: "Lessons", icon: "book", badge: "With Devy", title: "Lessons that actually stick", grad: "lessons", stickers: ["book", "bulb"],
    features: [
      { icon: "book", title: "One idea at a time", body: "Short explanations in plain words, with diagrams and examples that show how the idea works.", ui: <ArticleUI /> },
      { icon: "bulb", title: "Quick checks as you go", body: "Answer a question after each idea and know straight away whether you’ve got it.", ui: <QuizUI /> },
      { icon: "ai", title: "Devy, right beside you", body: "Ask about any answer, any line, any word. Devy explains it without you leaving the lesson.", ui: <DevyUI /> },
      { icon: "summit", title: "Hints, not answers", body: "Stuck on a task? Get a nudge in the right direction, one hint at a time.", ui: <HintUI /> },
    ],
  },
  {
    id: "practice", label: "Practice", icon: "laptop", title: "Build real things from day one", grad: "practice", stickers: ["laptop", "trophy"],
    features: [
      { icon: "laptop", title: "Code in your browser", body: "Write and run real code in the live editor. Nothing to install, nothing to set up.", ui: <EditorUI /> },
      { icon: "trophy", title: "Tasks that check themselves", body: "Every exercise tells you what to build and ticks off each task the moment your code does it.", ui: <TasksUI /> },
      { icon: "rocket", title: "XP, quests and streaks", body: "Earn XP for every lesson, finish daily quests and keep your streak going.", ui: <RewardsUI /> },
    ],
  },
];

const STEP_MS = 6500;

const AreaSection = ({ area, flip }: { area: Area; flip: boolean }) => {
  const [open, setOpen] = useState(0);
  const [inView, setInView] = useState(false);
  const [round, setRound] = useState(0); // bumps when a feature is picked, to restart the timer
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setOpen((i) => (i + 1) % area.features.length), STEP_MS);
    return () => clearTimeout(t);
  }, [open, inView, round, area.features.length]);

  const pick = (i: number) => {
    setOpen(i);
    setRound((r) => r + 1);
  };

  return (
    <section ref={ref} className={`pa${flip ? " is-flip" : ""}${inView ? " is-live" : ""}`} aria-labelledby={`pa-${area.id}`} style={{ "--step": `${STEP_MS}ms` } as CSSProperties}>
      <div className="pa-copy">
        <span className="pa-label">
          <PixelSticker name={area.icon} className="pa-label-ico" />
          {area.label}
          {area.badge && <em>{area.badge}</em>}
        </span>
        <h2 id={`pa-${area.id}`}>{area.title}</h2>

        <ul className="pa-feats">
          {area.features.map((f, i) => (
            <li key={f.title} className={i === open ? "is-open" : undefined}>
              <button type="button" aria-expanded={i === open} onClick={() => pick(i)}>
                <PixelSticker name={f.icon} className="pa-ico" />
                {f.title}
              </button>
              <div className="pa-body">
                <div>
                  <p>{f.body}</p>
                  <a className="pa-arrow" href="#paths" aria-label="Create your path">
                    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </a>
                </div>
              </div>
              <i key={`${open}-${round}`} className="pa-timer" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>

      <div className={`pa-panel pa-grad-${area.grad}`} aria-hidden="true">
        {/* two of our pixel stickers, stuck on over the card's corners like the ones in the closing CTA */}
        <PixelSticker name={area.stickers[0]} className="pa-sticker is-a" />
        <PixelSticker name={area.stickers[1]} className="pa-sticker is-b" />
        {area.features.map((f, i) => (
          <div key={i === open ? `${f.title}-on-${round}` : f.title} className={`pa-ui${i === open ? " is-on" : ""}`}>{f.ui}</div>
        ))}
      </div>
    </section>
  );
};

const Tour = () => (
  <div className="v6-product" id="inside">
    <header className="pi">
      <h2>
        <span>Stop guessing.</span>
        <span><span className="pi-chip">Start building.</span></span>
      </h2>
      <p>Devspace turns what you want to do into a path, lessons that stick, and real work you can show.</p>
    </header>
    {AREAS.map((a, i) => <AreaSection key={a.id} area={a} flip={i % 2 === 1} />)}
  </div>
);

export default Tour;
