"use client";

import { useMemo } from "react";
import type { AppSurfaceSlug } from "@/features/site/apps/app-surface-slug";
import { appSurfacePageKey } from "@/features/site/apps/app-surface-slug";
import { createAppSurfaceStepPreview } from "@/features/site/apps/AppSurfaceHowItWorksStepPreview";
import { ExtensionHowItWorksProcess } from "@/features/site/extension/ExtensionHowItWorksProcess";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { useContent } from "@/shared/components/LocaleProvider";

export function AppSurfaceHowItWorks({ slug }: { slug: AppSurfaceSlug }) {
  const m = useContent();
  const { howItWorks } = m[appSurfacePageKey(slug)];
  const { product } = useSiteCopy();
  const title = `${howItWorks.title} ${howItWorks.titleAccent}`.trim();
  const StepPreview = useMemo(() => createAppSurfaceStepPreview(slug), [slug]);

  return (
    <section id="how-it-works" data-nav-theme="light" className="relative scroll-mt-20 bg-paper-2">
      <ExtensionHowItWorksProcess
        label={howItWorks.label}
        title={title}
        description={howItWorks.description}
        livePreview={howItWorks.livePreview}
        scrollHint={product.work.scrollHint}
        steps={howItWorks.steps}
        StepPreview={StepPreview}
        statusForStep={(i) => howItWorks.stepStatus[i] ?? howItWorks.steps[i]?.title ?? ""}
      />
    </section>
  );
}