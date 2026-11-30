"use client";

import { useRef } from "react";
import { LiquidBlob } from "@/features/site/components/ui/LiquidBlob";
import { ChatCodeApartVisual } from "@/features/site/components/process/ChatCodeApartVisual";
import { ProductVisualEmbed } from "@/features/site/components/ProductVisualEmbed";
import { projects } from "@/features/site/data/projects";
import { useLocale } from "@/shared/components/LocaleProvider";
import { formatDisplayNumber } from "@/shared/lib/format-display-number";

const SUBS = ["ChatGPT Plus", "Claude Pro", "Gemini Advanced", "Cursor", "Copilot"];

function SubscriptionsVisual() {
  const locale = useLocale();
  const useBdt = true;
  const caption = useBdt
    ? locale === "bn"
      ? "একাধিক বিদেশি সাবস্ক্রিপশন"
      : "Multiple foreign subscriptions"
    : "Multiple USD subscriptions";
  const price = useBdt
    ? `৳${formatDisplayNumber(2000, locale)}+/${locale === "bn" ? "মাস" : "mo"}`
    : "$20+/mo";

  return (
    <div className="flex min-h-[min(280px,36vh)] flex-col items-center justify-center gap-3 p-4 md:min-h-[min(360px,44vh)] md:gap-4 md:p-8">
      <p className="label-mono text-center text-[12px] text-dark-muted">{caption}</p>
      <div className="grid w-full max-w-md gap-3">
        {SUBS.map((name, i) => (
          <div
            key={name}
            className="flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.06] px-5 py-4"
            style={{ opacity: 1 - i * 0.08 }}
          >
            <span className="text-[15px] font-medium text-dark-text">{name}</span>
            <span className="font-mono text-[13px] text-accent">{price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LiveProductVisual({ slug }: { slug: "eury-ai" | "model-compare" }) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) return null;
  return (
    <ProductVisualEmbed
      project={project}
      className="rounded-[20px] border border-white/12 bg-[#0a0a0b]"
    />
  );
}

const STAGE_BODIES = [
  <SubscriptionsVisual key="subs" />,
  <ChatCodeApartVisual key="split" />,
  <LiveProductVisual key="compare" slug="model-compare" />,
  <LiveProductVisual key="workspace" slug="eury-ai" />,
] as const;

export function ProcessStagePanel({ active, label, step }: { active: number; label: string; step: string }) {
  const phase = useRef(0);
  phase.current = active * 1.4;

  const showLive = active >= 2;

  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-[24px] md:rounded-[28px]">
        <LiquidBlob
          className="-inset-[5%] opacity-80"
          tone="none"
          seed={1.4 + active * 0.2}
          amp={0.065}
          phaseRef={phase}
          speed={0.2}
        />
        <div className="glass-panel-dark relative overflow-hidden">
          <div className="dot-grid absolute inset-0 opacity-35" aria-hidden />
          <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-5 py-4 md:px-6">
            <span className="label-mono text-[11px] text-dark-muted">{label}</span>
            <span className="label-mono text-[11px] text-accent">{step} / 04</span>
          </div>
          <div className="relative z-10 min-h-[min(280px,36vh)] p-2.5 md:min-h-[min(360px,44vh)] md:p-3">
            {STAGE_BODIES.map((body, i) => (
              <div
                key={i}
                className={`transition-opacity duration-500 ease-out ${i === active ? "relative opacity-100" : "pointer-events-none absolute inset-2.5 opacity-0 md:inset-3"}`}
                aria-hidden={i !== active}
              >
                {body}
              </div>
            ))}
          </div>
          <div className="relative z-10 flex gap-1.5 px-4 pb-4 pt-1.5 md:px-5 md:pb-4" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-accent" : "bg-white/10"}`}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="label-mono mt-4 flex items-center gap-2.5 text-[11px] text-dark-muted">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
        <span className="font-medium text-dark-text">{showLive ? "Live product" : "The problem"}</span>
        <span aria-hidden>·</span>
        <span className="truncate text-dark-text">{label}</span>
      </p>
    </div>
  );
}
