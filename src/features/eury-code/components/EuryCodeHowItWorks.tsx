"use client";

import { useContent } from "@/shared/components/LocaleProvider";
import { FadeIn } from "@/shared/components/ui/FadeIn";
import { FloatingOrbs } from "@/shared/components/ui/FloatingOrbs";
import { SectionReveal } from "@/shared/components/ui/SectionReveal";
import { EuryCodeHowItWorksProcess } from "@/features/site/eury-code/EuryCodeHowItWorksProcess";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";

export function EuryCodeHowItWorks({ siteHeaders = false }: { siteHeaders?: boolean }) {
  const { euryCode } = useContent();
  const { howItWorks } = euryCode;
  const { product } = useSiteCopy();

  if (siteHeaders) {
    return (
      <section
        id="how-it-works"
        data-nav-theme="light"
        className="relative scroll-mt-20 bg-paper-2"
      >
        <EuryCodeHowItWorksProcess
          label={howItWorks.label}
          title={howItWorks.title}
          description={howItWorks.description}
          livePreview={howItWorks.livePreview}
          scrollHint={product.work.scrollHint}
          steps={howItWorks.steps}
        />
      </section>
    );
  }

  return (
    <section id="how-it-works" className="relative overflow-hidden py-10 md:py-24">
      <FloatingOrbs />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="label-accent label-accent-shimmer mb-4">{howItWorks.label}</p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">{howItWorks.title}</h2>
        </SectionReveal>

        <div className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute top-12 right-[12.5%] left-[12.5%] hidden h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent lg:block" />

          {howItWorks.steps.map((step, i) => (
            <FadeIn key={step.step} delay={i * 0.1}>
              <div className="relative text-center lg:text-left">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 font-mono text-sm font-bold text-accent lg:mx-0">
                  {step.step}
                </div>
                <h3 className="mb-2 font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
