/** Hub apps (dark app mocks) live at `/workflows` and `/collab`. */
export type HubAppSurfaceSlug = "workflows" | "collab";

/** Workspace products live at `/work/<slug>` and share the same marketing template. */
export type WorkspaceSurfaceSlug = "eury-ai" | "model-compare" | "projects-memory";

export type AppSurfaceSlug = HubAppSurfaceSlug | WorkspaceSurfaceSlug;

export type AppSurfacePageKey =
  | "workflowsPage"
  | "collabPage"
  | "euryAiPage"
  | "modelComparePage"
  | "projectMemoryPage";

const PAGE_KEYS: Record<AppSurfaceSlug, AppSurfacePageKey> = {
  workflows: "workflowsPage",
  collab: "collabPage",
  "eury-ai": "euryAiPage",
  "model-compare": "modelComparePage",
  "projects-memory": "projectMemoryPage",
};

export const APP_SURFACE_SLUGS = Object.keys(PAGE_KEYS) as AppSurfaceSlug[];

export function appSurfacePageKey(slug: AppSurfaceSlug): AppSurfacePageKey {
  return PAGE_KEYS[slug];
}

export function isAppSurfaceSlug(value: string): value is AppSurfaceSlug {
  return Object.prototype.hasOwnProperty.call(PAGE_KEYS, value);
}

export function isWorkspaceSurfaceSlug(slug: string): slug is WorkspaceSurfaceSlug {
  return slug === "eury-ai" || slug === "model-compare" || slug === "projects-memory";
}

/** Locale-less URL path for a surface (e.g. `/workflows`, `/work/eury-ai`). */
export function appSurfacePath(slug: AppSurfaceSlug): string {
  return isWorkspaceSurfaceSlug(slug) ? `/work/${slug}` : `/${slug}`;
}
