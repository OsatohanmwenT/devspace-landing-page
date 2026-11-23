import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import "./tour-scenes.css";

/* Two moments of the tour rebuilt from the app's own pieces (its Devy art, reward icons, Rubik,
   colours and layouts) instead of a recording: they stay sharp at any size and visitors can use them.
   Each plays a short scripted run while `playing`; touching it hands control to the visitor. */

type SceneProps = { playing: boolean; onTakeOver: () => void };

/* ── Learn and check: a real question you can answer ── */
const OPTIONS = ["Top to bottom, one statement at a time", "Whichever line is shortest first", "Bottom to top", "A random order each run"];
const CORRECT = 0;

export const QuizScene = ({ playing, onTakeOver }: SceneProps) => {
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [manual, setManual] = useState(false);

  /* the scripted run: pick the right answer, then check it */
  useEffect(() => {
    if (!playing || manual) return;
    const a = setTimeout(() => setPicked(CORRECT), 1300);
    const b = setTimeout(() => setChecked(true), 2500);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [playing, manual]);

  const take = () => {
    if (!manual) { setManual(true); onTakeOver(); }
  };
  const pick = (i: number) => {
    take();
    if (checked && picked === CORRECT) return;
    setPicked(i);
    setChecked(false);
  };
  const right = checked && picked === CORRECT;
  const wrong = checked && picked !== CORRECT;

  return (
    <div className="app-ui app-quiz">
      <Strip done={2} />
      <div className="app-quiz-body">
        <p className="app-q">What order does Python follow when it runs a file?</p>
        <div className="app-options" role="radiogroup" aria-label="Answers">
          {OPTIONS.map((o, i) => (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={picked === i}
              className={`app-option${picked === i ? " is-picked" : ""}${checked && i === picked ? (right ? " is-right" : " is-wrong") : ""}`}
              onClick={() => pick(i)}
            >
              {o}
              {checked && i === picked && <span aria-hidden="true">{right ? "✓" : "✕"}</span>}
            </button>
          ))}
        </div>
        {right && (
          <>
            <div className="app-feedback is-right">
              <b>Correct</b>
              <p>Python starts at the top of the file and works through statements in sequence.</p>
            </div>
            <div className="app-why">
              <img src="/app/neutral.svg" alt="" />
              <div><b>Want the why?</b><span>Devy can unpack why this answer works.</span></div>
              <span className="app-ghost">Ask Devy</span>
            </div>
          </>
        )}
        {wrong && (
          <div className="app-feedback is-wrong">
            <b>Not quite</b>
            <p>Python never skips around. Try another answer.</p>
          </div>
        )}
      </div>
      <footer className="app-foot">
        <img src={right ? "/app/celebrating.svg" : "/app/neutral.svg"} alt="" />
        <span className="app-bubble">{right ? "Exactly right." : wrong ? "Close. Have another look." : manual ? "Your turn. Pick one." : "Take this one at your pace."}</span>
        <button
          type="button"
          className="app-primary"
          disabled={picked === null || right}
          onClick={() => { take(); setChecked(true); }}
        >
          {wrong ? "Try again" : "Check"}
        </button>
      </footer>
    </div>
  );
};

/* ── Finish and earn: the results, then the day's quests ── */
const QUESTS = [
  { icon: "/app/lightning-bolt.webp", title: "Earn 50 XP", value: 50, of: 50 },
  { icon: "/app/daily-tasks-notebook.webp", title: "Finish a lesson", value: 1, of: 1 },
  { icon: "/app/devy-dumbbell.webp", title: "Warm up or practice", value: 0, of: 1 },
];

export const CompleteScene = ({ playing, onTakeOver }: SceneProps) => {
  const [screen, setScreen] = useState<"results" | "quests">("results");
  const [xp, setXp] = useState(0);
  const [manual, setManual] = useState(false);

  /* the scripted run: results with the XP counting up, then claim and show the quests */
  useEffect(() => {
    if (!playing || manual) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let i = 1; i <= 25; i++) timers.push(setTimeout(() => setXp(i), 900 + i * 32));
    timers.push(setTimeout(() => setScreen("quests"), 4600));
    return () => timers.forEach(clearTimeout);
  }, [playing, manual]);

  const claim = () => {
    if (!manual) { setManual(true); onTakeOver(); }
    setXp(25);
    setScreen("quests");
  };

  return (
    <div className="app-ui app-done">
      {screen === "results" ? (
        <div className="app-done-results" key="results">
          <img className="app-done-devy" src="/app/celebrating.svg" alt="" />
          <span className="app-eyebrow">Lesson complete</span>
          <h3>Lesson complete!</h3>
          <p>You did it. You built something real with Python.</p>
          <div className="app-cards">
            <Card tone="245 180 0" label="Total XP" value={<><img src="/app/lightning-bolt.webp" alt="" />{xp}</>} i={0} />
            <Card tone="34 197 94" label="Perfect" value="100%" i={1} />
            <Card tone="59 130 246" label="Speedy" value="0:43" i={2} />
          </div>
          <button type="button" className="app-primary app-wide" onClick={claim}>Claim XP</button>
        </div>
      ) : (
        <div className="app-done-quests" key="quests">
          <img className="app-done-devy is-small" src="/app/celebrating.svg" alt="" />
          <h3>Daily quest progress</h3>
          <p>2 of 3 done today</p>
          <ul className="app-quests">
            {QUESTS.map((q, i) => (
              <li key={q.title} style={{ "--i": i } as CSSProperties}>
                <img src={q.icon} alt="" />
                <div>
                  <span><b>{q.title}</b><em>{q.value}/{q.of}</em></span>
                  <i><s style={{ "--w": q.value / q.of } as CSSProperties} /></i>
                </div>
                <img className={`app-chest${q.value < q.of ? " is-locked" : ""}`} src="/app/treasure-chest.webp" alt="" />
              </li>
            ))}
          </ul>
          <span className="app-primary app-wide" aria-hidden="true">Continue</span>
        </div>
      )}
    </div>
  );
};

const Card = ({ tone, label, value, i }: { tone: string; label: string; value: ReactNode; i: number }) => (
  <div className="app-card" style={{ "--tone": tone, "--i": i } as CSSProperties}>
    <span>{label}</span>
    <b>{value}</b>
  </div>
);

/* the lesson's step strip along the top */
const Strip = ({ done }: { done: number }) => (
  <div className="app-strip" aria-hidden="true">
    {Array.from({ length: 12 }, (_, i) => <i key={i} className={i < done ? "is-done" : undefined} />)}
  </div>
);
