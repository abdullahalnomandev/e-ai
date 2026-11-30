import type { AppSurfaceSlug } from "@/features/site/apps/app-surface-slug";

const WINDOWS: Record<AppSurfaceSlug, { title: string; url: string }> = {
  workflows: { title: "Agentic Systems", url: "app.eury.ai/workflows" },
  collab: { title: "Collab", url: "app.eury.ai/collab" },
  "eury-ai": { title: "Eury AI", url: "app.eury.ai/chat" },
  "model-compare": { title: "Model Compare", url: "app.eury.ai/compare" },
  "projects-memory": { title: "Projects & Memory", url: "app.eury.ai/projects" },
};

export function appSurfaceMacWindow(slug: AppSurfaceSlug) {
  return WINDOWS[slug];
}
