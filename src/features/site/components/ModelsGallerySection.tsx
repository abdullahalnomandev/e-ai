"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Sparkles } from "lucide-react";
import { useContent } from "@/shared/components/LocaleProvider";
import type { Messages } from "@/locales/types";
import { LiquidBlob } from "@/features/site/components/ui/LiquidBlob";
import { LiquidEdge } from "@/features/site/components/ui/LiquidEdge";
import { motionStore } from "@/features/site/lib/motion";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { useReducedMotion } from "@/shared/hooks/useReducedMotion";

const TAGS: Record<string, string[]> = {
  GPT: ["Reasoning", "Writing", "Code"],
  Claude: ["Long context", "Analysis", "Careful drafts"],
  Gemini: ["Multimodal", "Research", "Documents"],
  DeepSeek: ["Technical", "Value", "Debugging"],
  Grok: ["Fast answers", "Brainstorm", "Explore"],
  "50+ models": ["50+ models", "New additions", "One subscription"],
  "৫০+ মডেল": ["৫০+ মডেল", "নতুন যোগ", "এক সাবস্ক্রিপশন"],
};

function ModelRowTitle({ name, open }: { name: string; open: boolean }) {
  return (
    <span className="site-models-row-title flex min-w-0 flex-1 items-baseline">
      <span
        className={`site-accordion-title heading truncate font-semibold tracking-[-0.035em] ${open
          ? "is-open text-[26px] leading-[1.06] text-ink md:text-[36px] lg:text-[40px]"
          : "text-[18px] leading-tight text-ink/90 group-hover:text-ink md:text-[21px]"
          }`}
      >
        {name}
      </span>
    </span>
  );
}

/** Provider name (OpenAI, Anthropic…); the "50+ models" catch-all row keeps its own label. */
function modelDisplayName(model: Messages["models"][number]) {
  return /^(50|৫০)\+/.test(model.name) ? model.name : model.provider;
}

function modelColor(model: Messages["models"][number], demoChats: Messages["demoChats"]) {
  const hit = demoChats.find((c) => c.model === model.name);
  return hit?.color ?? "#315bff";
}

