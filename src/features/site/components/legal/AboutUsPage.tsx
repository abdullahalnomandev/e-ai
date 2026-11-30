"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CreditCard,
  Globe2,
  History,
  Layers,
  Rocket,
  Shield,
  Sparkles,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { SiteDarkCtaSection } from "@/features/site/components/SiteDarkCtaSection";
import { Footer } from "@/features/site/components/Footer";
import { PillButton } from "@/features/site/components/ui/Button";
import { EuryBentoCard } from "@/features/site/components/ui/EuryBentoCard";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { useSiteRoutes } from "@/features/site/hooks/useSiteCopy";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import type { Messages } from "@/locales/types";

const whyIcons = [CreditCard, Wallet, Layers, Sparkles, Zap, History, Rocket, Globe2];

function resolveSiteHref(href: string, localizedPath: (path: string) => string, siteHome: string) {
  const hashIndex = href.indexOf("#");
  const pathPart = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex + 1) : "";
  const base = pathPart === "/" || pathPart === "" ? siteHome : localizedPath(pathPart);
  return hash ? `${base}#${hash}` : base;
}

function WhyCard({
  feature,
  Icon,
  index,
}: {
  feature: Messages["whyChooseUs"][number];
  Icon: LucideIcon;
  index: number;
}) {
  return (
    <EuryBentoCard className="site-why-card--fluid h-full p-6 md:p-7">
      <div className="mb-5 flex items-start justify-between gap-3">
        <span
          className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-light-border bg-paper-2/90 text-accent transition-transform duration-300 group-hover:scale-110 group-hover:border-accent/30"
          aria-hidden
        >
          <Icon size={18} strokeWidth={1.75} />
        </span>
        <span className="label-mono text-[11px] tracking-[0.12em] text-ink-muted/80">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="heading mb-2.5 text-[18px] leading-snug text-ink md:text-[19px]">{feature.title}</h3>
      <p className="text-[14px] leading-[1.65] text-ink-muted md:text-[15px]">{feature.description}</p>
    </EuryBentoCard>
  );
}

