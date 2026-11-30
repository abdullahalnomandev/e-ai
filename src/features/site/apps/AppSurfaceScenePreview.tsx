"use client";

import { isWorkspaceSurfaceSlug, type AppSurfaceSlug } from "@/features/site/apps/app-surface-slug";
import {
  AgenticSystemsMarketingPreview,
  type AgenticSystemsScene,
  CollabMarketingPreview,
  type CollabScene,
} from "@/features/site/work/AppSurfacePreviews";
import {
  WORKSPACE_FEATURE_SCENE,
  WORKSPACE_HERO_SCENE,
  WORKSPACE_STEP_SCENES,
  WorkspaceMarketingPreview,
} from "@/features/site/work/WorkspaceMarketingPreviews";

const WORKFLOW_STEP_SCENES: AgenticSystemsScene[] = ["empty", "library", "data", "run"];
const COLLAB_STEP_SCENES: CollabScene[] = ["empty", "create", "project", "edit"];

export type AppSurfaceScenePlacement = "hero" | "feature";

/** Scene shown for a given marketing placement or how-it-works step. */
export function appSurfaceScene(slug: AppSurfaceSlug, where: AppSurfaceScenePlacement | number): string {
  if (typeof where === "number") {
    const steps: readonly string[] = isWorkspaceSurfaceSlug(slug)
      ? WORKSPACE_STEP_SCENES[slug]
      : slug === "workflows"
        ? WORKFLOW_STEP_SCENES
        : COLLAB_STEP_SCENES;
    return steps[Math.min(where, steps.length - 1)] ?? steps[0];
  }
  if (isWorkspaceSurfaceSlug(slug)) {
    return where === "hero" ? WORKSPACE_HERO_SCENE[slug] : WORKSPACE_FEATURE_SCENE[slug];
  }
  if (slug === "workflows") return where === "hero" ? "empty" : "run";
  return where === "hero" ? "empty" : "project";
}

export function AppSurfaceScenePreview({
  slug,
  where,
  className = "",
}: {
  slug: AppSurfaceSlug;
  where: AppSurfaceScenePlacement | number;
  className?: string;
}) {
  const scene = appSurfaceScene(slug, where);

  if (isWorkspaceSurfaceSlug(slug)) {
    return <WorkspaceMarketingPreview surface={slug} scene={scene} variant="marketing" className={className} />;
  }
  if (slug === "workflows") {
    return (
      <AgenticSystemsMarketingPreview
        scene={scene as AgenticSystemsScene}
        variant="marketing"
        className={className}
      />
    );
  }
  return <CollabMarketingPreview scene={scene as CollabScene} variant="marketing" className={className} />;
}
