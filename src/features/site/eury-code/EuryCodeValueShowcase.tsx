"use client";

import { useRef } from "react";
import { Check, Wallet } from "lucide-react";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { PillButton } from "@/features/site/components/ui/Button";

type ValuePoint = { title: string; description: string };

type Pricing = {
  title: string;
  description: string;
  price: string;
  caption: string;
  includes: string[];
};

type Props = {
  label: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  pricing: Pricing;
  points: ValuePoint[];
  compareGlobal: string;
  compareGlobalPrice: string;
  compareEury: string;
  downloadHref: string;
  downloadLabel: string;
};

export function EuryCodeValueShowcase({
  label,
  title,
  titleAccent,
  subtitle,
  pricing,
  points,
  compareGlobal,
  compareGlobalPrice,
  compareEury,
  downloadHref,
  downloadLabel,
}: Props) {
  const ticketRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />

      <div className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal kind="drift">
            <p className="label-mono mb-5 flex items-center gap-3 text-accent">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {label}
            </p>
          </Reveal>
          <MaskLines
            className="heading text-[40px] leading-[0.98] tracking-[-0.04em] text-ink sm:text-[48px] md:text-[56px]"
            lines={[title, <span key="a" className="gradient-text-purple">{titleAccent}</span>]}
          />
          <Reveal kind="blur" delay={0.08} className="mt-5">
            <p className="max-w-md text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{subtitle}</p>
          </Reveal>

          <Reveal kind="rise" delay={0.14} className="mt-10 space-y-5">
            <div>
              <div className="mb-2 flex items-baseline justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  {compareGlobal}
                </span>
                <span className="label-mono text-[12px] text-ink-muted">{compareGlobalPrice}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-ink/10">
                <span className="block h-full w-[92%] rounded-full bg-ink/25" />
              </div>
            </div>
            <div>
              <div className="mb-2 flex items-baseline justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                  {compareEury}
                </span>
                <span className="label-mono text-[12px] font-medium text-accent">{pricing.price}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-accent/15">
                <span className="block h-full w-[28%] rounded-full bg-accent shadow-[0_0_12px_rgba(49,91,255,0.45)]" />
              </div>
            </div>
          </Reveal>

          <ul className="mt-10 space-y-4 border-t border-light-border pt-8">
            {points.map((point, i) => (
              <Reveal key={point.title} kind="drift" delay={0.06 * i}>
                <li className="flex gap-4">
                  <span
                    className="label-mono mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-light-border bg-paper-2 text-[11px] text-ink-muted"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="heading text-[16px] text-ink">{point.title}</h4>
                    <p className="mt-1 text-[14px] leading-relaxed text-ink-muted">{point.description}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 lg:pt-4">
          <Reveal kind="depth">
            <div
              ref={ticketRef}
              className="relative rotate-[0.6deg] rounded-[28px] border border-light-border bg-white/90 p-1 shadow-[0_40px_90px_-48px_rgba(17,19,24,0.35)] transition-transform duration-500 hover:rotate-0"
            >
              <div className="overflow-hidden rounded-[24px] border border-dashed border-ink/10 bg-paper">
                <div className="flex items-center justify-between gap-4 border-b border-dashed border-ink/10 bg-accent/[0.06] px-6 py-4 md:px-8">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent">
                      <Wallet size={20} />
                    </span>
                    <div>
                      <p className="label-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">Plan</p>
                      <h3 className="heading text-[18px] text-ink md:text-[20px]">{pricing.title}</h3>
                    </div>
                  </div>
                  <p className="heading text-right text-[28px] tracking-[-0.04em] gradient-text-purple md:text-[34px]">
                    {pricing.price}
                  </p>
                </div>

                <div className="px-6 py-6 md:px-8 md:py-7">
                  <p className="text-[15px] text-ink-muted">{pricing.description}</p>
                  <p className="mt-2 font-mono text-[11px] text-ink-muted">{pricing.caption}</p>

                  <div className="mt-8 grid gap-2 sm:grid-cols-2">
                    {pricing.includes.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-light-border bg-paper-2/80 px-3 py-2.5"
                      >
                        <Check size={14} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                        <span className="text-[12px] leading-snug text-ink md:text-[13px]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative border-t border-dashed border-ink/10 px-6 py-5 md:px-8">
                  <div
                    className="pointer-events-none absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-paper-2"
                    aria-hidden
                  />
                  <div
                    className="pointer-events-none absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-paper-2"
                    aria-hidden
                  />
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="label-mono text-[11px] text-ink-muted">Eury Desktop · models</p>
                    <PillButton href={downloadHref} label={downloadLabel} tone="solid" size="md" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
