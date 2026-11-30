"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  ImageIcon,
  Layers,
  PenLine,
  type LucideIcon,
} from "lucide-react";
import { SiteDarkCtaSection } from "@/features/site/components/SiteDarkCtaSection";
import { ModelThreadPreview } from "@/features/site/components/ModelsGallerySection";
import { Footer } from "@/features/site/components/Footer";
import { PillButton } from "@/features/site/components/ui/Button";
import { EuryBentoCard } from "@/features/site/components/ui/EuryBentoCard";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { useSiteRoutes } from "@/features/site/hooks/useSiteCopy";
import type { Messages } from "@/locales/types";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";

const CAPABILITY_ICONS: LucideIcon[] = [PenLine, Code2, ImageIcon];

type CatalogModel =
  Messages["legalPages"]["providerPages"][keyof Messages["legalPages"]["providerPages"]]["catalogModels"][number];

type ProviderDetailPageProps = {
  pageKey: keyof Messages["legalPages"]["providerPages"];
  providerName: string;
};

export function ProviderDetailPage({ pageKey, providerName }: ProviderDetailPageProps) {
  const { legalPages, models, demoChats, hero } = useContent();
  const page = legalPages.providerPages[pageKey];
  const providersIndex = legalPages.providers;
  const routes = useSiteRoutes();
  const localizedPath = useLocalizedPath();
  const registerPath = localizedPath("/register");
  const providersPath = localizedPath("/providers");

  const providerModels = models.filter((m) => m.provider === providerName);
  const featured = providerModels[0];
  const catalogModels =
    "catalogModels" in page && page.catalogModels.length > 0 ? page.catalogModels : null;

  return (
    <main data-legal-page className="bg-paper">
      <header
        data-nav-theme="light"
        className="scroll-mt-24 border-b border-light-border bg-paper/95 pt-24 backdrop-blur-sm md:pt-28"
      >
        <div className="container-site py-4 md:py-5">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[13px]">
              <li>
                <Link href={providersPath} className="site-legal-back">
                  <ArrowLeft size={15} strokeWidth={2} aria-hidden />
                  {providersIndex.label}
                </Link>
              </li>
              <li className="flex items-center gap-2 text-ink-muted" aria-current="page">
                <span className="select-none opacity-40" aria-hidden>/</span>
                <span className="font-medium text-ink">{providerName}</span>
              </li>
            </ol>
          </nav>
        </div>
      </header>

      <section
        data-nav-theme="light"
        className="site-provider-hero relative overflow-hidden bg-paper pb-10 pt-10 md:pb-14 md:pt-14"
      >
        <div className="container-site relative z-[1]">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
            <div className="min-w-0">
              <Reveal kind="drift">
                <p className="label-mono mb-4 flex items-center gap-3 text-ink-muted">
                  <span className="h-px w-8 bg-accent" aria-hidden />
                  {page.label}
                </p>
                <MaskLines
                  className="heading max-w-xl text-[40px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[48px] md:text-[54px]"
                  lines={[
                    page.title,
                    <span key="accent" className="text-ink-muted">{page.titleAccent}</span>,
                  ]}
                />
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink-muted md:text-[17px]">{page.intro}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PillButton
                    href={`${routes.home}#models-gallery`}
                    label={page.exploreCta}
                    tone="solid"
                    size="md"
                  />
                  <PillButton href={registerPath} label={page.workspaceCta} tone="outline" size="md" />
                </div>
              </Reveal>

              <Reveal kind="drift">
                <ul className="mt-10 grid grid-cols-3 gap-2 sm:gap-3 md:mt-12">
                  {page.facts.map((fact) => (
                    <li
                      key={fact.label}
                      className="rounded-2xl border border-light-border bg-paper-2/90 px-3 py-4 text-center backdrop-blur-sm sm:px-4 sm:text-left"
                    >
                      <p className="text-[20px] font-semibold leading-none tracking-tight text-ink sm:text-[24px]">
                        {fact.value}
                      </p>
                      <p className="mt-1.5 text-[11px] leading-snug text-ink-muted sm:text-[12px]">{fact.label}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {featured ? (
              <Reveal kind="drift">
                <div className="relative">
                  <div
                    className="site-provider-hero__preview-glow pointer-events-none absolute -inset-6 rounded-[32px] opacity-60 blur-3xl"
                    aria-hidden
                  />
                  <ModelThreadPreview
                    model={featured}
                    color=""
                    demoChats={demoChats}
                    accentTone="theme"
                  />
                </div>
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      <section
        data-nav-theme="light"
        className="site-provider-detail-section border-t border-light-border bg-paper-2"
      >
        <div className="container-site">
          <Reveal kind="drift" stagger={0.07}>
            <div>
              <p className="label-mono mb-3 flex items-center gap-3 text-ink-muted">
                <span className="h-px w-8 bg-accent" aria-hidden />
                {page.capabilitiesTitle}
              </p>
              <p className="heading max-w-2xl text-[28px] tracking-[-0.03em] text-ink md:text-[34px]">
                {page.capabilitiesLead}
              </p>
            </div>

            <ul className="site-provider-detail__cards grid gap-4 md:grid-cols-3">
              {page.capabilities.map((item, index) => {
                const Icon = CAPABILITY_ICONS[index % CAPABILITY_ICONS.length];
                return (
                  <li key={item.title}>
                    <EuryBentoCard className="site-why-card--fluid h-full p-6 md:p-7">
                      <span
                        className="relative mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-light-border bg-paper-2/90 text-accent transition-transform duration-300 group-hover:scale-110 group-hover:border-accent/30"
                        aria-hidden
                      >
                        <Icon size={18} strokeWidth={1.75} />
                      </span>
                      <h3 className="heading text-[18px] leading-snug text-ink md:text-[19px]">{item.title}</h3>
                      <p className="mt-2.5 text-[14px] leading-[1.65] text-ink-muted md:text-[15px]">{item.description}</p>
                    </EuryBentoCard>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </section>

      <section
        data-nav-theme="light"
        className="site-provider-detail-section border-t border-light-border bg-paper"
      >
        <div className="container-site">
          <Reveal kind="drift" stagger={0.07}>
            <div>
              <p className="label-mono mb-3 flex items-center gap-3 text-ink-muted">
                <span className="h-px w-8 bg-accent" aria-hidden />
                {page.highlightsTitle}
              </p>
              <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-ink-muted md:text-[16px]">{page.highlightsLead}</p>
            </div>

            <ul className="site-provider-detail__cards grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.highlights.map((item, index) => (
                <li key={item.title} className={index === 2 ? "sm:col-span-2 lg:col-span-1" : undefined}>
                  <article className="flex h-full flex-col rounded-2xl border border-light-border bg-paper-2 p-6 md:p-7">
                    <span className="label-mono text-[11px] tracking-[0.12em] text-ink-muted/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="heading mt-3 text-[18px] leading-snug text-ink md:text-[20px]">{item.title}</h3>
                    <p className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-muted md:text-[15px]">{item.description}</p>
                    <Layers size={16} className="mt-5 text-accent/70" aria-hidden />
                  </article>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {catalogModels || featured ? (
        <section
          data-nav-theme="light"
          className="site-provider-detail-section border-t border-light-border bg-paper-2 pb-20 md:pb-24"
        >
          <div className="container-site">
            <Reveal kind="drift" stagger={0.06}>
              <header className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="label-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">{page.modelsLabel}</p>
                  <h2 className="heading mt-1 text-[28px] tracking-[-0.03em] text-ink md:text-[34px]">
                    {"modelsHeadline" in page ? page.modelsHeadline : featured?.name}
                  </h2>
                  {"modelsLead" in page ? (
                    <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-ink-muted md:text-[15px]">{page.modelsLead}</p>
                  ) : (
                    <p className="mt-1 text-[14px] text-ink-muted">{providerName}</p>
                  )}
                </div>
                <Link
                  href={`${routes.home}#models-gallery`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-muted transition-colors hover:text-accent"
                >
                  {page.exploreCta}
                  <ArrowUpRight size={14} aria-hidden />
                </Link>
              </header>

            {catalogModels ? (
              <ul className="site-provider-detail__cards flex flex-col gap-5">
                {catalogModels.map((entry: CatalogModel, index) => (
                  <li
                    key={entry.name}
                    className="overflow-hidden rounded-2xl border border-light-border bg-paper shadow-[0_24px_64px_-48px_rgba(17,19,24,0.22)]"
                  >
                      <div className="h-1 w-full bg-accent" aria-hidden />
                      <div className="grid gap-5 p-5 md:grid-cols-[1fr_auto] md:items-start md:gap-8 md:p-6 lg:grid-cols-[1fr_minmax(0,200px)]">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-3">
                            <p className="label-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                              {String(index + 1).padStart(2, "0")}
                            </p>
                            <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                              {entry.badge}
                            </span>
                          </div>
                          <h3 className="heading mt-2 text-[22px] tracking-[-0.02em] text-ink md:text-[26px]">{entry.name}</h3>
                          <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{entry.description}</p>
                        </div>
                        <div className="md:text-right lg:text-left">
                          <p className="label-mono mb-2 text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                            {page.strengthsLabel}
                          </p>
                          <ul className="flex flex-wrap gap-2 md:justify-end lg:justify-start">
                            {entry.tags.map((tag) => (
                              <li
                                key={tag}
                                className="rounded-full border border-light-border bg-paper-2 px-3 py-1 text-[12px] text-ink"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                  </li>
                ))}
              </ul>
            ) : featured ? (
                <article className="site-provider-detail__cards overflow-hidden rounded-3xl border border-light-border bg-paper shadow-[0_32px_80px_-48px_rgba(17,19,24,0.28)]">
                  <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
                    <div className="relative min-h-[220px] border-b border-light-border lg:min-h-[320px] lg:border-b-0 lg:border-r">
                      <Image
                        src={featured.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-paper via-paper/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-paper/10 lg:to-paper"
                        aria-hidden
                      />
                    </div>
                    <div className="flex flex-col justify-center p-6 md:p-8 lg:p-10">
                      <p className="text-[15px] leading-relaxed text-ink-muted md:text-[16px]">{featured.description}</p>
                      <p className="label-mono mt-6 mb-2 text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                        {page.strengthsLabel}
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {page.modelTags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-light-border bg-paper-2 px-3 py-1 text-[12px] font-medium text-ink"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
            ) : null}
            </Reveal>
          </div>
        </section>
      ) : null}

      <SiteDarkCtaSection
        id="provider-cta"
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
          <PillButton href={providersPath} label={page.backToProviders} tone="outline-dark" size="lg" />
        </div>
      </SiteDarkCtaSection>

      <Footer />
    </main>
  );
}
