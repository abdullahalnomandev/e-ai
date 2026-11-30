"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ExtensionHowItWorksPreview,
  type ExtensionHowScene,
} from "@/features/site/components/vscode/ExtensionHowItWorksPreview";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { clamp, getLenis, motionStore, scrollToTarget, smoothstep } from "@/features/site/lib/motion";
import { SITE_NAV_BAR_PX, SITE_PIN_FLOW_MQ, SITE_PIN_MQ } from "@/features/site/lib/sectionSpy";
import { usePinFitScale } from "@/features/site/lib/usePinFitScale";

gsap.registerPlugin(ScrollTrigger);

type Step = {
  step: string;
  title: string;
  description: string;
  features: string[];
};

const STATUS: string[] = [
  "Marketplace · install",
  "Your plan · shared credits",
  "Sidebar · multi-model",
  "Eury Desktop · optional",
];

const SCENES: ExtensionHowScene[] = ["install", "signin", "chat", "upgrade"];

export type HowItWorksStepPreviewProps = {
  stepIndex: number;
  className?: string;
};

type Props = {
  label: string;
  title: string;
  description: string;
  livePreview: string;
  scrollHint: string;
  steps: Step[];
  /** When set, replaces the default VS Code extension stage. */
  StepPreview?: ComponentType<HowItWorksStepPreviewProps>;
  /** Status chip text per active step (defaults to extension install flow). */
  statusForStep?: (stepIndex: number) => string;
};

function DefaultExtensionStepPreview({ stepIndex, className }: HowItWorksStepPreviewProps) {
  const scene = SCENES[clamp(stepIndex, 0, SCENES.length - 1)] ?? "chat";
  return <ExtensionHowItWorksPreview scene={scene} animated className={className} />;
}

function scrollProgressForIndex(i: number, n: number) {
  if (n <= 1) return 0;
  return clamp(i / (n - 1), 0, 1);
}

function mapStepProgress(progress: number, n: number) {
  if (n <= 1) return 0;
  const raw = progress * (n - 1);
  const seg = Math.min(Math.floor(raw), n - 2);
  return seg + smoothstep(0.22, 0.78, raw - seg);
}

