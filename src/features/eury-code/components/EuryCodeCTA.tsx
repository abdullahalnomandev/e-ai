"use client";

import { useContent } from "@/shared/components/LocaleProvider";
import { FadeIn } from "@/shared/components/ui/FadeIn";
import { FloatingOrbs } from "@/shared/components/ui/FloatingOrbs";
import { Magnetic } from "@/shared/components/ui/Magnetic";
import { SiteDarkCtaSection } from "@/features/site/components/SiteDarkCtaSection";
import { PillButton } from "@/features/site/components/ui/Button";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { EuryCodeDownloadButton } from "./EuryCodeDownloadButton";

export function EuryCodeCTA({
  whenUnavailable = "register",
  siteHeaders = false,
}: {
  whenUnavailable?: "register" | "download";
  siteHeaders?: boolean;
}) {
  const { euryCode } = useContent();
  const { cta, download } = euryCode;
  const { sections } = useSiteCopy();

  if (siteHeaders) {
    const titleParts = cta.title.trim().split(/\s+/);
    const splitAt = Math.max(2, Math.ceil(titleParts.length / 2));
    const line1 = titleParts.slice(0, splitAt).join(" ");
    const line2 = titleParts.slice(splitAt).join(" ");

    return (
      <SiteDarkCtaSection
        id="cta"
        kicker={sections.contact.label}
        headlineLines={[
          line1,
          line2 ? <span key="accent" className="text-dark-muted">{line2}</span> : null,
        ].filter(Boolean)}
        description={cta.subtitle}
        showLiquidEdge
        trackCtaProgress
        footer={<p className="font-mono text-[13px] text-dark-muted">{cta.note}</p>}
      >
        <PillButton href="#download" label={download.navCta} tone="glass" size="lg" />
      </SiteDarkCtaSection>
    );
  }

  return (
    <section id="cta" className="relative overflow-hidden py-10 md:py-24">
      <FloatingOrbs />
      <div className="relative mx-auto max-w-4xl px-6">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/10 via-surface/80 to-accent-orange/5 p-10 text-center md:p-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent-orange/10 blur-3xl" />

            <h2 className="relative text-3xl font-bold tracking-tight md:text-4xl">{cta.title}</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-muted">{cta.subtitle}</p>

            <div className="relative mt-8 flex justify-center">
              <Magnetic>
                <EuryCodeDownloadButton whenUnavailable={whenUnavailable} className="py-2 px-8" />
              </Magnetic>
            </div>

            <p className="relative mt-4 text-xs text-muted">{cta.note}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
