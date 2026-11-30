"use client";

import { Layers, PiggyBank, RefreshCw, Zap } from "lucide-react";
import {
  SiteCompareTable,
  compareHeadlineMaskLines,
  useCompareHeadlineParts,
} from "@/features/site/components/SiteCompareTable";
import { SiteDarkCtaSection } from "@/features/site/components/SiteDarkCtaSection";
import { Footer } from "@/features/site/components/Footer";
import { PillButton } from "@/features/site/components/ui/Button";
import { EuryBentoCard } from "@/features/site/components/ui/EuryBentoCard";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { SiteIconMark, type SiteIconMarkColor } from "@/features/site/components/ui/SiteIconMark";
import { useSiteRoutes } from "@/features/site/hooks/useSiteCopy";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import type { Messages } from "@/locales/types";

const HIGHLIGHT_ICONS = [PiggyBank, Layers, Zap, RefreshCw];
const HIGHLIGHT_ICON_COLORS: SiteIconMarkColor[] = [0, 1, 2, 3];

function HighlightCard({
  item,
  Icon,
  index,
  colorVariant,
}: {
  item: Messages["legalPages"]["compare"]["highlights"][number];
  Icon: typeof PiggyBank;
  index: number;
  colorVariant: SiteIconMarkColor;
}) {
  return (
    <EuryBentoCard className="site-why-card--fluid h-full p-6 md:p-7">
      <div className="mb-5 flex items-start justify-between gap-3">
        <span className="transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none">
          <SiteIconMark icon={Icon} tone="color" colorVariant={colorVariant} />
        </span>
        <span className="label-mono text-[11px] tracking-[0.12em] text-ink-muted/80">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="heading mb-2.5 text-[18px] leading-snug text-ink md:text-[19px]">{item.title}</h3>
      <p className="text-[14px] leading-[1.65] text-ink-muted md:text-[15px]">{item.description}</p>
    </EuryBentoCard>
  );
}

