// Records product clips from the local app: CDP screencast at 2x, then ffmpeg crops to the product and encodes MP4 + WebM.
// usage: node rec.cjs <clip-name>
const { chromium } = require("playwright-core");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const APP = "http://localhost:3100";
const STUB = "http://localhost:3001";
const OUT = path.join(__dirname, "out");
const FFMPEG = "ffmpeg";

/* a visible cursor: the app runs headless, so draw one that follows the real mouse and pulses on click */
const CURSOR = () => {
  const add = () => {
    if (document.getElementById("__cur")) return;
    const c = document.createElement("div");
    c.id = "__cur";
    c.innerHTML = `<svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 2.5l15 9.2-6.6 1.5 3.7 6.9-2.6 1.4-3.7-6.9L5 19.3z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
    c.style.cssText = "position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;translate:-200px -200px;transition:scale .12s ease;";
    document.documentElement.appendChild(c);
    addEventListener("mousemove", (e) => (c.style.translate = `${e.clientX - 4}px ${e.clientY - 2}px`), true);
    addEventListener("mousedown", () => (c.style.scale = "0.82"), true);
    addEventListener("mouseup", () => (c.style.scale = "1"), true);
  };
  const kill = () => document.querySelectorAll("nextjs-portal").forEach((n) => n.remove());
  new MutationObserver(() => { kill(); add(); }).observe(document, { childList: true, subtree: true });
};

async function setup() {
  const browser = await chromium.launch({ channel: "msedge", args: ["--force-device-scale-factor=2"] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "no-preference" });
  await ctx.addInitScript(CURSOR);
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.log("pageerror", e.message.slice(0, 160)));

  let frames = [];
  let recording = false;
  const dir = fs.mkdtempSync(path.join(__dirname, "frames-"));
  const cdp = await ctx.newCDPSession(page);
  cdp.on("Page.screencastFrame", async ({ data, metadata, sessionId }) => {
    cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
    if (!recording) return;
    const f = path.join(dir, `${String(frames.length).padStart(5, "0")}.jpg`);
    fs.writeFileSync(f, Buffer.from(data, "base64"));
    frames.push({ f, t: metadata.timestamp });
  });

  /* smooth human-ish mouse travel, then a short settle before clicking */
  let mx = 720, my = 450;
  const moveTo = async (x, y, ms = 650) => {
    const steps = Math.max(12, Math.round(ms / 16));
    for (let i = 1; i <= steps; i++) {
      const k = i / steps, e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      await page.mouse.move(mx + (x - mx) * e, my + (y - my) * e);
      await page.waitForTimeout(16);
    }
    mx = x; my = y;
  };
  const clickOn = async (locator, { pause = 220, ms = 650, dx = 0.5, dy = 0.5 } = {}) => {
    const l = typeof locator === "string" ? page.getByRole("button", { name: locator, exact: true }).first() : locator;
    await l.waitFor({ state: "visible", timeout: 15000 });
    const b = await l.boundingBox();
    await moveTo(b.x + b.width * dx, b.y + b.height * dy, ms);
    await page.waitForTimeout(pause);
    await page.mouse.down(); await page.waitForTimeout(90); await page.mouse.up();
  };

  const start = async () => {
    await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: 2880, maxHeight: 1800, everyNthFrame: 1 });
    await page.waitForTimeout(300);
    recording = true;
  };
  const stop = async () => { recording = false; await cdp.send("Page.stopScreencast"); };

  /* frames arrive only when something repaints, so hold each frame until the next one (variable frame rate → 30 fps) */
  const encode = async (name, crop) => {
    if (frames.length < 2) throw new Error("no frames");
    const list = frames.map((fr, i) => `file '${fr.f.replace(/\\/g, "/")}'\nduration ${Math.max(0.001, (frames[i + 1]?.t ?? fr.t + 0.6) - fr.t).toFixed(4)}`).join("\n") + `\nfile '${frames.at(-1).f.replace(/\\/g, "/")}'\n`;
    const listFile = path.join(dir, "list.txt");
    fs.writeFileSync(listFile, list);
    fs.mkdirSync(OUT, { recursive: true });
    const fw = Number(execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-show_entries", "stream=width", "-of", "csv=p=0", frames[0].f]).toString().trim());
    const k = fw / 1440; // CSS px → frame px
    const [x, y, w, h] = crop.map((v) => Math.round((v * k) / 2) * 2);
    const vf = `crop=${w}:${h}:${x}:${y},scale=${Math.min(w, 1600)}:-2:flags=lanczos,fps=30,format=yuv420p`;
    const base = path.join(OUT, name);
    execFileSync(FFMPEG, ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", listFile, "-vf", vf, "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-movflags", "+faststart", "-an", `${base}.mp4`]);
    execFileSync(FFMPEG, ["-y", "-loglevel", "error", "-i", `${base}.mp4`, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "32", "-row-mt", "1", "-an", `${base}.webm`]);
    execFileSync(FFMPEG, ["-y", "-loglevel", "error", "-sseof", "-0.1", "-i", `${base}.mp4`, "-frames:v", "1", "-update", "1", `${base}-poster.jpg`]);
    console.log(`${name}: ${frames.length} frames, ${(frames.at(-1).t - frames[0].t).toFixed(1)}s`);
    fs.rmSync(dir, { recursive: true, force: true });
  };

  return { browser, page, moveTo, clickOn, start, stop, encode, seed: () => fetch(`${STUB}/__seed`), reset: () => fetch(`${STUB}/__reset`), APP };
}

async function toGuided(page, APP) {
  await page.goto(`${APP}/lesson/writing-programs`, { waitUntil: "networkidle" });
  for (const s of ["Continue", "Top to bottom, one statement at a time", "Check", "Continue", "Continue", "Continue", "To store information for later use", "Check", "Continue", "yearly_hours", "hours_per_week", "52", "Check", "Continue"]) {
    await page.getByRole("button", { name: s, exact: true }).first().click({ timeout: 20000 });
    await page.waitForTimeout(700);
  }
  await page.getByText("Try the calculation").waitFor();
}
async function solveGuided(page) {
  await page.getByRole("textbox", { name: /code editor/i }).first().click();
  await page.keyboard.press("Control+End");
  await page.keyboard.type("\nyearly_total = hours_per_week * weeks_per_year\nprint(yearly_total)");
  await page.keyboard.press("Control+Enter");
  await page.getByRole("button", { name: "Open full editor", exact: true }).waitFor({ timeout: 15000 });
}

/* ── the clips: each one is a single product moment, cropped to it ── */
const CLIPS = {
  /* goal → area → role → the path it builds */
  async path(r) {
    const { page, clickOn, start, stop, encode, reset, APP } = r;
    await reset();
    await page.goto(`${APP}/onboarding`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Let’s go" }).click();
    await page.getByRole("button", { name: "I want to build a professional career" }).click();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await page.getByRole("button", { name: "Websites & Interfaces" }).waitFor();
    await page.mouse.move(720, 640);
    await page.waitForTimeout(600);
    await start();
    await page.waitForTimeout(500);
    await clickOn(page.getByRole("button", { name: "Websites & Interfaces" }));
    await page.waitForTimeout(450);
    await clickOn("Continue");
    await page.waitForTimeout(1800);
    await clickOn("Continue", { ms: 300 });
    await page.getByRole("button", { name: "Frontend Developer" }).waitFor();
    await page.waitForTimeout(500);
    await clickOn(page.getByRole("button", { name: "Frontend Developer" }));
    await page.waitForTimeout(450);
    await clickOn("Continue");
    await page.waitForTimeout(500);
    await r.moveTo(1120, 760, 600);
    await page.waitForTimeout(3000);
    await stop();
    await encode("path", [300, 70, 840, 830]);
  },

  /* answer a check, get it right, Devy offers the why */
  async check(r) {
    const { page, clickOn, start, stop, encode, seed, APP } = r;
    await seed();
    await page.goto(`${APP}/lesson/writing-programs`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Continue", exact: true }).click({ timeout: 20000 });
    await page.getByRole("button", { name: "Top to bottom, one statement at a time" }).waitFor();
    await page.mouse.move(720, 760);
    await page.waitForTimeout(900);
    await start();
    await page.waitForTimeout(500);
    await clickOn(page.getByRole("button", { name: "Top to bottom, one statement at a time" }), { ms: 800 });
    await page.waitForTimeout(600);
    await page.keyboard.press("Control+Enter");
    await page.waitForTimeout(1400);
    await r.moveTo(1008, 648, 700);
    await page.waitForTimeout(1600);
    await stop();
    await encode("check", [330, 170, 780, 560]);
  },

  /* write the line, run it, both tasks tick */
  async code(r) {
    const { page, clickOn, start, stop, encode, seed, APP } = r;
    await seed();
    await page.goto(`${APP}/lesson/writing-programs`, { waitUntil: "networkidle" });
    const go = (name) => page.getByRole("button", { name, exact: true }).click({ timeout: 20000 });
    for (const s of ["Continue", "Top to bottom, one statement at a time", "Check", "Continue", "Continue", "Continue", "To store information for later use", "Check", "Continue", "yearly_hours", "hours_per_week", "52", "Check", "Continue"]) {
      await go(s);
      await page.waitForTimeout(700);
    }
    await page.getByText("Try the calculation").waitFor();
    await page.mouse.move(980, 620);
    await page.waitForTimeout(1200);
    await start();
    await page.waitForTimeout(400);
    // click at the end of the comment line, then write the code
    const line = page.locator("span", { hasText: "# Calculate and print the yearly total" }).first();
    await clickOn(line, { dx: 1, ms: 700 });
    await page.keyboard.press("Control+End");
    await page.keyboard.press("Enter");
    await page.keyboard.type("yearly_total = hours_per_week * weeks_per_year", { delay: 55 });
    await page.keyboard.press("Enter");
    await page.keyboard.type("print(yearly_total)", { delay: 60 });
    await page.waitForTimeout(500);
    await clickOn(page.getByRole("button", { name: /^Run/ }));
    await page.waitForTimeout(3000);
    await stop();
    await encode("code", [340, 255, 760, 570]);
  },
  /* stuck on the why: open Devy beside the lesson and ask */
  async devy(r) {
    const { page, clickOn, start, stop, encode, seed, APP } = r;
    await seed();
    await page.goto(`${APP}/lesson/writing-programs`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Continue", exact: true }).click({ timeout: 20000 });
    await page.getByRole("button", { name: "Top to bottom, one statement at a time" }).click();
    await page.waitForTimeout(400);
    await page.keyboard.press("Control+Enter");
    await page.getByRole("button", { name: "Ask Devy", exact: true }).waitFor();
    await page.mouse.move(980, 500);
    await page.waitForTimeout(1000);
    await start();
    await page.waitForTimeout(500);
    await clickOn("Ask Devy", { ms: 700 });
    await page.waitForTimeout(1300);
    await clickOn("Why is that the answer?", { ms: 800 });
    await page.waitForTimeout(5500);
    await stop();
    await encode("devy", [0, 64, 1440, 836]);
  },
  /* the full workspace: exercise, editor, output, Devy reacting */
  async editor(r) {
    const { page, clickOn, start, stop, encode, seed, APP } = r;
    await seed();
    await toGuided(page, APP);
    await solveGuided(page);
    await page.getByRole("button", { name: "Open full editor", exact: true }).click();
    await page.getByText("Build the yearly-hours program").waitFor();
    await page.mouse.move(1100, 420);
    await page.waitForTimeout(1500);
    await start();
    await page.waitForTimeout(400);
    await clickOn(page.locator("span", { hasText: "# Calculate and print the yearly total" }).first(), { dx: 1, ms: 700 });
    await page.keyboard.press("Control+End");
    await page.keyboard.press("Enter");
    await page.keyboard.type("yearly_total = hours_per_week * weeks_per_year", { delay: 50 });
    await page.keyboard.press("Enter");
    await page.keyboard.type("print(yearly_total)", { delay: 55 });
    await page.waitForTimeout(400);
    await clickOn(page.getByRole("button", { name: /^Run/ }));
    await page.waitForTimeout(600);
    await r.moveTo(1000, 760, 700);
    await page.waitForTimeout(2600);
    await stop();
    await encode("editor", [0, 64, 1440, 836]);
  },

  /* last answer, lesson complete, claim the XP */
  async complete(r) {
    const { page, clickOn, start, stop, encode, seed, APP } = r;
    await seed();
    await toGuided(page, APP);
    await solveGuided(page);
    const go = (name) => page.getByRole("button", { name, exact: true }).first().click({ timeout: 20000 }).then(() => page.waitForTimeout(700));
    await go("Open full editor");
    await page.getByRole("textbox", { name: /code editor/i }).first().click();
    await page.keyboard.press("Control+End");
    await page.keyboard.type("\nyearly_total = hours_per_week * weeks_per_year\nprint(yearly_total)");
    await page.keyboard.press("Control+Enter");
    await page.waitForTimeout(1200);
    for (const s of ["Continue lesson", "Continue", "Continue", "Using underscores — my_variable_name", "Check", "Continue", "Continue", "Continue"]) await go(s);
    await page.getByRole("button", { name: "Blank 1: empty" }).waitFor();
    await page.mouse.move(980, 700);
    await page.waitForTimeout(1200);
    await start();
    await page.waitForTimeout(400);
    await clickOn(page.getByRole("button", { name: "hours_per_week", exact: true }).last(), { ms: 700 });
    await page.waitForTimeout(450);
    await clickOn(page.getByRole("button", { name: "yearly_hours", exact: true }).last(), { ms: 500 });
    await page.waitForTimeout(500);
    await page.keyboard.press("Control+Enter");
    await page.waitForTimeout(1300);
    await page.keyboard.press("Control+Enter");
    await page.getByRole("button", { name: "Claim XP" }).waitFor({ timeout: 15000 });
    await page.waitForTimeout(2600);
    await clickOn("Claim XP", { ms: 800 });
    await page.waitForTimeout(3200);
    await stop();
    await encode("complete", [0, 64, 1440, 836]);
  },
};

(async () => {
  const name = process.argv[2];
  const r = await setup();
  try { await CLIPS[name](r); } finally { await r.browser.close(); }
})();
