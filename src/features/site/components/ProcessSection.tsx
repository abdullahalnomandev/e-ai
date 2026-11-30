"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LiquidEdge } from "@/features/site/components/ui/LiquidEdge";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { ProcessStagePanel } from "@/features/site/components/ProcessStagePanel";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { motionStore } from "@/features/site/lib/motion";
import {
  SITE_NAV_BAR_PX,
  SITE_PIN_FLOW_MQ,
  SITE_PIN_MQ,
  getLenisInstance,
} from "@/features/site/lib/sectionSpy";
import { usePinFitScale } from "@/features/site/lib/usePinFitScale";

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const { processStages: STAGES, sections, product } = useSiteCopy();
  const pinRef = useRef<HTMLDivElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  usePinFitScale(pinRef, fitRef, { reservePx: 32, minScale: 0.44 });
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const pinStRef = useRef<ScrollTrigger | null>(null);
  /** Ignore scrub while Lenis catches up after a tab click — stops step flicker. */
  const pickLockRef = useRef(false);
  const pickUnlockTimerRef = useRef<number | null>(null);

  const releasePickLock = useCallback(() => {
    pickLockRef.current = false;
    if (pickUnlockTimerRef.current != null) {
      window.clearTimeout(pickUnlockTimerRef.current);
      pickUnlockTimerRef.current = null;
    }
  }, []);

  const pickStage = useCallback(
    (index: number) => {
      const n = STAGES.length;
      const idx = Math.max(0, Math.min(n - 1, index));
      if (idx === activeRef.current) return;

      releasePickLock();
      pickLockRef.current = true;
      activeRef.current = idx;
      setActive(idx);

      const st = pinStRef.current;
      if (!st || motionStore.reduced) {
        releasePickLock();
        return;
      }

      const progress = n <= 1 ? 0 : idx / (n - 1);
      const target = st.start + (st.end - st.start) * progress;
      const lenis = getLenisInstance() as
        | { scrollTo: (y: number, opts?: { duration?: number; onComplete?: () => void }) => void }
        | undefined;

      const done = () => {
        if (pickUnlockTimerRef.current != null) window.clearTimeout(pickUnlockTimerRef.current);
        pickUnlockTimerRef.current = window.setTimeout(releasePickLock, 150);
      };

      if (lenis?.scrollTo) {
        pickUnlockTimerRef.current = window.setTimeout(releasePickLock, 1400);
        lenis.scrollTo(target, { duration: 0.85, onComplete: done });
      } else {
        window.scrollTo({ top: target, behavior: "smooth" });
        pickUnlockTimerRef.current = window.setTimeout(releasePickLock, 500);
      }
    },
    [STAGES.length, releasePickLock],
  );

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;

    const n = STAGES.length;
    const setFromProgress = (progress: number) => {
      if (pickLockRef.current) return;
      const idx = n <= 1 ? 0 : Math.min(n - 1, Math.round(progress * (n - 1)));
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
      }
    };

    const ctx = gsap.context(() => {
      if (motionStore.reduced) {
        activeRef.current = STAGES.length - 1;
        setActive(STAGES.length - 1);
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
          pinStRef.current = ScrollTrigger.create({
            trigger: pin,
            start: pinned ? `top ${SITE_NAV_BAR_PX}px` : "top 65%",
            end: pinned ? `+=${Math.max(220, (n - 1) * 90)}%` : "bottom 45%",
            pin: pinned,
            anticipatePin: pinned ? 1 : 0,
            scrub: 0.45,
            onUpdate: (self) => setFromProgress(self.progress),
          });
        },
      );
    }, pin);

    const refresh = () => ScrollTrigger.refresh();
    const t1 = window.setTimeout(refresh, 80);
    const t2 = window.setTimeout(refresh, 450);

    return () => {
      pinStRef.current = null;
      releasePickLock();
      ctx.revert();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [STAGES.length, releasePickLock]);

  const stage = STAGES[active];

  return (
    <section id="process" data-nav-theme="dark" className="relative scroll-mt-20 bg-dark text-dark-text">
      <LiquidEdge color="var(--dark)" seed={1.1} />
      <div className="container-site pt-24 md:pt-32">
        <Reveal kind="drift">
          <p className="label-mono mb-5 flex items-center gap-3 text-dark-muted">
            <span className="h-px w-8 bg-accent" aria-hidden />
            {sections.problem.label}
          </p>
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <MaskLines
            className="heading text-[52px] leading-[0.95] tracking-[-0.045em] sm:text-[72px] md:text-[96px] lg:col-span-7"
            lines={[
              product.headlines.problem.primary,
              <span key="b" className="text-dark-muted">{product.headlines.problem.accent}</span>,
            ]}
          />
          <Reveal kind="blur" delay={0.15} className="lg:col-span-5 lg:pb-3">
            <p className="max-w-md text-[16px] text-dark-muted md:text-[17px]">
              {sections.problem.description}
            </p>
          </Reveal>
        </div>
      </div>

      <div
        ref={pinRef}
        className="process-pin flex items-center py-14 md:py-16 lg:flex lg:min-h-[calc(100dvh-var(--site-nav-clearance))] lg:flex-col lg:overflow-hidden"
      >
        <div ref={fitRef} className="pin-fit-inner container-site w-full lg:h-auto lg:py-3">
          <div className="process-pin-grid grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-12">
            <ol className="order-1 lg:col-span-5 lg:self-center">
              {STAGES.map((s, i) => {
                const open = i === active;
                return (
                  <li key={s.number} className="relative border-b border-dark-border first:border-t">
                    <span
                      className="absolute -left-px bottom-0 top-0 w-[2px] origin-top bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ transform: `scaleY(${open ? 1 : 0})` }}
                      aria-hidden
                    />
                    <button
                      type="button"
                      onClick={() => pickStage(i)}
                      aria-expanded={open}
                      aria-controls="process-stage-panel"
                      className={`flex w-full cursor-pointer items-baseline gap-5 pl-5 text-left transition-[padding,opacity] duration-500 hover:opacity-90 ${open ? "py-5 opacity-100" : "py-3.5 opacity-55"}`}
                    >
                      <span className={`label-mono ${open ? "text-accent" : "text-dark-muted"}`}>{s.number}</span>
                      <div className="min-w-0 flex-1">
                        <span
                          className={`heading block text-dark-text transition-[font-size] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "text-[26px] md:text-[36px]" : "text-[18px] md:text-[22px]"
                            }`}
                        >
                          {s.title}
                        </span>
                        <div className="expand" data-open={open ? "true" : "false"}>
                          <div>
                            <p className="pt-2 text-[15px] text-dark-muted md:text-[16px]">{s.copy}</p>
                          </div>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div id="process-stage-panel" className="order-2 lg:col-span-7 lg:self-center">
              <ProcessStagePanel active={active} label={stage.label} step={stage.number} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
