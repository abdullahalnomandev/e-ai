"use client";

import { useContent } from "@/shared/components/LocaleProvider";
import { ExtensionHowItWorksProcess } from "@/features/site/extension/ExtensionHowItWorksProcess";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";

export function ExtensionHowItWorks() {
  const { vscodeExtensionPage } = useContent();
  const { howItWorks } = vscodeExtensionPage;
  const { product } = useSiteCopy();

  const title = `${howItWorks.title} ${howItWorks.titleAccent}`.trim();

  return (
    <section id="how-it-works" data-nav-theme="light" className="relative scroll-mt-20 bg-paper-2">
      <ExtensionHowItWorksProcess
        label={howItWorks.label}
        title={title}
        description={howItWorks.description}
        livePreview={howItWorks.livePreview}
        scrollHint={product.work.scrollHint}
        steps={howItWorks.steps}
      />
    </section>
  );
}
