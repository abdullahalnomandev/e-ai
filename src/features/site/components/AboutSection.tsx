"use client";

import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { LiquidEdge } from "@/features/site/components/ui/LiquidEdge";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { PillButton } from "@/features/site/components/ui/Button";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";

export function AboutSection() {
  const { sections, product, legalPages, site, stats, problems } = useContent();
  const about = sections.about;
  const page = legalPages.about;
  const localizedPath = useLocalizedPath();
  const aboutPagePath = localizedPath("/about");
  const journey = problems.slice(0, 3);

  return (
    <section id="about" data-nav-theme="light" className="relative scroll-mt-20 bg-paper-2 pb-24 pt-20 md:pb-36 md:pt-28">
      <LiquidEdge color="var(--paper-2)" seed={4.2} />
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 lg:items-start">
          <div className="lg:col-span-5">
            <Reveal kind="drift">
              <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
                <span className="h-px w-8 bg-accent" aria-hidden />
                {about.label}
              </p>
            </Reveal>
            <MaskLines
              className="heading text-[44px] leading-[0.96] tracking-[-0.045em] text-ink sm:text-[56px] md:text-[72px]"
              lines={[
                product.headlines.about.primary,
                <span key="accent" className="text-ink-muted">{product.headlines.about.accent}</span>,
              ]}
            />
            <Reveal kind="blur" delay={0.1} className="mt-6 max-w-md">
              <p className="text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{about.description}</p>
            </Reveal>
            <Reveal kind="drift" delay={0.14} className="mt-6 flex flex-wrap items-center gap-4">
              <PillButton href={aboutPagePath} label={about.readMore} tone="outline" size="md" />
              {site.location ? (
                <span className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted">
                  <MapPin size={14} className="shrink-0 text-accent" aria-hidden />
                  {site.location}
                </span>
              ) : null}
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal kind="drift" delay={0.08}>
              <div className="rounded-2xl border border-light-border bg-paper p-6 md:p-8">
                <h3 className="heading text-[22px] tracking-[-0.03em] text-ink md:text-[26px]">{page.missionTitle}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted md:text-[16px]">{page.missionLead}</p>
                <p className="mt-4 text-[14px] leading-relaxed text-ink-muted/90">{site.description}</p>
              </div>
            </Reveal>

            <Reveal kind="drift" delay={0.12} className="mt-4">
              <ul className="grid grid-cols-3 gap-2 sm:gap-3">
                {stats.map((stat) => (
                  <li
                    key={stat.label}
                    className="rounded-2xl border border-light-border bg-paper px-3 py-4 text-center sm:px-4 sm:text-left"
                  >
                    <p className="text-[20px] font-semibold leading-none tracking-tight text-ink sm:text-[24px]">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[10px] leading-snug text-ink-muted sm:text-[11px]">{stat.label}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <ol className="mt-6 flex flex-col gap-2">
              {journey.map((step, i) => (
                <Reveal key={step.step} kind="drift" delay={0.06 + i * 0.04}>
                  <li className="flex gap-4 rounded-2xl border border-light-border bg-paper/80 p-4 md:p-5">
                    <span
                      className="label-mono flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-light-border bg-paper-2 text-[11px] font-medium text-accent"
                      aria-hidden
                    >
                      {step.step}
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <p className="text-[15px] font-medium text-ink md:text-[16px]">{step.title}</p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-ink-muted md:text-[14px]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal kind="drift" delay={0.2} className="mt-6">
              <Link
                href={aboutPagePath}
                className="group inline-flex items-center gap-2 text-[14px] font-medium text-ink transition-colors hover:text-accent"
              >
                {page.title}
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
