"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowIcon } from "@/features/site/components/ui/Button";
import { LiquidBlob } from "@/features/site/components/ui/LiquidBlob";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import type { ServiceItem } from "@/features/site/data/services";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { motionStore } from "@/features/site/lib/motion";
import { useLocalizedPath } from "@/shared/components/LocaleProvider";

const DIAGRAMS: Record<ServiceItem["icon"], string[]> = {
  ai: ["Prompt", "Model", "RAG", "Output"],
  web: ["Client", "API", "Services", "Database"],
  mobile: ["App", "API", "Sync", "Store"],
  design: ["Research", "Wire", "System", "UI"],
  qa: ["Trigger", "Workflow", "Systems", "Notify"],
  cloud: ["Build", "Container", "Deploy", "Monitor"],
  team: ["Brief", "Sprint", "Review", "Ship"],
};

/** Node layouts rotate between services so the diagram visibly re-forms. */
const LAYOUTS: [number, number][][] = [
  [[20, 20], [72, 34], [30, 62], [76, 82]],
  [[16, 30], [50, 16], [82, 42], [48, 80]],
  [[24, 16], [24, 50], [74, 50], [74, 84]],
  [[18, 74], [40, 28], [66, 70], [84, 22]],
];

/** Model → side-by-side compare → review the winner. */
const MODEL_COMPARE_LAYOUT: [number, number][] = [
  [18, 50],
  [50, 44],
  [82, 50],
];

const MODEL_COMPARE_TITLES = new Set(["Model Compare", "মডেল তুলনা"]);

/** Direct prompt → Eury cloud or Ollama local → reply. */
const INFERENCE_BACKEND_LAYOUT: [number, number][] = [
  [50, 16],
  [26, 46],
  [74, 46],
  [50, 84],
];

const INFERENCE_BACKEND_TITLES = new Set(["Inference Backends"]);

/** Account → plan → credits → all products (top to bottom). */
const ONE_ACCOUNT_LAYOUT: [number, number][] = [
  [50, 14],
  [50, 36],
  [50, 58],
  [50, 82],
];

const ONE_ACCOUNT_TITLES = new Set(["One Account", "এক অ্যাকাউন্ট"]);

function isModelCompareService(title: string) {
  return MODEL_COMPARE_TITLES.has(title);
}

function isInferenceBackendService(title: string) {
  return INFERENCE_BACKEND_TITLES.has(title);
}

function isOneAccountService(title: string) {
  return ONE_ACCOUNT_TITLES.has(title);
}

function flowLayoutFor(service: ServiceItem, index: number): [number, number][] {
  if (isModelCompareService(service.title)) return MODEL_COMPARE_LAYOUT;
  if (isInferenceBackendService(service.title)) return INFERENCE_BACKEND_LAYOUT;
  if (isOneAccountService(service.title)) return ONE_ACCOUNT_LAYOUT;
  return LAYOUTS[index % LAYOUTS.length];
}

function curveThrough(pts: [number, number][]) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const my = (y0 + y1) / 2;
    d += ` C${x0},${my} ${x1},${my} ${x1},${y1}`;
  }
  return d;
}

function ServiceFlow({
  service,
  index,
  compact = false,
}: {
  service: ServiceItem;
  index: number;
  compact?: boolean;
}) {
  const nodes =
    service.flowNodes.length >= 4
      ? service.flowNodes.slice(0, 4)
      : service.flowNodes.length > 0
        ? service.flowNodes
        : DIAGRAMS[service.icon];
  const pts = flowLayoutFor(service, index);
  const layoutPts = isModelCompareService(service.title) ? pts.slice(0, nodes.length) : pts;
  const d = curveThrough(layoutPts);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || motionStore.reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-flow-path]",
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 1.1, ease: "power3.inOut" }
      );
      gsap.fromTo(
        "[data-flow-node]",
        { opacity: 0, scale: 0.7, filter: "blur(6px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.7,
          ease: "expo.out",
          stagger: 0.14,
          delay: 0.1,
          clearProps: "filter",
        }
      );
    }, el);
    return () => ctx.revert();
  }, [index, service.id]);

  return (
    <div ref={ref} className="relative aspect-square w-full" aria-hidden>
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100">
        <path d={d} fill="none" stroke="rgba(17,19,24,0.12)" strokeWidth="0.3" strokeDasharray="0.8 1.2" />
        <path
          data-flow-path
          d={d}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="0.45"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
        />
        {!compact && (
          <circle r="0.9" fill="var(--accent)">
            <animateMotion dur="3.4s" repeatCount="indefinite" path={d} />
          </circle>
        )}
      </svg>
      {nodes.map((n, i) => (
        <span
          key={`${service.id}-${n}`}
          data-flow-node
          className="glass-panel-light absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-3.5 py-1.5 font-mono text-[12px] text-ink md:text-[13px]"
          style={{ left: `${layoutPts[i][0]}%`, top: `${layoutPts[i][1]}%` }}
        >
          <span className="mr-2 text-accent">{String(i + 1).padStart(2, "0")}</span>
          {n}
        </span>
      ))}
    </div>
  );
}

