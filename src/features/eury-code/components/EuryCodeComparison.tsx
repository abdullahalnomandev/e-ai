"use client";

import { Check } from "lucide-react";
import { useContent } from "@/shared/components/LocaleProvider";
import { FadeIn } from "@/shared/components/ui/FadeIn";
import { FloatingOrbs } from "@/shared/components/ui/FloatingOrbs";
import { SectionReveal } from "@/shared/components/ui/SectionReveal";

export function EuryCodeComparison() {
  const { euryCode } = useContent();
  const { comparison } = euryCode;

  return (
    <section id="compare" className="relative overflow-hidden py-10 md:py-24 section-glow">
      <FloatingOrbs />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionReveal className="mx-auto max-w-3xl text-center">
          <p className="label-accent label-accent-shimmer mb-4">{comparison.label}</p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            {comparison.title}{" "}
            <span className="gradient-text-purple">{comparison.titleAccent}</span>
          </h2>
          <p className="mt-4 text-muted">{comparison.subtitle}</p>
        </SectionReveal>

        <FadeIn delay={0.15} className="mt-16">
          <div className="overflow-x-auto rounded-2xl border border-theme">
            <div className="min-w-[640px]">
              <div className="grid grid-cols-4 border-b border-theme bg-surface px-4 py-4 text-sm font-semibold sm:px-6">
                <div className="text-muted">{comparison.columns.feature}</div>
                <div className="text-center text-muted">{comparison.columns.cursor}</div>
                <div className="text-center text-muted">{comparison.columns.claudeCode}</div>
                <div className="text-center text-accent">{comparison.columns.us}</div>
              </div>
              {comparison.rows.map((row, i) => (
                <div
                  key={row.label}
                  className={`grid grid-cols-4 items-center px-4 py-5 text-sm transition-colors hover:bg-surface/40 sm:px-6 ${i !== comparison.rows.length - 1 ? "border-b border-theme" : ""
                    }`}
                >
                  <div className="pr-3 font-medium">{row.label}</div>
                  <div className="text-center text-muted">{row.cursor}</div>
                  <div className="text-center text-muted">{row.claudeCode}</div>
                  <div className="flex items-center justify-center gap-2 text-foreground">
                    <Check size={14} className="shrink-0 text-accent" />
                    <span className="text-center font-medium">{row.us}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}