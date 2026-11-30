"use client";

import { Sparkles } from "lucide-react";
import { PillButton } from "@/features/site/components/ui/Button";
import { useContent } from "@/shared/components/LocaleProvider";
import { EuryCodeDownloadButton } from "@/features/eury-code/components/EuryCodeDownloadButton";
import { EuryCodeHeroIDEStage } from "@/features/site/components/EuryCodeHeroIDEStage";

export function EuryCodeMarketingHero() {
  const { euryCode } = useContent();
  const { hero, modes } = euryCode;

  const secondaryHref = "#features";

  return (
    <section
      id="hero"
      data-nav-theme="dark"
      className="relative box-border flex h-full min-h-0 w-full flex-col justify-center overflow-hidden bg-dark pt-24 text-dark-text sm:pt-28 lg:pt-[var(--site-nav-clearance)]"
      style={{ ["--hp" as string]: 0 }}
    >
      <div
        className="hero-atmosphere pointer-events-none absolute inset-0 z-0"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-6%] top-1/2 hidden h-[min(74vh,560px)] w-[min(54vw,720px)] -translate-y-[42%] rounded-full opacity-95 lg:block"
        aria-hidden
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--accent) 24%, transparent) 0%, transparent 68%)",
        }}
      />

      <div className="container-site relative z-10 grid min-h-0 flex-1 items-center gap-10 py-10 lg:grid-cols-2 lg:gap-12 lg:py-8 xl:gap-14">
        <div className="max-w-[34rem]">
          <p className="label-mono mb-5 inline-flex items-center gap-2 text-[12px] text-dark-muted">
            <Sparkles size={14} className="text-accent" aria-hidden />
            {hero.badge}
          </p>

          <div data-hero-title className="hero-title">
            <h1 className="heading text-[36px] leading-[1.15] tracking-[-0.04em] sm:text-[48px] lg:text-[56px]">
              <span className="mask-line-wrap mask-line-wrap--bn block overflow-hidden">
                <span className="block">{hero.headline}</span>
              </span>
              {hero.headlineLine2 ? (
                <span className="mask-line-wrap mask-line-wrap--bn block overflow-hidden">
                  <span className="block text-dark-muted">{hero.headlineLine2}</span>
                </span>
              ) : null}
              {hero.headlineAccent ? (
                <span className="mask-line-wrap mask-line-wrap--bn block overflow-hidden">
                  <span className="block text-dark-muted">{hero.headlineAccent}</span>
                </span>
              ) : null}
            </h1>
          </div>

          <div data-hero-copy>
            {hero.subtext ? (
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-dark-text/80 sm:text-[16px]">
                {hero.subtext}
              </p>
            ) : null}

            {"highlights" in hero && hero.highlights?.length ? (
              <ul className="mt-5 flex flex-wrap gap-2">
                {hero.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-dark-text/85 sm:text-[12px]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="hero-actions-wrap mt-7 flex flex-row flex-wrap items-center gap-3">
              <EuryCodeDownloadButton
                whenUnavailable="download"
                className="w-auto max-w-full shrink-0 !rounded-full !px-6 !py-3 text-[14px] font-semibold"
              />
              <PillButton
                href={secondaryHref}
                label={hero.secondaryCta}
                tone="outline-dark"
                size="md"
                className="shrink-0"
              />
            </div>

            {hero.stats.length > 0 ? (
              <dl className="mt-8 flex flex-wrap gap-6 border-t border-white/10 pt-7 sm:gap-10">
                {hero.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-xl font-bold text-accent sm:text-2xl">{stat.value}</dt>
                    <dd className="mt-0.5 text-[11px] text-dark-muted sm:text-xs">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </div>

        <div data-hero-visual className="w-full will-change-transform">
          <div data-hero-code className="w-full">
            <EuryCodeHeroIDEStage />
          </div>
        </div>
      </div>

      <p
        data-hero-handoff
        className="pointer-events-none absolute inset-x-0 bottom-[18%] z-30 translate-y-4 text-center opacity-0"
        aria-hidden
      >
        <span className="label-mono inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-dark-muted backdrop-blur-sm">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          Scroll · {modes.label}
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