function ServiceStageMedia({
  service,
  index,
  compact = false,
}: {
  service: ServiceItem;
  index: number;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "w-full" : "service-stage-flow-inner w-full"}>
      <ServiceFlow service={service} index={index} compact={compact} />
    </div>
  );
}

function ServiceStageCaption({ title, flowLabel }: { title: string; flowLabel: string }) {
  return (
    <p className="label-mono mt-4 flex items-center gap-2.5 text-[11px] text-ink-muted">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
      <span className="font-medium text-ink">{flowLabel}</span>
      <span aria-hidden>·</span>
      <span className="truncate text-ink">{title}</span>
    </p>
  );
}

export function ServicesSection() {
  const { services, sections, hero, product } = useSiteCopy();
  const localizedPath = useLocalizedPath();
  const loginPath = localizedPath("/login");
  const [active, setActive] = useState<number | null>(0);
  const [preview, setPreview] = useState<number | null>(null);
  const phase = useRef(0);
  const listRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastStageRef = useRef(0);

  const stageIndex = active ?? preview ?? lastStageRef.current;

  const pickService = (index: number) => {
    setActive((prev) => {
      const next = prev === index ? null : index;
      if (next !== null) lastStageRef.current = next;
      return next;
    });
    window.requestAnimationFrame(() => {
      const lenis = (window as Window & { __lenis?: { resize: () => void } }).__lenis;
      lenis?.resize();
    });
  };

  useEffect(() => {
    const tween = gsap.to(phase, {
      current: stageIndex * 1.7,
      duration: motionStore.reduced ? 0 : 1.4,
      ease: "power3.inOut",
    });
    return () => {
      tween.kill();
    };
  }, [stageIndex]);

  useEffect(() => {
    const place = () => {
      const glow = glowRef.current;
      if (!glow) return;
      if (active === null) {
        glow.style.opacity = "0";
        return;
      }
      const row = rowRefs.current[active];
      if (!row) return;
      glow.style.opacity = "1";
      glow.style.transform = `translate3d(0, ${row.offsetTop + row.offsetHeight / 2}px, 0)`;
    };
    place();
    const t = window.setTimeout(place, 650);
    return () => window.clearTimeout(t);
  }, [active]);

  return (
    <section id="eury-flow" data-nav-theme="light" className="relative scroll-mt-20 bg-paper pb-24 pt-14 md:pb-36 md:pt-16">
      <div className="container-site">
        <div className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal kind="drift">
              <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
                <span className="h-px w-8 bg-accent" aria-hidden />
                {sections.euryFlow.label}
              </p>
            </Reveal>
            <MaskLines
              className="services-display-title heading text-[52px] leading-[0.95] tracking-[-0.045em] text-ink sm:text-[72px] md:text-[96px] lg:text-[112px]"
              lineWrapClassName="mask-line-wrap block overflow-hidden pb-[0.1em] -mb-[0.1em]"
              lines={[
                product.headlines.features.primary,
                <span key="w" className="text-ink-muted">{product.headlines.features.accent}</span>,
              ]}
            />
          </div>
          <Reveal kind="blur" delay={0.2} className="lg:col-span-5 lg:pb-3">
            <p className="heading mb-4 max-w-md font-bold text-[17px] leading-snug text-ink md:mb-5 md:text-[19px] lg:text-[21px]">
              {sections.euryFlow.title}
            </p>
            <div className="max-w-md space-y-4 text-[16px] leading-[1.65] text-ink-muted md:text-[17px] md:leading-[1.7]">
              {sections.euryFlow.description.split("\n\n").map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
          <div ref={listRef} className="relative lg:col-span-7" onMouseLeave={() => setPreview(null)}>
            <div
              ref={glowRef}
              className="pointer-events-none absolute -left-[20%] top-0 h-[420px] w-[140%] -translate-y-1/2 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                background: "radial-gradient(50% 45% at 30% 50%, rgba(49,91,255,0.09), transparent 70%)",
                marginTop: -210,
              }}
              aria-hidden
            />
            <div className="border-t border-light-border">
              {services.map((service, i) => {
                const open = active === i;
                const distance = active === null ? 2 : Math.abs(i - active);
                const dim = open ? 1 : preview === i ? 0.95 : Math.max(0.58, 0.82 - distance * 0.06);
                return (
                  <div
                    key={service.id}
                    ref={(el) => {
                      rowRefs.current[i] = el;
                    }}
                    className="relative border-b border-light-border"
                  >
                    {open && (
                      <span className="absolute -left-px bottom-0 top-0 w-[2px] origin-top animate-[grow_0.7s_cubic-bezier(0.16,1,0.3,1)] bg-accent" aria-hidden />
                    )}
                    <button
                      type="button"
                      id={`svc-${service.id}`}
                      aria-expanded={open}
                      aria-controls={`svc-panel-${service.id}`}
                      onClick={() => pickService(i)}
                      onMouseEnter={() => setPreview(i)}
                      onFocus={() => setPreview(i)}
                      onBlur={() => setPreview(null)}
                      className={`group flex w-full items-baseline gap-4 pl-4 text-left transition-[padding,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:gap-6 md:pl-6 ${open ? "pb-2 pt-5" : "py-3 md:py-4"
                        }`}
                      style={{ opacity: dim }}
                    >
                      <span className={`label-mono w-7 shrink-0 transition-colors ${open ? "text-accent" : "text-ink-muted"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`site-accordion-title heading flex-1 text-ink ${open
                          ? "is-open text-[26px] leading-[1.05] md:text-[38px] lg:text-[44px]"
                          : "text-[18px] leading-snug text-ink/80 group-hover:text-ink md:text-[22px]"
                          }`}
                      >
                        {service.title}
                      </span>
                      <span
                        className={`relative ml-2 mt-1 grid h-8 w-8 shrink-0 place-items-center self-start rounded-full border transition-all duration-500 ${open ? "rotate-45 border-accent bg-accent text-white" : "border-light-border text-ink"
                          }`}
                        aria-hidden
                      >
                        <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                          <path d="M6 1v10M1 6h10" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>

                    <div
                      id={`svc-panel-${service.id}`}
                      role="region"
                      aria-labelledby={`svc-${service.id}`}
                      className="expand"
                      data-open={open ? "true" : "false"}
                      inert={open ? undefined : true}
                    >
                      <div>
                        <div className="pb-5 pl-[60px] pr-4 md:pl-[84px] md:pr-12">
                          <p className="max-w-[560px] text-[15px] leading-[1.7] text-ink-muted md:text-[16px]">
                            {service.description}
                          </p>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {service.capabilities.map((cap, c) => (
                              <li
                                key={cap}
                                className="rounded-full border border-light-border bg-white/60 px-3 py-1.5 text-[13px] text-ink transition-all duration-700"
                                style={{
                                  transitionDelay: open ? `${180 + c * 70}ms` : "0ms",
                                  opacity: open ? 1 : 0,
                                  transform: open ? "none" : "translateY(8px)",
                                }}
                              >
                                {cap}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-6 w-full lg:hidden">
                            {open && (
                              <>
                                <ServiceStageMedia service={service} index={i} compact />
                                <ServiceStageCaption title={service.title} flowLabel={product.flowCaption} />
                              </>
                            )}
                          </div>
                          <a
                            href={loginPath}
                            className="group mt-5 inline-flex items-center gap-2 text-[15px] font-medium text-ink"
                            tabIndex={open ? 0 : -1}
                          >
                            <span className="link-draw">{hero.primaryCta}</span>
                            <ArrowIcon className="text-accent" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-24 xl:top-28">
              <div className="relative">
                <LiquidBlob
                  className="-inset-[6%]"
                  tone="light"
                  seed={2.2}
                  amp={0.08}
                  phaseRef={phase}
                  speed={0.22}
                />
                <div
                  className={`relative service-stage-flow p-[10%] md:p-[12%] transition-opacity duration-500 ${active === null ? "opacity-55" : "opacity-100"}`}
                >
                  <ServiceStageMedia
                    key={services[stageIndex].id}
                    service={services[stageIndex]}
                    index={stageIndex}
                  />
                </div>
                <span
                  className="heading pointer-events-none absolute -bottom-4 right-2 text-[clamp(80px,12vw,128px)] leading-none tracking-[-0.06em] text-ink/[0.07]"
                  aria-hidden
                >
                  {String(stageIndex + 1).padStart(2, "0")}
                </span>
              </div>
              <ServiceStageCaption title={services[stageIndex].title} flowLabel={product.flowCaption} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
