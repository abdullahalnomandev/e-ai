"use client";

import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";

type SiteProductBandProps = {
  id: string;
  sectionClassName: string;
  label: string;
  title: string;
  titleAccent: string;
  description: string;
  bullets: string[];
  /** Optional bold closing line shown under the bullets. */
  tagline?: string;
  actions: ReactNode;
  footnote?: ReactNode;
  visual: ReactNode;
};

/** Renders "Title: description" with the title in bold; plain text otherwise. */
function BulletText({ text }: { text: string }) {
  const sep = text.indexOf(": ");
  if (sep <= 0) return <>{text}</>;
  return (
    <span>
      <strong className="font-semibold">{text.slice(0, sep + 1)}</strong>
      {text.slice(sep + 1)}
    </span>
  );
}

/** Homepage product reveal — matches VS Code / Eury Desktop band layout. */
export function SiteProductBand({
  id,
  sectionClassName,
  label,
  title,
  titleAccent,
  description,
  bullets,
  tagline,
  actions,
  footnote,
  visual,
}: SiteProductBandProps) {
  return (
    <section
      id={id}
      data-nav-theme="light"
      className={`${sectionClassName} relative scroll-mt-20 overflow-hidden pb-20 pt-14 md:pb-28 md:pt-20`}
    >
      <div className="container-site relative z-10">
        <div className="site-product-band grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <Reveal kind="drift">
              <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
                <span className="h-px w-8 bg-accent" aria-hidden />
                {label}
              </p>
              <MaskLines
                className="heading text-[36px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[48px] md:text-[56px]"
                lines={[
                  title,
                  <span key="accent" className="text-ink-muted">
                    {titleAccent}
                  </span>,
                ]}
              />
              <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-ink-muted md:text-[17px] lg:max-w-none">
                {description}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-8 space-y-3">
              {bullets.map((item) => (
                <p key={item} className="flex gap-3 text-[15px] text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <BulletText text={item} />
                </p>
              ))}
              {tagline ? <p className="pt-2 text-[15px] font-bold text-ink">{tagline}</p> : null}
            </Reveal>

            <Reveal delay={0.12} className="mt-10 flex flex-wrap gap-3">
              {actions}
            </Reveal>

            {footnote ? <div className="mt-6 text-[14px] text-ink-muted">{footnote}</div> : null}
          </div>

          <Reveal delay={0.06} className="w-full min-w-0">
            {visual}
          </Reveal>
        </div>
      </div>
    </section>
  );
}