export type ProjectCategory = "Workspace" | "Tools" | "Apps" | "Showcase";

export type ProjectStatus = "public" | "proprietary" | "internal" | "research";

export type VisualTreatment = "browser" | "dashboard" | "multi-panel" | "ai-pipeline" | "technical" | "photo";

export interface Project {
  slug: string;
  title: string;
  type: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  overview?: string;
  architecture?: string;
  features: string[];
  stack: string[];
  results: string[];
  /** Absolute URL or app path (e.g. `/eury-code`) — localized in the UI */
  link: string | null;
  featured: boolean;
  status: ProjectStatus;
  image?: string | null;
  visual?: string | null;
  previewImage?: string | null;
  visualTreatment: VisualTreatment;
}

/** Eury AI product surfaces shown on the marketing home page. */
export const projects: Project[] = [
  {
    slug: "eury-ai",
    title: "Eury AI",
    type: "Multi-model workspace",
    category: "Workspace",
    tagline: "Every leading model in one chat — shared history, one subscription.",
    description:
      "The core Eury web workspace: switch between GPT, Claude, Gemini, DeepSeek, and Grok without losing context. Chat, upload files, run projects, and keep everything in one thread-aware UI.",
    overview:
      "Built for developers, students, freelancers, and teams who were tired of paying for four tools and copying prompts between tabs.",
    architecture:
      "Unified conversation store, model routing per message, credits and billing on the backend, and a responsive workspace shell for chat, attachments, and project folders.",
    features: [
      "Switch models mid-conversation",
      "Shared chat history across providers",
      "File and document context in-thread",
      "Projects, pins, and search across conversations",
      "Plans with local checkout",
    ],
    stack: ["Multi-model routing", "GPT", "Claude", "Gemini", "DeepSeek", "Grok"],
    results: ["50+ models in one workspace", "One subscription instead of many"],
    link: "/register",
    featured: true,
    status: "public",
    image: null,
    visualTreatment: "multi-panel",
  },
  {
    slug: "model-compare",
    title: "Model Compare",
    type: "Side-by-side answers",
    category: "Workspace",
    tagline: "One prompt, multiple models — pick the best answer fast.",
    description:
      "Send a single message and see how different models respond in parallel columns. Ideal for benchmarking tone, speed, and quality before you commit in a long thread.",
    features: [
      "Compare two or more models on one prompt",
      "Keep the winner in your main workspace",
      "Great for coding, writing, and research tasks",
      "Uses the same credits as chat",
    ],
    stack: ["Parallel inference", "Workspace sync"],
    results: [],
    link: "/register",
    featured: true,
    status: "public",
    image: null,
    visualTreatment: "dashboard",
  },
  {
    slug: "projects-memory",
    title: "Projects & Memory",
    type: "Organized work",
    category: "Workspace",
    tagline: "Folders, context, and memories that follow you across chats.",
    description:
      "Group conversations by client or users, attach standing instructions, and let Eury remember preferences so every new chat starts informed.",
    features: [
      "Project folders and pinned chats",
      "User memories across sessions",
      "Export and share when you need to",
      "Search across workspace history",
    ],
    stack: ["Projects", "Memory", "Search"],
    results: [],
    link: null,
    featured: true,
    status: "public",
    image: null,
    visualTreatment: "browser",
  },
  {
    slug: "eury-code",
    title: "Eury Desktop",
    type: "Desktop AI IDE",
    category: "Tools",
    tagline: "Cursor-class code editing on your machine — powered by the same advanced AI models available in Eury AI.",
    description:
      "A VS Code–based desktop IDE with agent mode, inline edits, plan mode, tab completion, and full filesystem access — powered by the same Eury account and model lineup.",
    overview:
      "For builders who want a local IDE with frontier models, without juggling separate foreign-currency subscriptions per provider.",
    architecture:
      "Desktop shell with integrated terminal, git, and agent tools; encrypted context to the Eury backend; @-mentions control what leaves the machine.",
    features: [
      "Agent, Plan, and Ask modes",
      "Inline edit and tab completion",
      "Codebase-aware chat with @-mentions",
      "macOS, Windows, and Ubuntu builds",
      "Same subscription as the web workspace",
    ],
    stack: ["Desktop IDE", "Agent tools", "Multi-model", "Local FS"],
    results: ["One plan for web + desktop"],
    link: "/eury-code",
    featured: true,
    status: "public",
    image: null,
    visualTreatment: "technical",
  },
  {
    slug: "eury-vscode-extension",
    title: "Eury extension",
    type: "Editor extension",
    category: "Tools",
    tagline: "VS Code & Cursor sidebar — same login, credits, and 50+ models as the web workspace.",
    description:
      "Install from your editor marketplace — file-aware sidebar chat, model switching, and the same Eury account and credits as the web app.",
    features: [
      "VS Code, Cursor, and compatible editors",
      "50+ models in the sidebar",
      "Shared credits with the workspace",
      "File-aware chat",
    ],
    stack: ["VS Code · Cursor", "50+ models", "Shared credits"],
    results: ["One login for web & editor"],
    link: "/extension",
    featured: true,
    status: "public",
    visualTreatment: "technical",
  },
  {
    slug: "workflows",
    title: "Agentic Systems",
    type: "Agentic workflows",
    category: "Apps",
    tagline: "Visual agentic workflows — triggers, steps, and tools on the same credits as chat.",
    description:
      "Compose multi-step automations inside Eury: run coding engines, route models per step, and scale how many active workflows your plan allows — from Student through Teams.",
    features: [
      "Build flows with triggers and chained steps",
      "Uses Coding Engines and workspace tools",
      "Active workflow limits grow with your plan",
      "Runs on shared credits and model lineup",
    ],
    stack: ["Agentic workflows", "Coding engines", "Triggers"],
    results: ["Repeatable runs without leaving Eury"],
    link: "/workflows",
    featured: false,
    status: "public",
    image: null,
    visualTreatment: "ai-pipeline",
  },
  {
    slug: "collab",
    title: "Collab",
    type: "Shared workspaces",
    category: "Apps",
    tagline: "Real-time shared projects — invite teammates, align context, ship from one workspace.",
    description:
      "The Collab app in your Eury account: join shared projects, keep org knowledge in sync, and collaborate on chats and files — included on Teams and available to invited members.",
    features: [
      "Shared Collab projects and invites",
      "Organization knowledge files",
      "Per-seat Teams billing",
      "Same models and history as the hub",
    ],
    stack: ["Teams plan", "Shared projects", "Org knowledge"],
    results: ["Build together without account sprawl"],
    link: "/collab",
    featured: false,
    status: "public",
    image: null,
    visualTreatment: "multi-panel",
  },
];