export function ExtensionHowItWorksProcess({
  label,
  title,
  description,
  livePreview,
  scrollHint,
  steps,
  StepPreview = DefaultExtensionStepPreview,
  statusForStep,
}: Props) {
  const pinRef = useRef<HTMLDivElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const pos = useRef(0);
  const target = useRef(0);
  const spineFillRef = useRef<HTMLSpanElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const userLock = useRef(false);
  const lockTimer = useRef(0);
  const stepsHRef = useRef(0);
  const n = steps.length;
  usePinFitScale(pinRef, fitRef);

  const lockSpy = useCallback((ms: number) => {
    userLock.current = true;
    window.clearTimeout(lockTimer.current);
    lockTimer.current = window.setTimeout(() => {
      userLock.current = false;
    }, ms);
  }, []);

  const applyActive = useCallback((next: number) => {
    if (next === activeRef.current) return;
    activeRef.current = next;
    setActive(next);
  }, []);

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;

    const setFromProgress = (p: number) => {
      target.current = mapStepProgress(p, n);
    };

    if (motionStore.reduced) {
      activeRef.current = n - 1;
      target.current = n - 1;
      pos.current = n - 1;
      setActive(n - 1);
      return;
    }

    const mm = gsap.matchMedia();
    mm.add(
      {
        pinned: SITE_PIN_MQ,
        flow: SITE_PIN_FLOW_MQ,
      },
      (ctx) => {
        const pinned = !!ctx.conditions?.pinned;
        const st = ScrollTrigger.create({
          trigger: pin,
          start: pinned ? `top ${SITE_NAV_BAR_PX}px` : "top 70%",
          end: pinned ? `+=${Math.max(280, (n - 1) * 100 + 60)}` : "bottom 40%",
          pin: pinned,
          anticipatePin: pinned ? 1 : 0,
          scrub: pinned ? 0.45 : 0.65,
          onUpdate: (self) => setFromProgress(self.progress),
        });
        stRef.current = st;
        return () => {
          stRef.current = null;
          st.kill();
        };
      },
      pin,
    );

    const refresh = () => ScrollTrigger.refresh();
    const t1 = window.setTimeout(refresh, 80);
    const t2 = window.setTimeout(refresh, 450);

    return () => {
      mm.revert();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(lockTimer.current);
    };
  }, [n]);

  useEffect(() => {
    if (motionStore.reduced) return;
    const pin = pinRef.current;
    const stage = stageRef.current;
    if (!pin || !stage) return;

    const visuals = Array.from(stage.querySelectorAll<HTMLElement>("[data-how-visual]"));
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "160px" });
    io.observe(pin);

    let lastP = -1;

    const tick = () => {
      if (!visible) return;
      const k = motionStore.reduced ? 1 : 0.085;
      pos.current += (target.current - pos.current) * k;
      if (Math.abs(target.current - pos.current) < 0.0005) pos.current = target.current;

      const p = pos.current;
      if (p === lastP) return;
      lastP = p;

      visuals.forEach((el, i) => {
        const d = i - p;
        const a = Math.min(Math.abs(d), 1.4);
        const x = d * 26;
        const s = 1 - Math.min(a, 1) * 0.1;
        const blur = Math.min(a * 5.5, 7);
        const op = clamp(1 - a * 1.05, 0, 1);
        el.style.transform =
          a < 0.002
            ? "none"
            : `translate3d(${x}%, ${Math.abs(d) * 2}%, ${-a * 90}px) rotateY(${-d * 9}deg) scale(${s})`;
        el.style.filter = blur > 0.45 ? `blur(${blur.toFixed(1)}px)` : "none";
        el.style.opacity = op.toFixed(3);
        el.style.visibility = op < 0.004 ? "hidden" : "visible";
        el.style.zIndex = String(10 - Math.round(a * 5));
      });

      const spine = spineFillRef.current;
      if (spine) {
        const spineP = n > 1 ? clamp(p / (n - 1), 0, 1) : 1;
        spine.style.transform = `scaleY(${spineP.toFixed(4)})`;
      }

      const glow = glowRef.current;
      if (glow) {
        const spineP = n > 1 ? p / (n - 1) : 1;
        const blend = p - Math.floor(p);
        glow.style.opacity = String(0.2 + spineP * 0.22 + blend * 0.05);
      }

      if (!userLock.current) {
        const idx = clamp(Math.round(p), 0, n - 1);
        if (idx !== activeRef.current) {
          activeRef.current = idx;
          setActive(idx);
        }
      }
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
    };
  }, [n]);

  useEffect(() => {
    const pin = pinRef.current;
    const list = stepsRef.current;
    if (!pin || !list || n < 1) return;

    const mq = window.matchMedia(SITE_PIN_MQ);
    let refreshTimer = 0;

    const measure = (refreshPin: boolean) => {
      if (!mq.matches) {
        list.style.removeProperty("--how-it-works-steps-h");
        stepsHRef.current = 0;
        return;
      }

      const width = list.getBoundingClientRect().width;
      if (width < 1) return;

      const probe = document.createElement("ol");
      probe.className = "how-it-works-steps flex flex-col gap-3";
      probe.setAttribute("aria-hidden", "true");
      probe.style.cssText = `position:fixed;left:-10000px;top:0;width:${width}px;visibility:hidden;pointer-events:none;list-style:none;padding:0;margin:0;`;

      const collapsed = (step: Step) => {
        const li = document.createElement("li");
        li.className = "relative";
        li.innerHTML = `<button type="button" class="sys-node relative block w-full rounded-2xl border border-light-border bg-white/60 px-4 py-3 text-left sm:px-5 sm:py-3.5"><h3 class="heading text-[16px] text-ink-muted md:text-[18px]"></h3></button>`;
        const h3 = li.querySelector("h3");
        if (h3) h3.textContent = step.title;
        return li;
      };

      const expanded = (step: Step) => {
        const li = document.createElement("li");
        li.className = "relative";
        const features = step.features
          .map(
            (f) =>
              `<li class="rounded-md border border-light-border bg-paper px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">${f}</li>`,
          )
          .join("");
        li.innerHTML = `<button type="button" class="sys-node relative block w-full rounded-2xl border bg-white px-4 py-3 text-left sm:px-5 sm:py-3.5"><h3 class="heading text-[16px] text-ink md:text-[18px]"></h3><div class="expand" data-open="true"><div><p class="mt-2 text-[13px] leading-snug text-ink-muted md:text-[14px]"></p><ul class="mt-3 flex flex-wrap gap-1.5">${features}</ul></div></div></button>`;
        const h3 = li.querySelector("h3");
        const p = li.querySelector("p");
        if (h3) h3.textContent = step.title;
        if (p) p.textContent = step.description;
        return li;
      };

      let max = 0;
      pin.appendChild(probe);
      for (let activeIdx = 0; activeIdx < n; activeIdx += 1) {
        probe.replaceChildren();
        steps.forEach((step, i) => {
          probe.appendChild(i === activeIdx ? expanded(step) : collapsed(step));
        });
        max = Math.max(max, probe.scrollHeight);
      }
      probe.remove();

      if (max > 0 && Math.abs(max - stepsHRef.current) > 1) {
        stepsHRef.current = max;
        list.style.setProperty("--how-it-works-steps-h", `${max}px`);
        if (refreshPin && !userLock.current) {
          window.clearTimeout(refreshTimer);
          refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
        }
      }
    };

    const onResize = () => measure(false);
    const onMqChange = () => measure(true);
    measure(true);
    window.addEventListener("resize", onResize);
    mq.addEventListener("change", onMqChange);
    const t = window.setTimeout(() => measure(true), 450);

    return () => {
      window.removeEventListener("resize", onResize);
      mq.removeEventListener("change", onMqChange);
      window.clearTimeout(t);
      window.clearTimeout(refreshTimer);
      list.style.removeProperty("--how-it-works-steps-h");
    };
  }, [n, steps]);

  const pick = (i: number) => {
    const next = clamp(i, 0, n - 1);
    if (next === activeRef.current) return;

    const st = stRef.current;
    if (st && n > 0) {
      const p = scrollProgressForIndex(next, n);
      const targetY = st.start + p * (st.end - st.start);
      const lenis = getLenis();
      const currentY = lenis?.scroll ?? window.scrollY;
      const needsScroll = Math.abs(currentY - targetY) > 6;

      lockSpy(needsScroll ? 900 : 450);
      target.current = next;
      pos.current = needsScroll ? pos.current : next;
      applyActive(next);
      if (needsScroll) {
        scrollToTarget(targetY, 0, { duration: 0.55 });
      }
      return;
    }

    lockSpy(450);
    target.current = next;
    pos.current = next;
    applyActive(next);
  };

  const current = steps[active];

  return (
    <div
      ref={pinRef}
      className="how-it-works-pin flex flex-col justify-start pb-6 md:pb-8 lg:pb-4 pt-12 md:pt-14 lg:pt-16"
    >
      <div ref={fitRef} className="pin-fit-inner container-site w-full">
        <div className="how-it-works-copy mb-5 max-w-2xl lg:mb-6">
          <Reveal kind="drift">
            <p className="label-mono mb-4 flex items-center gap-3 text-accent">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {label}
            </p>
          </Reveal>
          <MaskLines
            className="heading text-[40px] leading-[0.98] tracking-[-0.04em] text-ink sm:text-[48px] md:text-[56px]"
            lines={[title]}
          />
          <Reveal kind="blur" delay={0.08} className="mt-4 max-w-lg">
            <p className="text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{description}</p>
          </Reveal>
        </div>

        <div className="how-it-works-grid grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="relative lg:col-span-5">
            <div className="relative pl-12 sm:pl-14">
              <span className="absolute bottom-6 left-[19px] top-6 w-px sm:left-[23px]" aria-hidden>
                <span
                  ref={spineFillRef}
                  className="absolute inset-0 origin-top bg-accent transition-none"
                  style={{ transform: "scaleY(0)" }}
                />
              </span>

              <ol ref={stepsRef} className="how-it-works-steps flex flex-col gap-3">
                {steps.map((step, i) => {
                  const isActive = active === i;
                  return (
                    <li key={step.step} className="relative" aria-expanded={isActive}>
                      <span
                        className="sys-index absolute -left-12 top-5 z-[1] grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border font-mono text-[11px] transition-colors duration-500 sm:-left-14 sm:h-11 sm:w-11"
                        data-state={isActive ? "on" : i <= active ? "seen" : "idle"}
                        aria-hidden
                      >
                        {step.step}
                      </span>
                      <button
                        type="button"
                        data-active={isActive ? "true" : "false"}
                        onClick={() => pick(i)}
                        aria-current={isActive ? "step" : undefined}
                        aria-expanded={isActive}
                        className={`sys-node relative z-[1] block w-full rounded-2xl border px-4 py-3 text-left transition-[border-color,box-shadow,background-color] duration-500 sm:px-5 sm:py-3.5 ${isActive ? "bg-white" : "bg-white/60 hover:bg-white"
                          }`}
                      >
                        <h3
                          className={`heading text-[16px] tracking-[-0.02em] md:text-[18px] ${isActive ? "text-ink" : "text-ink-muted"
                            }`}
                        >
                          {step.title}
                        </h3>
                        <div className="how-it-works-expand expand" data-open={isActive ? "true" : "false"}>
                          <div>
                            <p className="mt-2 text-[13px] leading-snug text-ink-muted md:text-[14px]">
                              {step.description}
                            </p>
                            <ul className="mt-3 flex flex-wrap gap-1.5">
                              {step.features.map((f) => (
                                <li
                                  key={f}
                                  className="rounded-md border border-light-border bg-paper px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted"
                                >
                                  {f}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <p className="label-mono mt-8 pl-12 text-[11px] text-ink-muted">{scrollHint}</p>
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-28 lg:self-start">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="label-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                {livePreview}
              </p>
              <span
                className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[10px] text-accent"
                aria-live="polite"
              >
                {statusForStep ? statusForStep(active) : STATUS[active]}
              </span>
            </div>
            <div ref={stageRef} className="relative [perspective:1400px]">
              <div
                ref={glowRef}
                className="pointer-events-none absolute -inset-6 rounded-3xl bg-accent/15 blur-3xl"
                style={{ opacity: 0.2 }}
                aria-hidden
              />
              <div
                className="how-it-works-stage relative aspect-[4/3] w-full sm:aspect-[16/11] lg:max-h-[min(46vh,440px)] lg:mx-auto"
                style={{ perspective: 1500 }}
              >
                {steps.map((step, i) => (
                  <div
                    key={step.step}
                    data-how-visual
                    className="absolute inset-0 will-change-[transform,opacity] backface-hidden"
                    style={{
                      opacity: i === 0 ? 1 : 0,
                      visibility: i === 0 ? "visible" : "hidden",
                    }}
                  >
                    <div className="hero-ide-shell h-full overflow-hidden rounded-2xl shadow-[0_24px_60px_-28px_rgba(17,19,24,0.45)] ring-1 ring-black/10">
                      <StepPreview stepIndex={i} className="h-full w-full" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {current ? (
              <p className="mt-4 text-center font-mono text-[11px] text-ink-muted md:text-left">
                {current.step} · {current.title}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