export function AboutUsPage() {
  const { legalPages, site, stats, problems, whyChooseUs, sections, product, hero } = useContent();
  const page = legalPages.about;
  const routes = useSiteRoutes();
  const localizedPath = useLocalizedPath();
  const registerPath = localizedPath("/register");
  const why = sections.whyChooseUs;
  const lastJourneyStep = problems[problems.length - 1];
  return (
    <main data-legal-page className="bg-paper">
      <section
        data-nav-theme="light"
        className="site-provider-hero relative overflow-hidden bg-paper pb-16 pt-24 md:pb-24 md:pt-32"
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
                  className="heading max-w-3xl text-[44px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[52px] md:text-[60px]"
                  lines={[
                    page.title,
                    <span key="accent" className="text-ink-muted">{page.titleAccent}</span>,
                  ]}
                />
                <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{page.intro}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PillButton href={`${routes.home}#eury-flow`} label={page.exploreCta} tone="solid" size="md" />
                  <PillButton href={registerPath} label={page.workspaceCta} tone="outline" size="md" />
                </div>
              </Reveal>

              <Reveal kind="drift" mount delay={0.08}>
                <ul className="mt-10 grid grid-cols-3 gap-2 sm:gap-3 md:mt-12">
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

            <Reveal kind="drift" mount delay={0.12} className="lg:col-span-5">
              <div className="relative">
                <div
                  className="site-provider-hero__preview-glow pointer-events-none absolute -inset-4 rounded-[28px] opacity-70 blur-3xl"
                  aria-hidden
                />
                <div className="relative overflow-hidden rounded-[24px] border border-light-border bg-paper-2 p-6 shadow-[0_32px_80px_-40px_rgba(17,19,24,0.28)] md:p-8">
                  <div className="mb-6 flex items-center gap-3">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-light-border bg-paper text-accent"
                      aria-hidden
                    >
                      <Shield size={20} strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="label-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">{site.name}</p>
                      <p className="heading text-[18px] tracking-[-0.02em] text-ink">{page.missionTitle}</p>
                    </div>
                  </div>
                  <p className="text-[15px] leading-relaxed text-ink-muted md:text-[16px]">{page.missionLead}</p>
                  <p className="mt-5 heading text-[20px] leading-snug tracking-[-0.03em] text-ink md:text-[22px]">
                    {site.tagline}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section data-nav-theme="light" className="border-t border-light-border bg-paper-2 py-16 md:py-24">
        <div className="container-site">
          <Reveal kind="drift">
            <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {why.label}
            </p>
            <MaskLines
              className="heading max-w-4xl text-[36px] leading-[0.98] tracking-[-0.04em] text-ink sm:text-[44px] md:text-[52px]"
              lines={[
                product.headlines.why.primary,
                <span key="accent" className="text-ink-muted">{product.headlines.why.accent}</span>,
              ]}
            />
            <p className="mt-5 max-w-xl text-[16px] text-ink-muted md:text-[17px]">{why.description}</p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {whyChooseUs.map((feature, i) => {
              const Icon = whyIcons[i % whyIcons.length];
              return (
                <li key={feature.title}>
                  <Reveal kind="drift" delay={i * 0.05}>
                    <WhyCard feature={feature} Icon={Icon} index={i} />
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section data-nav-theme="light" className="border-t border-light-border bg-paper py-16 md:py-24">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal kind="drift" className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <h2 className="heading text-[32px] tracking-[-0.03em] text-ink sm:text-[36px]">{page.journeyTitle}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted md:text-[16px]">{page.journeyLead}</p>
              {lastJourneyStep ? (
                <div className="mt-8 rounded-2xl border border-accent/25 bg-accent/5 p-5 md:p-6">
                  <p className="label-mono text-[11px] text-accent">{lastJourneyStep.step}</p>
                  <p className="mt-2 heading text-[18px] text-ink">{lastJourneyStep.title}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">{lastJourneyStep.description}</p>
                </div>
              ) : null}
            </Reveal>
            <ol className="relative lg:col-span-8">
              <span
                className="absolute bottom-4 left-[19px] top-4 hidden w-px bg-gradient-to-b from-light-border via-accent/40 to-light-border md:block"
                aria-hidden
              />
              {problems.slice(0, -1).map((step, i) => (
                <Reveal key={step.step} kind="drift" delay={i * 0.04}>
                  <li className="relative flex gap-5 pb-6 md:gap-6 md:pb-8">
                    <span
                      className="relative z-[1] label-mono flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-light-border bg-paper text-[12px] font-medium text-accent shadow-sm"
                      aria-hidden
                    >
                      {step.step}
                    </span>
                    <div className="min-w-0 flex-1 rounded-2xl border border-light-border bg-paper-2/60 p-5 md:p-6">
                      <p className="text-[17px] font-medium text-ink md:text-[18px]">{step.title}</p>
                      <p className="mt-2 text-[14px] leading-relaxed text-ink-muted md:text-[15px]">{step.description}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section data-nav-theme="light" className="border-t border-light-border bg-paper-2 py-16 md:py-24">
        <div className="container-site">
          <Reveal kind="drift">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="heading text-[28px] tracking-[-0.03em] text-ink md:text-[32px]">{page.exploreTitle}</h2>
                <p className="mt-2 max-w-md text-[15px] text-ink-muted">{sections.trust.description}</p>
              </div>
              <PillButton href={`${routes.home}#eury-flow`} label={page.exploreCta} tone="outline" size="md" />
            </div>
          </Reveal>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {page.exploreLinks.map((item, i) => {
              const url = resolveSiteHref(item.href, localizedPath, routes.home);
              return (
                <Reveal key={item.href} kind="drift" delay={i * 0.05}>
                  <li>
                    <Link
                      href={url}
                      className="group flex h-full min-h-[108px] items-start justify-between gap-4 rounded-2xl border border-light-border bg-paper p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-[0_20px_50px_-36px_rgba(49,91,255,0.45)] md:p-6"
                      scroll={!url.includes("#")}
                    >
                      <span>
                        <span className="block text-[16px] font-medium text-ink">{item.title}</span>
                        <span className="mt-2 block text-[13px] leading-relaxed text-ink-muted">{item.description}</span>
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="mt-0.5 shrink-0 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden
                      />
                    </Link>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <SiteDarkCtaSection
        id="about-cta"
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
          <PillButton href={`${routes.home}#pricing`} label={hero.secondaryCta} tone="outline-dark" size="lg" />
        </div>
      </SiteDarkCtaSection>

      <Footer />
    </main>
  );
}
