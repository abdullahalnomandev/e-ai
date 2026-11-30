"use client";

import { Sparkles } from "lucide-react";
import { PillButton } from "@/features/site/components/ui/Button";
import { AppSurfaceHeroPreviewStage } from "@/features/site/apps/AppSurfaceHeroPreviewStage";
import type { AppSurfaceSlug } from "@/features/site/apps/app-surface-slug";
import { appSurfacePageKey } from "@/features/site/apps/app-surface-slug";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";

export function AppSurfaceMarketingHero({ slug }: { slug: AppSurfaceSlug }) {
  const m = useContent();
  const page = m[appSurfacePageKey(slug)];
  const { hero, nav } = page;
  const localizedPath = useLocalizedPath();

  return (
    <section
      id="hero"
      data-nav-theme="dark"
      className="relative box-border flex h-full min-h-0 w-full flex-col justify-center overflow-hidden bg-dark pt-24 text-dark-text sm:pt-28 lg:pt-[var(--site-nav-clearance)]"
      style={{ ["--hp" as string]: 0 }}
    >
      <div
        className="pointer-events-none absolute right-[-8%] top-1/2 hidden h-[min(72vh,540px)] w-[min(52vw,680px)] -translate-y-1/2 rounded-full opacity-90 lg:block"
        aria-hidden
        style={{
          background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 22%, transparent) 0%, transparent 68%)",
        }}
      />

      <div className="container-site relative z-10 grid min-h-0 flex-1 items-center gap-10 py-8 lg:grid-cols-2 lg:gap-14 lg:py-6">
        <div className="max-w-xl">
          <p className="label-mono mb-5 inline-flex items-center gap-2 text-[12px] text-dark-muted">
            <Sparkles size={14} className="text-accent" aria-hidden />
            {hero.badge}
          </p>

          <div data-hero-title className="hero-title">
            <h1 className="heading text-[36px] leading-[1.12] tracking-[-0.04em] sm:text-[48px] lg:text-[56px]">
              <span className="mask-line-wrap mask-line-wrap--bn block overflow-hidden">
                <span className="block">{hero.headline}</span>
              </span>
              <span className="mask-line-wrap mask-line-wrap--bn block overflow-hidden">
                <span className="block">{hero.headlineLine2}</span>
              </span>
              <span className="mask-line-wrap mask-line-wrap--bn block overflow-hidden">
                <span className="block text-dark-muted">{hero.headlineAccent}</span>
              </span>
            </h1>
          </div>

          <div data-hero-copy>
            <p className="mt-6 text-[16px] leading-relaxed text-dark-muted">{hero.subtext}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <PillButton
                href={localizedPath("/login")}
                label={hero.primaryCta}
                tone="glass"
                size="md"
                className="w-full sm:w-auto !rounded-full !px-6 !py-3 text-[14px] font-semibold"
              />
              <PillButton href="#why" label={hero.secondaryCta} tone="outline-dark" size="md" />
            </div>

            <dl className="mt-10 flex flex-wrap gap-8 border-t border-white/10 pt-8">
              {hero.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-2xl font-bold text-accent md:text-3xl">{stat.value}</dt>
                  <dd className="mt-1 max-w-[8rem] text-xs text-dark-muted sm:text-sm">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div data-hero-visual className="w-full">
          <AppSurfaceHeroPreviewStage slug={slug} />
        </div>
      </div>

      <p
        data-hero-handoff
        className="pointer-events-none absolute inset-x-0 bottom-[18%] z-30 translate-y-4 text-center opacity-0"
        aria-hidden
      >
        <span className="label-mono inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-dark-muted backdrop-blur-sm">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          Scroll · {nav.why}
        </span>
      </p>

      <div
        className="absolute bottom-6 right-5 hidden items-end gap-3 sm:right-8 md:flex"
        aria-hidden
      >
        <span className="label-mono text-[11px] text-dark-muted [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-white/15">
          <span
            className="absolute inset-0 origin-top bg-accent"
            style={{ transform: "scaleY(var(--hp, 0))" }}
          />
        </span>
      </div>

      <div data-hero-veil className="pointer-events-none absolute inset-0 z-20 bg-dark opacity-0" aria-hidden />
    </section>
  );
}