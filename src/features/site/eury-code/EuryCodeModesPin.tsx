"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useContent } from "@/shared/components/LocaleProvider";
import {
  EuryDesktopMarketingStage,
  type EuryDesktopScreen,
} from "@/features/site/eury-code/EuryDesktopScreens";
import { LiquidEdge } from "@/features/site/components/ui/LiquidEdge";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { clamp, motionStore, scrollToTarget, smoothstep } from "@/features/site/lib/motion";
import { SITE_NAV_BAR_PX, SITE_PIN_MQ } from "@/features/site/lib/sectionSpy";
import { usePinFitScale } from "@/features/site/lib/usePinFitScale";

gsap.registerPlugin(ScrollTrigger);

const VARIANTS = ["ask", "plan", "agent"] as const;

const MODE_SCREEN: Record<(typeof VARIANTS)[number], EuryDesktopScreen> = {
  ask: "code",
  plan: "plan",
  agent: "code",
};

export function EuryCodeModesPin() {
  const { euryCode } = useContent();
  const { modes } = euryCode;

  const slides = useMemo(
    () =>
      modes.items.map((item, i) => ({
        variant: VARIANTS[i] ?? "agent",
        badge: item.badge,
        title: item.name,
        body: item.description,
        bullets: item.bullets,
      })),
    [modes.items],
  );

  const n = slides.length;
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const pos = useRef(0);
  const target = useRef(0);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [smoothPos, setSmoothPos] = useState(0);
  usePinFitScale(pinRef, fitRef, { minScale: 0.44, reservePx: 28, recalcKey: active });
  const activeRef = useRef(0);
  const prevActive = useRef(-1);

  const go = useCallback(
    (i: number) => {
      const st = stRef.current;
      const next = clamp(i, 0, n - 1);
      if (!st) {
        target.current = next;
        return;
      }
      scrollToTarget(st.start + (next / Math.max(1, n - 1)) * (st.end - st.start), 0);
    },
    [n],
  );

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin || motionStore.reduced) return;
    const mm = gsap.matchMedia();
    mm.add(SITE_PIN_MQ, () => {
      const st = ScrollTrigger.create({
        trigger: pin,
        start: `top ${SITE_NAV_BAR_PX}px`,
        end: `+=${Math.max(120, (n - 1) * 75)}%`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const raw = self.progress * (n - 1);
          const seg = Math.min(Math.floor(raw), n - 2);
          target.current = seg + smoothstep(0.2, 0.8, raw - seg);
        },
      });
      stRef.current = st;
      return () => {
        stRef.current = null;
        st.kill();
      };
    });
    return () => mm.revert();
  }, [n]);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const k = motionStore.reduced ? 1 : 0.12;
      pos.current += (target.current - pos.current) * k;
      setSmoothPos(pos.current);
      const idx = clamp(Math.round(pos.current), 0, n - 1);
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n]);

  useEffect(() => {
    if (motionStore.reduced) return;
    if (active === prevActive.current) return;
    prevActive.current = active;
    const copy = copyRef.current;
    if (!copy) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        copy.querySelectorAll("[data-mode-line]"),
        { y: 28, opacity: 0, filter: "blur(8px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.7,
          ease: "expo.out",
          stagger: 0.06,
          clearProps: "filter,transform,opacity",
        },
      );
    });
    return () => ctx.revert();
  }, [active]);

  const slide = slides[active];
  const variant = slide?.variant ?? "ask";

  const modesIntro = (
    <>
      <Reveal kind="drift">
        <p className="label-mono mb-4 flex items-center gap-3 text-accent">
          <span className="h-px w-8 bg-accent" aria-hidden />
          {modes.label}
        </p>
      </Reveal>
      <MaskLines
        as="h2"
        trigger="scroll"
        className="heading text-[34px] tracking-[-0.04em] sm:text-[44px]"
        lines={[modes.title, <span key="a" className="text-ink-muted">{modes.titleAccent}</span>]}
      />
      <p className="mt-4 max-w-md text-ink-muted">{modes.subtitle}</p>
    </>
  );

  return (
    <section
      ref={sectionRef}
      id="modes"
      data-nav-theme="light"
      className="relative overflow-visible bg-paper pb-10 text-ink md:pb-12 lg:pb-8"
    >
      <LiquidEdge color="var(--paper)" seed={2.8} className="modes-edge h-[28px] md:h-[40px]" />
      <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-25" aria-hidden />

      <div
        ref={pinRef}
        className="modes-pin relative z-[1] w-full bg-paper lg:flex lg:max-h-[calc(100dvh-var(--site-nav-clearance))] lg:flex-col lg:items-start lg:justify-start lg:overflow-x-clip lg:overflow-y-hidden lg:overscroll-y-contain"
      >
        <div
          ref={fitRef}
          className="pin-fit-inner container-site grid w-full min-h-0 gap-6 py-8 lg:h-auto lg:grid-cols-2 lg:items-start lg:gap-10 lg:py-3 lg:pb-5"
        >
          <div className="flex min-w-0 flex-col justify-start gap-5 lg:gap-5">
            <div>{modesIntro}</div>

            <div className="flex gap-1.5" aria-hidden>
              {slides.map((_, i) => (
                <span key={i} className="relative h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-accent"
                    style={{ width: `${clamp((smoothPos - i) * 100, 0, 100)}%` }}
                  />
                </span>
              ))}
            </div>

            {slide ? (
              <div ref={copyRef} key={active}>
                <p data-mode-line className="label-mono text-accent">{slide.badge}</p>
                <h3 data-mode-line className="heading mt-2 text-[28px] leading-[1.15] tracking-[-0.03em] sm:text-[36px]">
                  {slide.title}
                </h3>
                <p data-mode-line className="mt-4 text-[15px] leading-relaxed text-ink-muted">{slide.body}</p>
                <ul data-mode-line className="mt-5 space-y-2">
                  {slide.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-sm text-ink-muted">
                      <span className="text-accent">→</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <nav className="flex flex-wrap gap-2">
              {slides.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  className={`rounded-full border px-3.5 py-2 font-mono text-[11px] transition-all ${active === i
                      ? "border-accent bg-accent text-white"
                      : "border-light-border bg-paper-2/80 text-ink-muted hover:border-accent/35"
                    }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </button>
              ))}
            </nav>
            <p className="label-mono text-[11px] text-ink-muted">{modes.footnote}</p>
          </div>

          <div className="relative [perspective:1400px]">
            <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-accent/15 blur-3xl" aria-hidden />
            <EuryDesktopMarketingStage
              screen={MODE_SCREEN[variant]}
              className="aspect-[16/11] w-full sm:aspect-[4/3]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
