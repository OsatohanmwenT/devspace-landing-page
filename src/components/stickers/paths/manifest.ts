import type { PathStickerName } from "./sprites";

/* Which stickers belong to which learning path. The path ids, titles, categories and types are
   copied from the Devspace app (devspace_frontend_v2: src/mocks/paths/explore-paths.json), so a
   sticker set can be looked up by the same id the app uses. Each sticker is chosen from the path's
   own tools and learning steps there; where the app names a tool (Python, Excel, Figma, Docker…)
   its logo sticker comes first. */

export type PathCategory =
  | "Data & AI"
  | "Development"
  | "Cloud & Security"
  | "Design & Product"
  | "Business & Marketing"
  | "Content & Media";

export type PathStickerSet = {
  id: string;
  title: string;
  category: PathCategory;
  type: "career" | "skill";
  stickers: readonly PathStickerName[];
};

export const PATH_STICKERS = [
  // ── Data & AI ──
  { id: "machine-learning", title: "Machine Learning Engineer", category: "Data & AI", type: "career",
    stickers: ["neural-net", "loss-curve", "decision-tree", "target", "python", "brain"] },
  { id: "data-scientist", title: "Data Scientist", category: "Data & AI", type: "career",
    stickers: ["python", "pandas", "flask", "scatter", "bell-curve", "bar-chart"] },
  { id: "database-developer", title: "Database Developer", category: "Data & AI", type: "career",
    stickers: ["database", "table", "schema", "bolt", "floppy", "key"] },
  { id: "data-analyst", title: "Data Analyst", category: "Data & AI", type: "career",
    stickers: ["excel", "bar-chart", "pie-chart", "magnifier", "gauge", "bell-curve"] },
  { id: "data-engineer", title: "Data Engineer", category: "Data & AI", type: "career",
    stickers: ["pipe", "python", "conveyor", "warehouse", "database", "stopwatch", "cloud"] },
  { id: "business-intelligence", title: "Business Intelligence", category: "Data & AI", type: "career",
    stickers: ["power-bi", "excel", "gauge", "cube", "formula", "line-chart"] },
  { id: "ai-application-developer", title: "AI Application Developer", category: "Data & AI", type: "career",
    stickers: ["chat", "python", "wand", "plug", "prompt", "rag", "sparkle"] },
  { id: "automation-developer", title: "Automation Developer", category: "Data & AI", type: "career",
    stickers: ["robot", "python", "gear", "flowchart", "stopwatch", "plug", "terminal"] },

  // ── Development ──
  { id: "backend-developer", title: "Backend Developer", category: "Development", type: "career",
    stickers: ["server", "database", "plug", "key", "padlock", "python"] },
  { id: "frontend-developer", title: "Frontend Developer", category: "Development", type: "career",
    stickers: ["html5", "css3", "javascript", "browser", "cursor", "box-model"] },
  { id: "fullstack-developer", title: "Full-Stack Developer", category: "Development", type: "career",
    stickers: ["javascript", "react", "html5", "stack", "server", "database"] },
  { id: "ios-developer", title: "Mobile Developer (iOS)", category: "Development", type: "career",
    stickers: ["swift", "phone", "app-grid", "touch", "notification", "download"] },
  { id: "android-developer", title: "Mobile Developer (Android)", category: "Development", type: "career",
    stickers: ["kotlin", "android", "google-play", "android-phone", "jetpack", "widget"] },
  { id: "cross-platform-developer", title: "Cross-Platform Developer", category: "Development", type: "career",
    stickers: ["react", "dart", "google-play", "devices", "sync", "phone-camera"] },
  { id: "api-systems-engineer", title: "API / Systems Engineer", category: "Development", type: "career",
    stickers: ["graphql", "python", "plug", "microservices", "network", "bolt", "key"] },
  { id: "learn-python", title: "Learn Python", category: "Development", type: "skill",
    stickers: ["python", "terminal", "code-file", "bug"] },
  { id: "learn-git", title: "Learn Git", category: "Development", type: "skill",
    stickers: ["git", "git-branch", "merge", "commits", "tag", "people"] },
  { id: "learn-docker", title: "Learn Docker", category: "Development", type: "skill",
    stickers: ["docker", "container", "containers", "ship", "terminal"] },

  // ── Data & AI: the skill path ──
  { id: "learn-sql", title: "Learn SQL", category: "Data & AI", type: "skill",
    stickers: ["database", "table", "venn", "magnifier", "sigma"] },

  // ── Cloud & Security ──
  { id: "ai-engineer", title: "AI Engineer", category: "Cloud & Security", type: "career",
    stickers: ["chat", "python", "prompt", "embeddings", "rag", "brain", "sparkle"] },
  { id: "devops-engineer", title: "DevOps Engineer", category: "Cloud & Security", type: "career",
    stickers: ["docker", "git", "penguin", "infinity", "pipeline", "terminal"] },
  { id: "cloud-engineer", title: "Cloud Engineer", category: "Cloud & Security", type: "career",
    stickers: ["cloud", "cloud-upload", "server", "globe", "network", "coins"] },
  { id: "cybersecurity-specialist", title: "Cybersecurity Specialist", category: "Cloud & Security", type: "career",
    stickers: ["shield", "padlock", "bug", "hacker", "siren", "key"] },

  // ── Design & Product ──
  { id: "ui-engineer", title: "UI Engineer", category: "Design & Product", type: "career",
    stickers: ["figma", "html5", "css3", "component", "pen-tool", "prototype"] },
  { id: "product-manager", title: "Product Manager", category: "Design & Product", type: "career",
    stickers: ["roadmap", "kanban", "persona", "interview", "target", "line-chart"] },
  { id: "business-analyst", title: "Business Analyst", category: "Design & Product", type: "career",
    stickers: ["clipboard", "process", "flowchart", "speech", "people", "bar-chart"] },
  { id: "technical-project-coordinator", title: "Technical Project Coordinator", category: "Design & Product", type: "career",
    stickers: ["jira", "trello", "kanban", "gantt", "calendar", "flag", "warning"] },
  { id: "ui-ux-designer", title: "UI/UX Designer", category: "Design & Product", type: "career",
    stickers: ["figma", "wireframe", "pencil", "persona", "sticky", "prototype", "cursor"] },
  { id: "product-designer", title: "Product Designer", category: "Design & Product", type: "career",
    stickers: ["figma", "pen-tool", "layers", "prototype", "interview", "idea"] },
  { id: "design-systems-specialist", title: "Design Systems Specialist", category: "Design & Product", type: "career",
    stickers: ["figma", "component", "tokens", "accessibility", "guidelines", "layers"] },
  { id: "graphic-designer", title: "Graphic Designer", category: "Design & Product", type: "career",
    stickers: ["palette", "typography", "grid", "bezier", "brand", "eyedropper", "portfolio"] },

  // ── Business & Marketing ──
  { id: "digital-marketing", title: "Digital Marketing", category: "Business & Marketing", type: "career",
    stickers: ["megaphone", "funnel", "target", "envelope", "magnet", "line-chart"] },
  { id: "social-media-manager", title: "Social Media Manager", category: "Business & Marketing", type: "career",
    stickers: ["heart", "hashtag", "comment", "thumbs-up", "calendar", "people"] },

  // ── Content & Media ──
  { id: "video-editor", title: "Video Editor", category: "Content & Media", type: "career",
    stickers: ["clapper", "film", "scissors", "timeline", "waveform", "headphones", "color-wheel", "keyframes"] },
  { id: "content-creator", title: "Content Creator", category: "Content & Media", type: "career",
    stickers: ["camera", "microphone", "ring-light", "play", "idea", "cloud-upload", "picture"] },
] as const satisfies readonly PathStickerSet[];

export type PathId = (typeof PATH_STICKERS)[number]["id"];

export const stickersForPath = (id: PathId): readonly PathStickerName[] =>
  PATH_STICKERS.find((p) => p.id === id)?.stickers ?? [];
