"use client";

import { LiquidEdge } from "@/features/site/components/ui/LiquidEdge";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import {
  SiteCompareTable,
  compareHeadlineMaskLines,
  useCompareHeadlineParts,
} from "@/features/site/components/SiteCompareTable";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";

type CompareSectionProps = {
  showLiquidEdge?: boolean;
  showHeader?: boolean;
  id?: string;
};

export function CompareSection({
  showLiquidEdge = true,
  showHeader = true,
  id = "compare",
}: CompareSectionProps) {
  const { sections } = useSiteCopy();
  const [COMPARE_HEADLINE, COMPARE_HEADLINE_ACCENT, COMPARE_HEADLINE_ACCENT_2] = useCompareHeadlineParts();

  return (
    <section
      id={id}
      data-nav-theme="light"
      className="relative scroll-mt-20 bg-paper pb-24 pt-20 md:pb-36 md:pt-28"
    >
      {showLiquidEdge ? <LiquidEdge color="var(--paper)" seed={3.7} /> : null}
      <div className="container-site">
        {showHeader ? (
          <div className="mb-14 md:mb-16">
            <Reveal kind="drift">
              <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
                <span className="site-pricing-label-rule h-px w-8" aria-hidden />
                {sections.compare.label}
              </p>
            </Reveal>
            <MaskLines
              className="heading text-[44px] leading-[0.96] tracking-[-0.045em] text-ink sm:text-[64px] md:text-[84px]"
              lines={compareHeadlineMaskLines(
                COMPARE_HEADLINE,
                COMPARE_HEADLINE_ACCENT,
                COMPARE_HEADLINE_ACCENT_2,
              )}
            />
            <Reveal kind="blur" delay={0.12} className="mt-6 max-w-xl">
              <p className="text-[16px] text-ink-muted md:text-[17px]">{sections.compare.description}</p>
              {sections.compare.tagline ? (
                <p className="mt-3 text-[16px] font-bold text-ink md:text-[17px]">{sections.compare.tagline}</p>
              ) : null}
            </Reveal>
          </div>
        ) : null}

        <SiteCompareTable />
      </div>
    </section>
  );
}
