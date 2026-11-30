"use client";

import { useContent } from "@/shared/components/LocaleProvider";
import { FadeIn } from "@/shared/components/ui/FadeIn";
import { FloatingOrbs } from "@/shared/components/ui/FloatingOrbs";
import { SectionReveal } from "@/shared/components/ui/SectionReveal";
import { AnimatedCounter } from "@/shared/components/ui/AnimatedCounter";
import { EuryCodeMarketingHeader } from "@/features/site/eury-code/EuryCodeMarketingHeader";

export function EuryCodeProductivity({ siteHeaders = false }: { siteHeaders?: boolean }) {
  const { euryCode } = useContent();
  const { productivity } = euryCode;

  return (
    <section id="productivity" className="relative overflow-hidden py-10 md:py-24 section-glow">
      <FloatingOrbs />
      <div className="relative mx-auto max-w-7xl px-6">
        {siteHeaders ? (
          <EuryCodeMarketingHeader
            label={productivity.label}
            lines={[
              productivity.title,
              <span key="accent" className="gradient-text-purple">{productivity.titleAccent}</span>,
            ]}
            subtitle={productivity.subtitle}
            centered
          />
        ) : (
          <SectionReveal className="mx-auto max-w-3xl text-center">
            <p className="label-accent label-accent-shimmer mb-4">{productivity.label}</p>
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              {productivity.title}{" "}
              <span className="gradient-text-purple">{productivity.titleAccent}</span>
            </h2>
            <p className="mt-4 text-lg text-muted">{productivity.subtitle}</p>
          </SectionReveal>
        )}

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {productivity.stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.08}>
              <div className="card p-8 text-center">
                <div className="text-3xl font-bold text-accent md:text-4xl">
                  <AnimatedCounter value={stat.value} />
                </div>
                <p className="mt-2 font-medium">{stat.label}</p>
                <p className="mt-2 text-sm text-muted">{stat.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.25}>
          <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-accent/30 bg-gradient-to-r from-accent/10 via-surface/60 to-accent-orange/10 p-8 text-center md:p-10">
            <p className="text-lg font-medium md:text-xl">{productivity.callout}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
