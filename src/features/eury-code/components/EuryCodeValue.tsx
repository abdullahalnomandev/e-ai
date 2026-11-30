"use client";

import { Check, Wallet } from "lucide-react";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import { FadeIn } from "@/shared/components/ui/FadeIn";
import { FloatingOrbs } from "@/shared/components/ui/FloatingOrbs";
import { SectionReveal } from "@/shared/components/ui/SectionReveal";
import { EuryCodeValueShowcase } from "@/features/site/eury-code/EuryCodeValueShowcase";

export function EuryCodeValue({ siteHeaders = false }: { siteHeaders?: boolean }) {
  const { euryCode } = useContent();
  const { value, cta } = euryCode;
  const localizedPath = useLocalizedPath();

  if (siteHeaders) {
    return (
      <section
        id="value"
        data-nav-theme="light"
        className="relative scroll-mt-20 overflow-hidden bg-paper-2 pb-24 pt-20 md:pb-36 md:pt-28"
      >
        <div className="container-site">
          <EuryCodeValueShowcase
            label={value.label}
            title={value.title}
            titleAccent={value.titleAccent}
            subtitle={value.subtitle}
            pricing={value.pricing}
            points={value.points}
            compareGlobal={value.compareGlobal}
            compareGlobalPrice={value.compareGlobalPrice}
            compareEury={value.compareEury}
            downloadHref={`${localizedPath("/eury-code")}#download`}
            downloadLabel={cta.button}
          />
        </div>
      </section>
    );
  }

  return (
    <section id="value" className="relative overflow-hidden py-10 md:py-24">
      <FloatingOrbs />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionReveal className="mx-auto max-w-3xl text-center">
          <p className="label-accent label-accent-shimmer mb-4">{value.label}</p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            {value.title}{" "}
            <span className="gradient-text-purple">{value.titleAccent}</span>
          </h2>
          <p className="mt-4 text-lg text-muted">{value.subtitle}</p>
        </SectionReveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <FadeIn>
            <div className="card h-full p-8 md:p-10">
              <div className="inline-flex rounded-xl bg-accent-orange/10 p-3 text-accent-orange">
                <Wallet size={22} />
              </div>
              <h3 className="mt-5 text-2xl font-bold">{value.pricing.title}</h3>
              <p className="mt-2 text-muted">{value.pricing.description}</p>
              <div className="mt-6 text-4xl font-bold gradient-text-purple">{value.pricing.price}</div>
              <p className="mt-1 text-sm text-muted">{value.pricing.caption}</p>
              <ul className="mt-8 space-y-3">
                {value.pricing.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex h-full flex-col gap-4">
              {value.points.map((point) => (
                <div
                  key={point.title}
                  className="rounded-2xl border border-theme bg-surface/60 p-6 transition-colors hover:border-accent/30"
                >
                  <h4 className="font-semibold">{point.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{point.description}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
