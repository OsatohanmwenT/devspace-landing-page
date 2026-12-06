# Product clips

Short, cropped screen recordings of the real app (devspace_frontend_v2) for the landing page.
Output goes to `public/clips/` as MP4 (H.264), WebM (VP9) and a poster JPG per clip.

| Clip | What it shows |
|------|---------------|
| `path` | Onboarding: pick an area and a role, then "Frontend Developer it is." with the first three skills |
| `check` | Answer a lesson check, get it right, Devy offers the why |
| `devy` | Open Devy beside the lesson and ask "Why is that the answer?" |
| `code` | Guided code lab: write the line, run it, both tasks tick, output prints |
| `editor` | Full editor: exercise, code, output and Devy reacting when all tasks pass |
| `complete` | Final answer, lesson complete (XP, Perfect, time), claim XP, daily quests |

## Re-recording

Needs Microsoft Edge, ffmpeg and ffprobe on PATH, and `npm i playwright-core` in this folder.

1. Start the stub backend (answers session, onboarding and rewards; everything else is the app's own mocks):
   `node tools/product-clips/stub-backend.cjs "C:/Users/OSATO OSARENKHOE/train/devspace_frontend_v2"`
2. Start the app with `BACKEND_API_ORIGIN=http://localhost:3001` on port 3100
   (the `app` entry in `.claude/launch.json` does this).
3. `node tools/product-clips/rec.cjs <clip>` for each clip name above, then copy `out/*` into `public/clips/`.
