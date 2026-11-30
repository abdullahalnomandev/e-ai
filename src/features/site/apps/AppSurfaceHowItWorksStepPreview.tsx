import type { HowItWorksStepPreviewProps } from "@/features/site/extension/ExtensionHowItWorksProcess";
import type { AppSurfaceSlug } from "@/features/site/apps/app-surface-slug";
import { appSurfaceMacWindow } from "@/features/site/apps/app-surface-mac-window";
import { AppSurfaceMacTitleBar } from "@/features/site/apps/AppSurfaceMacTitleBar";
import { AppSurfaceScenePreview } from "@/features/site/apps/AppSurfaceScenePreview";

export function createAppSurfaceStepPreview(slug: AppSurfaceSlug) {
  const mac = appSurfaceMacWindow(slug);
  return function AppSurfaceStepPreview({ stepIndex, className }: HowItWorksStepPreviewProps) {
    const shell = `flex h-full min-h-0 w-full flex-col overflow-hidden ${className ?? ""}`;
    return (
      <div className={shell}>
        <AppSurfaceMacTitleBar title={mac.title} url={mac.url} tone="light" />
        <AppSurfaceScenePreview slug={slug} where={stepIndex} className="min-h-0 flex-1 rounded-none" />
      </div>
    );
  };
}
