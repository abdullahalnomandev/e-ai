import type { AppSurfaceSlug } from "@/features/site/apps/app-surface-slug";
import { appSurfaceMacWindow } from "@/features/site/apps/app-surface-mac-window";
import { AppSurfaceMarketingPreviewChrome } from "@/features/site/apps/AppSurfaceMarketingPreviewChrome";
import { AppSurfaceScenePreview } from "@/features/site/apps/AppSurfaceScenePreview";

/** Hero product frame — Extension-grade chrome + readable marketing-scale UI. */
export function AppSurfaceHeroPreviewStage({ slug }: { slug: AppSurfaceSlug }) {
  const mac = appSurfaceMacWindow(slug);
  return (
    <div className="hero-ide-stage site-app-surface-preview-stage relative mx-auto w-full max-w-[min(100%,720px)] lg:ml-auto">
      <AppSurfaceMarketingPreviewChrome tone="hero" windowTitle={mac.title} windowUrl={mac.url}>
        <AppSurfaceScenePreview slug={slug} where="hero" className="h-full min-h-0 rounded-none" />
      </AppSurfaceMarketingPreviewChrome>
    </div>
  );
}
