"use client";

import { CreditCard, RefreshCw, Shield } from "lucide-react";
import { pricingHeroProviderIcons } from "@/features/site/components/pricing/pricing-pay-today-tools";
import { CompareSection } from "@/features/site/components/CompareSection";
import { SiteDarkCtaSection } from "@/features/site/components/SiteDarkCtaSection";
import { PricingSection } from "@/features/site/components/PricingSection";
import { FaqSection } from "@/features/site/components/FaqSection";
import { Footer } from "@/features/site/components/Footer";
import { PillButton } from "@/features/site/components/ui/Button";
import { pricingHeadlineMaskLines } from "@/features/site/components/SiteCompareTable";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";

const HIGHLIGHT_ICONS = [CreditCard, RefreshCw, Shield] as const;

function PricingHighlightMark({ index }: { index: number }) {
  if (index === 0) {
    const providers = pricingHeroProviderIcons().slice(0, 4);
    return (
      <span className="site-pricing-hero-highlight-mark site-pricing-hero-highlight-mark--providers" aria-hidden>
        <span className="site-pricing-hero-highlight-mark__provider-grid">
          {providers.map((tool) => (
            <span key={tool.id} className="site-pricing-hero-highlight-mark__provider-cell">
              <tool.Icon size={12} />
            </span>
          ))}
        </span>
      </span>
    );
  }

  const Icon = HIGHLIGHT_ICONS[index - 1];
  return (
    <span className="site-pricing-hero-highlight-mark" aria-hidden>
      <Icon size={17} strokeWidth={1.75} />
    </span>
  );
}

export function ViewPricingPage() {
  const { legalPages, hero, comparison, site } = useContent();
  const page = legalPages.viewPricing;
  const localizedPath = useLocalizedPath();
  const registerPath = localizedPath("/register");
  const costRow = comparison.rows[0];

  return (
    <main data-legal-page className="bg-paper">
      <section
        data-nav-theme="light"
        className="site-provider-hero site-compare-hero relative overflow-hidden bg-paper pb-16 pt-24 md:pb-20 md:pt-32"
      >
        <div className="container-site relative z-[1]">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal kind="drift" mount>
                <p className="label-mono mb-4 flex items-center gap-3 text-ink-muted">
                  <span className="h-px w-8 bg-accent" aria-hidden />
                  {page.label}
                </p>
                <MaskLines
                  trigger="mount"
                  className="heading text-[44px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[52px] md:text-[60px]"
                  lines={pricingHeadlineMaskLines(page.title, page.titleAccent, page.titleAccentLine2)}
                />
                <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{page.intro}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PillButton href="#plans" label={page.plansCta} tone="solid" size="md" />
                  <PillButton href={registerPath} label={hero.primaryCta} tone="outline" size="md" />
                </div>
              </Reveal>
            </div>

            <Reveal kind="drift" mount delay={0.1} className="lg:col-span-5">
              <div className="relative">
                <div
                  className="site-provider-hero__preview-glow pointer-events-none absolute -inset-4 rounded-[28px] opacity-80 blur-3xl"
                  aria-hidden
                />
                <div className="site-compare-savings relative overflow-hidden p-6 md:p-7">
                  {costRow ? (
                    <dl className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-light-border bg-paper/70 px-4 py-4">
                        <dt className="label-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                          {comparison.columns.them}
                        </dt>
                        <dd className="mt-2 text-[18px] font-semibold leading-tight tracking-tight text-ink-muted md:text-[20px]">
                          {costRow.them}
                        </dd>
                      </div>
                      <div className="rounded-2xl border border-accent/35 bg-accent/[0.07] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                        <dt className="label-mono text-[10px] uppercase tracking-[0.1em] text-accent">{site.name}</dt>
                        <dd className="mt-2 text-[18px] font-semibold leading-tight tracking-tight text-ink md:text-[20px]">
                          {costRow.us}
                        </dd>
                      </div>
                    </dl>
                  ) : null}

                  <ul className="mt-6 space-y-4 border-t border-light-border pt-6">
                    {page.highlights.map((item, i) => {
                      return (
                        <li key={item.title} className="flex items-start gap-3.5">
                          <PricingHighlightMark index={i} />
                          <div className="min-w-0 pt-0.5">
                            <p className="text-[14px] font-semibold leading-snug text-ink">{item.title}</p>
                            <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">{item.description}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PricingSection
        id="plans"
        showHeader={false}
        beneathHero
        sectionClassName="border-t border-light-border"
      />

      <CompareSection showLiquidEdge={false} />
      <FaqSection />

      <SiteDarkCtaSection
        id="pricing-cta"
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
          <PillButton href="#plans" label={page.plansCta} tone="outline-dark" size="lg" />
        </div>
      </SiteDarkCtaSection>

      <Footer />
    </main>
  );
}