export function ModelThreadPreview({
  model,
  color,
  demoChats,
  accentTone = "model",
}: {
  model: Messages["models"][number];
  color: string;
  demoChats: Messages["demoChats"];
  /** Use site `--accent` instead of per-model demo colors (e.g. provider marketing pages). */
  accentTone?: "model" | "theme";
}) {
  const useThemeAccent = accentTone === "theme";
  const reduced = useReducedMotion();
  const chat = demoChats.find((c) => c.model === model.name);
  const prompt = chat?.prompt ?? `Switch to ${model.name} for this task.`;
  const response = chat?.response ?? model.description;
  const [typed, setTyped] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    if (reduced) {
      setTyped(response);
      setTyping(false);
      return;
    }

    setTyped("");
    setTyping(true);
    let charTimer: ReturnType<typeof setInterval> | undefined;
    const startTimer = window.setTimeout(() => {
      let i = 0;
      charTimer = setInterval(() => {
        i += 1;
        setTyped(response.slice(0, i));
        if (i >= response.length) {
          if (charTimer) clearInterval(charTimer);
          setTyping(false);
        }
      }, 18);
    }, 320);

    return () => {
      clearTimeout(startTimer);
      if (charTimer) clearInterval(charTimer);
    };
  }, [model.name, response, reduced]);

  return (
    <div className="site-models-thread-preview overflow-hidden rounded-[20px] border border-light-border bg-white/95 shadow-[0_28px_64px_-44px_rgba(17,19,24,0.35)] backdrop-blur-sm">
      <div className="flex items-center gap-2.5 border-b border-light-border bg-paper/90 px-5 py-3.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden />
        <span className="ml-2 truncate font-mono text-[12px] text-ink-muted md:text-[13px]">eury — thread</span>
        <span
          className={`ml-auto rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${useThemeAccent ? "border-accent/30 bg-accent/10 text-accent" : ""
            }`}
          style={
            useThemeAccent
              ? undefined
              : { borderColor: `${color}55`, background: `${color}14`, color }
          }
        >
          {modelDisplayName(model)}
        </span>
      </div>
      <div className="flex min-h-[280px] flex-col gap-4 p-5 md:min-h-[320px] md:gap-5 md:p-6">
        <div className="rounded-2xl border border-light-border bg-paper-2/90 px-4 py-3.5 text-[15px] leading-relaxed text-ink-muted md:text-[16px]">
          {prompt}
        </div>
        <div className="flex gap-3">
          <Sparkles
            size={18}
            className={`mt-1 shrink-0 ${useThemeAccent ? "text-accent" : ""}`}
            style={useThemeAccent ? undefined : { color }}
            aria-hidden
          />
          <p className="site-models-thread-typewriter min-h-[4.5rem] text-[15px] leading-[1.65] text-ink/90 md:text-[17px] md:leading-[1.7]">
            <span aria-live="polite">{typed}</span>
            {typing && typed.length === 0 ? (
              <span className="inline-flex items-center gap-1 text-ink-muted">
                <span className="typing-dot" style={{ animationDelay: "0ms" }} />
                <span className="typing-dot" style={{ animationDelay: "150ms" }} />
                <span className="typing-dot" style={{ animationDelay: "300ms" }} />
              </span>
            ) : null}
            {typing && typed.length > 0 ? <span className="typing-cursor" /> : null}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ModelsGallerySection() {
  const { models, demoChats } = useContent();
  const { sections, product } = useSiteCopy();
  const [active, setActive] = useState<number | null>(0);
  const [preview, setPreview] = useState<number | null>(null);
  const phase = useRef(0);
  const listRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastStageRef = useRef(0);

  const stageIndex = active ?? preview ?? lastStageRef.current;
  const stageModel = models[stageIndex] ?? models[0];
  const stageColor = useMemo(() => modelColor(stageModel, demoChats), [stageModel, demoChats]);

  const pick = (index: number) => {
    setActive((prev) => {
      const next = prev === index ? null : index;
      if (next !== null) lastStageRef.current = next;
      return next;
    });
    window.requestAnimationFrame(() => {
      (window as Window & { __lenis?: { resize: () => void } }).__lenis?.resize();
    });
  };

  useEffect(() => {
    const tween = gsap.to(phase, {
      current: stageIndex * 1.4,
      duration: motionStore.reduced ? 0 : 1.2,
      ease: "power3.inOut",
    });
    return () => {
      tween.kill();
    };
  }, [stageIndex]);

  useEffect(() => {
    const place = () => {
      const glow = glowRef.current;
      const open = active ?? preview;
      if (!glow) return;
      if (open === null) {
        glow.style.opacity = "0";
        return;
      }
      const row = rowRefs.current[open];
      if (!row) return;
      glow.style.opacity = "1";
      glow.style.background = `radial-gradient(50% 45% at 30% 50%, color-mix(in srgb, ${stageColor} 22%, transparent), transparent 72%)`;
      glow.style.transform = `translate3d(0, ${row.offsetTop + row.offsetHeight / 2}px, 0)`;
    };
    place();
    const t = window.setTimeout(place, 400);
    return () => window.clearTimeout(t);
  }, [active, preview, stageColor, stageIndex]);

  return (
    <section
      id="models-gallery"
      data-nav-theme="light"
      data-scroll-align="flush"
      className="relative overflow-hidden bg-paper-2 pb-24 pt-[var(--site-nav-clearance)] md:pb-36"
      aria-labelledby="models-gallery-heading"
    >
      <div className="container-site">
        <div className="mb-12 md:mb-16 lg:mb-20">
          <Reveal kind="drift">
            <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {sections.models.label}
            </p>
          </Reveal>
          <div id="models-gallery-heading">
            <MaskLines
              className="heading max-w-4xl text-[44px] leading-[0.96] tracking-[-0.045em] text-ink sm:text-[64px] md:text-[84px]"
              lines={[
                product.headlines.modelsGallery.primary,
                <span key="w" className="text-ink-muted">{product.headlines.modelsGallery.accent}</span>,
              ]}
            />
          </div>
          <Reveal kind="blur" delay={0.1} className="mt-6 max-w-xl">
            <p className="text-[16px] text-ink-muted md:text-[17px]">{sections.models.description}</p>
          </Reveal>
        </div>

        <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
          <div ref={listRef} className="relative lg:col-span-7" onMouseLeave={() => setPreview(null)}>
            <div
              ref={glowRef}
              className="pointer-events-none absolute -left-[20%] top-0 h-[380px] w-[140%] -translate-y-1/2 opacity-0 transition-opacity duration-700"
              style={{ marginTop: -190 }}
              aria-hidden
            />
            <div className="border-t border-light-border">
              {models.map((model, i) => {
                const open = active === i;
                const distance = active === null ? 2 : Math.abs(i - active);
                const dim = open ? 1 : preview === i ? 0.94 : Math.max(0.55, 0.8 - distance * 0.07);
                const color = modelColor(model, demoChats);
                return (
                  <div
                    key={`${model.name}-${model.provider}`}
                    ref={(el) => {
                      rowRefs.current[i] = el;
                    }}
                    className="relative border-b border-light-border"
                  >
                    {open && (
                      <span
                        className="absolute -left-px bottom-0 top-0 w-[2px] origin-top animate-[grow_0.7s_cubic-bezier(0.16,1,0.3,1)]"
                        style={{ background: color }}
                        aria-hidden
                      />
                    )}
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => pick(i)}
                      onMouseEnter={() => setPreview(i)}
                      onFocus={() => setPreview(i)}
                      onBlur={() => setPreview(null)}
                      className={`group flex w-full items-center gap-3 pl-3 text-left transition-[padding,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:gap-5 md:pl-5 ${open ? "pb-2.5 pt-6 md:pt-7" : "py-3.5 md:py-4"
                        }`}
                      style={{ opacity: dim }}
                    >
                      <span
                        className="label-mono w-8 shrink-0 tabular-nums text-[11px] transition-colors md:text-[12px]"
                        style={{ color: open ? color : undefined }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <ModelRowTitle name={modelDisplayName(model)} open={open} />
                      <span
                        className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 md:h-8 md:w-8 ${open ? "rotate-45 text-white" : "border-light-border bg-white/50 text-ink shadow-[0_1px_0_rgba(17,19,24,0.04)]"
                          }`}
                        style={open ? { borderColor: color, background: color } : undefined}
                        aria-hidden
                      >
                        <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                          <path d="M6 1v10M1 6h10" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>

                    <div className="expand" data-open={open ? "true" : "false"} inert={open ? undefined : true}>
                      <div>
                        <div className="pb-5 pl-[60px] pr-4 md:pl-[84px] md:pr-8">
                          <p className="max-w-[560px] text-[15px] leading-[1.7] text-ink-muted md:text-[16px]">
                            {model.description}
                          </p>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {(model.modelNames?.length
                              ? model.modelNames
                              : TAGS[model.name] ?? [model.provider]
                            ).map((cap, c) => (
                              <li
                                key={cap}
                                className="rounded-full border border-light-border bg-white/70 px-3 py-1.5 text-[13px] text-ink transition-all duration-700"
                                style={{
                                  transitionDelay: open ? `${160 + c * 60}ms` : "0ms",
                                  opacity: open ? 1 : 0,
                                  transform: open ? "none" : "translateY(8px)",
                                }}
                              >
                                {cap}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 xl:col-span-5">
            <div className="lg:sticky lg:top-20 xl:top-24">
              <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
                <LiquidBlob
                  className="-inset-[10%] hidden lg:block"
                  tone="light"
                  seed={4.6}
                  amp={0.065}
                  phaseRef={phase}
                  speed={0.2}
                  rim={false}
                />
                <div
                  key={`thread-${stageModel.name}`}
                  className={`site-models-stage-swap relative transition-opacity duration-500 ${active === null && preview === null ? "opacity-80" : "opacity-100"}`}
                >
                  <div className="rotate-[0.55deg] rounded-[26px] border border-light-border/80 bg-white/40 p-1.5 shadow-[0_40px_100px_-42px_rgba(17,19,24,0.4)] transition-transform duration-500 hover:rotate-0 lg:rotate-[0.65deg]">
                    <ModelThreadPreview model={stageModel} color={stageColor} demoChats={demoChats} />
                  </div>
                </div>
                {/* <p className="mt-5 hidden items-center gap-2.5 text-[13px] text-ink-muted lg:flex">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: stageColor }} aria-hidden />
                  <span className="heading text-[15px] font-semibold tracking-[-0.02em] text-ink">{stageModel.name}</span>
                </p> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