export const WORK_FILTERS = ["All", "Workspace", "Apps", "Tools"] as const;

export type WorkFilter = (typeof WORK_FILTERS)[number];

export function getProjectVisual(project: Project): string | null {
  return project.image || project.visual || project.previewImage || null;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByFilter(filter: WorkFilter): Project[] {
  if (filter === "All") return projects;
  return projects.filter((p) => p.category === filter);
}

export function resolveProjectLink(link: string | null, localizedPath: (path: string) => string): string | null {
  if (!link) return null;
  if (link.startsWith("/")) return localizedPath(link);
  return link;
}

export function isExternalProjectLink(link: string | null): boolean {
  return !!link && !link.startsWith("/");
}

const EXPLORE_MARKETING_PRODUCT_SLUGS = new Set(["eury-code", "eury-vscode-extension"]);

/** In-app surfaces (signed-in hub) — link straight to the product route, not the marketing case study. */
const EXPLORE_APP_SURFACE_SLUGS = new Set(["workflows", "collab"]);

/** Explore more list — marketing pages for desktop + extension; case studies elsewhere. */
export function resolveExploreMoreHref(
  project: Pick<Project, "slug" | "link">,
  workHref: string,
  localizedPath: (path: string) => string
): string {
  if (EXPLORE_APP_SURFACE_SLUGS.has(project.slug) && project.link?.startsWith("/")) {
    return resolveProjectLink(project.link, localizedPath) ?? workHref;
  }
  if (EXPLORE_MARKETING_PRODUCT_SLUGS.has(project.slug) && project.link?.startsWith("/")) {
    return resolveProjectLink(project.link, localizedPath) ?? workHref;
  }
  return workHref;
}

export type ProjectCopy = {
  slug: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  results: string[];
};

export type LocalizedProject = Project & { categoryLabel: string };

/** Overlay locale strings onto static project metadata (keeps slug/category for routing & filters). */
export function localizeProjectList(projects: Project[], copies: readonly ProjectCopy[]): LocalizedProject[] {
  const map = new Map(copies.map((c) => [c.slug, c]));
  return projects.map((p) => {
    const copy = map.get(p.slug);
    if (!copy) return { ...p, categoryLabel: p.category };
    return {
      ...p,
      title: copy.title,
      tagline: copy.tagline,
      description: copy.description,
      stack: copy.stack,
      results: copy.results,
      categoryLabel: copy.category,
    };
  });
}