export function ComparePage() {
  const { legalPages, hero, comparison, site, stats, models, sections } = useContent();
  const page = legalPages.compare;
  const routes = useSiteRoutes();
  const localizedPath = useLocalizedPath();
  const registerPath = localizedPath("/register");
  const [headlinePrimary, headlineAccent, headlineAccent2] = useCompareHeadlineParts();
  const costRow = comparison.rows[0];

  const stackProviders = Array.from(
    new Set(models.map((m) => m.provider).filter((p) => p && p !== "More coming")),
  ).slice(0, 5);

  return (
    <main data-legal-page className="bg-paper">
      <section
        data-nav-theme="light"
        className="site-provider-hero site-compare-hero relative overflow-hidden bg-paper pb-16 pt-24 md:pb-24 md:pt-32"
      >
        <div className="container-site relative z-[1]">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal kind="drift" mount>
                <p className="label-mono mb-4 flex items-center gap-3 text-ink-muted">
                  <span className="h-px w-8 bg-accent" aria-hidden />
                  {page.label}
                </p>
                <MaskLines
                  trigger="mount"
                  className="heading max-w-3xl text-[48px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[56px] md:text-[64px]"
                  lines={[page.title, <span key="accent" className="text-ink-muted">{page.titleAccent}</span>]}
                />
                <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{page.intro}</p>

                <div className="mt-8 flex flex-wrap items-center gap-2">
                  {stackProviders.map((provider) => (
                    <span
                      key={provider}
                      className="rounded-full border border-light-border bg-paper-2/90 px-3 py-1.5 text-[12px] font-medium text-ink-muted"
                    >
                      {provider}
                    </span>
                  ))}
                  <span className="label-mono px-1 text-[11px] text-ink-muted">vs</span>
                  <span className="rounded-full border border-accent/35 bg-accent/10 px-3.5 py-1.5 text-[12px] font-semibold text-accent">
                    {site.name}
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <PillButton href="#compare-table" label={page.tableCta} tone="solid" size="md" />
                  <PillButton href={routes.viewPricing} label={page.pricingCta} tone="outline" size="md" />
                </div>
              </Reveal>
            </div>

            <Reveal kind="drift" mount delay={0.1} className="lg:col-span-5">
              <div className="relative">
                <div
                  className="site-provider-hero__preview-glow pointer-events-none absolute -inset-4 rounded-[28px] opacity-80 blur-3xl"
                  aria-hidden
                />
                <div className="site-compare-savings relative overflow-hidden p-6 md:p-8">
                  <div className="flex justify-end">
                    <span className="label-mono rounded-full border border-accent/25 bg-accent/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.1em] text-accent">
                      {page.savingsLabel}
                    </span>
                  </div>
                  <p className="mt-4 heading text-[40px] leading-none tracking-[-0.04em] text-ink md:text-[48px]">
                    {page.savingsHeadline}
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink-muted md:text-[15px]">{comparison.subtitle}</p>
                  {costRow ? (
                    <dl className="mt-8 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-light-border bg-paper/70 px-4 py-4">
                        <dt className="label-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                          {comparison.columns.them}
                        </dt>
                        <dd className="mt-2 text-[22px] font-semibold tracking-tight text-ink-muted">{costRow.them}</dd>
                      </div>
                      <div className="rounded-2xl border border-accent/35 bg-accent/[0.07] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                        <dt className="label-mono text-[10px] uppercase tracking-[0.1em] text-accent">{site.name}</dt>
                        <dd className="mt-2 text-[22px] font-semibold tracking-tight text-ink">{costRow.us}</dd>
                      </div>
                    </dl>
                  ) : null}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal kind="drift" mount delay={0.14} className="mt-12 md:mt-14">
            <ul className="grid grid-cols-3 gap-2 sm:gap-3">
              {stats.map((stat) => (
                <li
                  key={stat.label}
                  className="rounded-2xl border border-light-border bg-paper-2/90 px-3 py-4 text-center backdrop-blur-sm sm:px-4 sm:text-left"
                >
                  <p className="text-[20px] font-semibold leading-none tracking-tight text-ink sm:text-[24px]">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-snug text-ink-muted sm:text-[12px]">{stat.label}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section
        id="compare-table"
        data-nav-theme="light"
        className="relative z-10 border-t border-light-border bg-paper-2 py-16 md:py-28"
      >
        <div className="container-site">
          <Reveal kind="drift">
            <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
              <span className="site-pricing-label-rule h-px w-8" aria-hidden />
              {page.tableKicker}
            </p>
            <MaskLines
              className="heading text-[44px] leading-[0.96] tracking-[-0.045em] text-ink sm:text-[64px] md:text-[84px]"
              lines={compareHeadlineMaskLines(headlinePrimary, headlineAccent, headlineAccent2)}
            />
            <Reveal kind="blur" delay={0.12} className="mt-6 max-w-xl">
              <p className="text-[16px] text-ink-muted md:text-[17px]">{sections.compare.description}</p>
              {sections.compare.tagline ? (
                <p className="mt-3 text-[16px] font-bold text-ink md:text-[17px]">{sections.compare.tagline}</p>
              ) : null}
            </Reveal>
          </Reveal>
          <div className="mt-12 md:mt-14">
            <SiteCompareTable premium />
          </div>
        </div>
      </section>

      <section data-nav-theme="light" className="border-t border-light-border bg-paper py-16 md:py-24">
        <div className="container-site">
          <Reveal kind="drift">
            <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {sections.whyChooseUs.label}
            </p>
            <h2 className="heading max-w-3xl text-[32px] leading-[1.05] tracking-[-0.03em] text-ink sm:text-[38px] md:text-[44px]">
              {page.highlightsTitle}
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-ink-muted">{page.highlightsLead}</p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {page.highlights.map((item, i) => {
              const Icon = HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length];
              const colorVariant = HIGHLIGHT_ICON_COLORS[i % HIGHLIGHT_ICON_COLORS.length];
              return (
                <li key={item.title}>
                  <Reveal kind="drift" delay={i * 0.05}>
                    <HighlightCard item={item} Icon={Icon} index={i} colorVariant={colorVariant} />
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section data-nav-theme="light" className="border-t border-light-border bg-paper-2 py-14 md:py-20">
        <div className="container-site">
          <Reveal kind="drift">
            <div className="site-compare-pricing-band flex flex-col gap-8 p-6 md:flex-row md:items-center md:justify-between md:p-10">
              <div className="max-w-lg">
                <p className="label-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">{page.pricingBandLabel}</p>
                <p className="mt-3 heading text-[26px] tracking-[-0.03em] text-ink md:text-[32px]">{page.pricingBandTitle}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{page.pricingBandDescription}</p>
              </div>
              <PillButton href={routes.viewPricing} label={page.pricingCta} tone="solid" size="lg" />
            </div>
          </Reveal>
        </div>
      </section>

      <SiteDarkCtaSection
        id="compare-cta"
        kicker={page.ctaKicker}
        headlineLines={[
          page.ctaHeadline,
          <span key="accent" className="text-dark-muted">{page.ctaHeadlineAccent}</span>,
        ]}
        description={page.ctaDescription}
        trackCtaProgress={false}
        showLiquidEdge={false}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <PillButton href={registerPath} label={hero.primaryCta} tone="glass" size="lg" />
          <PillButton href={routes.viewPricing} label={page.pricingCta} tone="outline-dark" size="lg" />
        </div>
      </SiteDarkCtaSection>

      <Footer />
    </main>
  );
}
