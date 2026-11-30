"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useContent } from "@/shared/components/LocaleProvider";
import { LiquidEdge } from "@/features/site/components/ui/LiquidEdge";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { motionStore } from "@/features/site/lib/motion";
import {
  SITE_NAV_BAR_PX,
  SITE_PIN_FLOW_MQ,
  SITE_PIN_MQ,
} from "@/features/site/lib/sectionSpy";
import { usePinFitScale } from "@/features/site/lib/usePinFitScale";

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, "0");

export function EuryCodeModelsStrip() {
  const { euryCode, aiModels } = useContent();
  const { models } = euryCode;
  const sectionRef = useRef<HTMLElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  usePinFitScale(sectionRef, fitRef, { minScale: 0.48, reservePx: 20 });
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const activeRef = useRef(0);

  const names = useMemo(
    () => (aiModels.length ? aiModels : ["GPT", "Claude", "Gemini", "DeepSeek", "Grok"]),
    [aiModels],
  );
  const layerByName = useMemo(() => {
    const map = new Map(models.layers.map((layer) => [layer.name, layer]));
    return map;
  }, [models.layers]);

  const layers = useMemo(
    () =>
      names.map((name) => {
        const layer = layerByName.get(name);
        return {
          label: name,
          desc: layer?.tagline ?? models.subtitle,
        };
      }),
    [names, layerByName, models.subtitle],
  );
  const n = layers.length;
  const focusRow = hovered ?? active;
  const layer = layers[focusRow];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (motionStore.reduced) {
      activeRef.current = n - 1;
      setActive(n - 1);
      return;
    }

    const mm = gsap.matchMedia();
    mm.add(
      {
        pinned: SITE_PIN_MQ,
        flow: SITE_PIN_FLOW_MQ,
      },
      (c) => {
        const pinned = !!c.conditions?.pinned;
        const rows = gsap.utils.toArray<HTMLElement>("[data-row]", section);
        const spine = section.querySelector<HTMLElement>("[data-spine]");

        if (pinned) {
          const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
          rows.forEach((row, i) => {
            tl.fromTo(
              row,
              { opacity: 0, y: 34, filter: "blur(6px)" },
              { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8 },
              i,
            );
          });
          if (spine) tl.fromTo(spine, { scaleY: 0 }, { scaleY: 1, duration: rows.length, ease: "none" }, 0);
          tl.to({}, { duration: 0.6 });
          const total = tl.duration();
          ScrollTrigger.create({
            trigger: section,
            start: `top ${SITE_NAV_BAR_PX}px`,
            end: "+=85%",
            pin: true,
            scrub: 0.45,
            anticipatePin: 1,
            animation: tl,
            onUpdate: (self) => {
              const step = n <= 1 ? 0 : Math.min(n - 1, Math.round(self.progress * (n - 1)));
              if (step !== activeRef.current) {
                activeRef.current = step;
                setActive(step);
              }
            },
          });
        } else {
          rows.forEach((row, i) => {
            gsap.from(row, {
              opacity: 0,
              y: 30,
              filter: "blur(6px)",
              duration: 0.9,
              ease: "expo.out",
              clearProps: "filter,transform,opacity",
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                once: true,
                onEnter: () => {
                  if (i > activeRef.current) {
                    activeRef.current = i;
                    setActive(i);
                  }
                },
              },
            });
          });
          if (spine) {
            gsap.fromTo(
              spine,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: { trigger: spine.parentElement, start: "top 75%", end: "bottom 75%", scrub: 0.4 },
              },
            );
          }
        }
      },
      section,
    );

    const refresh = () => ScrollTrigger.refresh();
    const t1 = window.setTimeout(refresh, 80);
    const t2 = window.setTimeout(refresh, 450);

    return () => {
      mm.revert();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [n]);

  return (
    <section
      ref={sectionRef}
      id="models"
      data-nav-theme="light"
      className="relative bg-paper-2 text-ink lg:flex lg:h-[calc(100dvh-var(--site-nav-clearance))] lg:flex-col lg:justify-center lg:overflow-x-hidden lg:overflow-y-hidden lg:overscroll-y-contain"
      aria-labelledby="models-heading"
    >
      <LiquidEdge color="var(--paper-2)" seed={2.15} className="systems-edge h-[60px] md:h-[110px]" />
      <div ref={fitRef} className="pin-fit-inner container-site systems-pin-grid grid min-h-0 w-full flex-1 grid-cols-1 items-center gap-8 py-14 lg:h-auto lg:grid-cols-12 lg:gap-12 lg:py-6 lg:pb-4">
        <div className="lg:col-span-5">
          <Reveal kind="drift">
            <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {models.label}
            </p>
          </Reveal>
          <div id="models-heading">
            <MaskLines
              className="heading text-[34px] leading-[1.04] tracking-[-0.04em] text-ink sm:text-[46px] md:text-[54px]"
              lineWrapClassName="mask-line-wrap block overflow-hidden pb-[0.1em] -mb-[0.1em]"
              lines={[models.title, <span key="a" className="text-ink-muted">{models.titleAccent}</span>]}
            />
          </div>
          <Reveal kind="blur" delay={0.15}>
            <p className="mt-6 max-w-md text-[16px] text-ink-muted md:text-[17px]">{models.subtitle}</p>
          </Reveal>

          <div className="models-step-card mt-6 rounded-2xl border border-light-border bg-white/60 p-5 lg:mt-8" aria-live="polite">
            <div className="mb-4 flex gap-1.5" aria-hidden>
              {layers.map((_, i) => (
                <span
                  key={i}
                  className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${i <= focusRow ? "bg-accent" : "bg-ink/10"
                    }`}
                />
              ))}
            </div>
            <p className="label-mono mb-2 text-accent">
              {models.modelStepLabel} {pad(focusRow + 1)} / {pad(n)}
            </p>
            <p key={focusRow} className="animate-[fadeUp_0.5s_cubic-bezier(0.16,1,0.3,1)]">
              <span className="heading block text-[20px] text-ink md:text-[24px]">{layer?.label}</span>
              <span className="mt-1 block text-[14px] text-ink-muted">{layer?.desc}</span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative mx-auto max-w-[560px] pl-12 sm:pl-14">
            <span className="absolute bottom-6 left-[19px] top-6 w-px sm:left-[23px]" aria-hidden>
              <span data-spine className="absolute inset-0 origin-top bg-accent" />
            </span>
            <ol className="space-y-3">
              {layers.map((row, r) => {
                const on = focusRow === r;
                return (
                  <li key={row.label} data-row className="relative">
                    <span
                      className="sys-index absolute -left-12 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border font-mono text-[11px] transition-colors duration-500 sm:-left-14 sm:h-11 sm:w-11"
                      data-state={on ? "on" : r <= active ? "seen" : "idle"}
                      aria-hidden
                    >
                      {pad(r + 1)}
                    </span>
                    <button
                      type="button"
                      data-active={on}
                      onMouseEnter={() => setHovered(r)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(r)}
                      onBlur={() => setHovered(null)}
                      className={`sys-node relative block w-full rounded-2xl border px-4 py-3 text-left transition-all duration-500 sm:px-5 sm:py-3.5 ${on ? "bg-white" : "bg-white/60 hover:bg-white"
                        }`}
                    >
                      <span className="label-mono block text-[12px] text-ink">{row.label}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-ink-muted">{row.desc}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
