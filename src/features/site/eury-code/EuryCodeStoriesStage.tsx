"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CodeSurfaceVariant } from "@/features/site/eury-code/CodeProductSurface";
import { EuryDesktopMarketingStage, type EuryDesktopScreen } from "@/features/site/eury-code/EuryDesktopScreens";
import { attachEurySlideScroll } from "@/features/site/eury-code/lib/eurySlideScroll";
import { IconButton, PillButton } from "@/features/site/components/ui/Button";
import { LiquidBlob } from "@/features/site/components/ui/LiquidBlob";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { clamp, getLenis, motionStore, scrollToTarget } from "@/features/site/lib/motion";
import { SITE_NAV_BAR_PX, SITE_PIN_MQ } from "@/features/site/lib/sectionSpy";
import { usePinFitScale } from "@/features/site/lib/usePinFitScale";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";

gsap.registerPlugin(ScrollTrigger);

/** Pinned scrub on laptop+; phones scrub in-flow; tablet uses static carousel. Height is not gated — zoom must stay desktop. */
const FEATURES_FLOW_MQ = `(max-width: 767px)`;

const pad = (n: number) => String(n).padStart(2, "0");

const DESKTOP_SCREEN: Record<CodeSurfaceVariant, EuryDesktopScreen> = {
  workspace: "home",
  ask: "code",
  plan: "plan",
  agent: "code",
  models: "settings",
  ship: "ship",
};

type Story = {
  kicker: string;
  title: string;
  tagline: string;
  body: string;
  tags: string[];
  variant: CodeSurfaceVariant;
};

export function EuryCodeStoriesStage() {
  const { product } = useSiteCopy();
  const { euryCode } = useContent();
  const localizedPath = useLocalizedPath();

  const stories = useMemo<Story[]>(
    () =>
      euryCode.productStories.slides.map((slide) => ({
        kicker: slide.kicker,
        title: slide.title,
        tagline: slide.tagline,
        body: slide.body,
        tags: slide.tags,
        variant: slide.variant as CodeSurfaceVariant,
      })),
    [euryCode.productStories.slides],
  );

  const n = stories.length;
  const rootRef = useRef<HTMLDivElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  usePinFitScale(rootRef, fitRef);
  const pos = useRef(0);
  const target = useRef(0);
  const phase = useRef(0);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const navLockUntil = useRef(0);

  const go = useCallback(
    (i: number) => {
      const next = clamp(i, 0, n - 1);
      if (next === activeRef.current && Math.abs(pos.current - next) < 0.03) return;

      const st = stRef.current;
      if (!st) {
        target.current = next;
        pos.current = next;
        activeRef.current = next;
        setActive(next);
        return;
      }

      const progress = n > 1 ? next / (n - 1) : 0;
      const targetY = st.start + progress * (st.end - st.start);
      const lenis = getLenis();
      const currentY = lenis?.scroll ?? window.scrollY;
      const needsScroll = Math.abs(currentY - targetY) > 6;

      navLockUntil.current = performance.now() + (needsScroll ? 950 : 400);

      if (needsScroll) {
        scrollToTarget(targetY, 0, { duration: 1.05 });
        return;
      }

      target.current = next;
      pos.current = next;
      activeRef.current = next;
      setActive(next);
    },
    [n],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    return attachEurySlideScroll({
      root,
      slideCount: n,
      target,
      stRef,
      pinStep: 102,
      flowStep: 102,
      pinMedia: SITE_PIN_MQ,
      flowMedia: FEATURES_FLOW_MQ,
      pinStart: `top ${SITE_NAV_BAR_PX}px`,
      flowStart: `top ${SITE_NAV_BAR_PX}px`,
      smooth: { in: 0.22, out: 0.78 },
    });
  }, [n]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const visuals = Array.from(root.querySelectorAll<HTMLElement>("[data-story-visual]"));
    const texts = Array.from(root.querySelectorAll<HTMLElement>("[data-story-text]"));
    const numbers = root.querySelector<HTMLElement>("[data-story-numbers]");
    const fill = root.querySelector<HTMLElement>("[data-story-fill]");
    const dots = Array.from(root.querySelectorAll<HTMLElement>("[data-story-dot]"));

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "200px" });
    io.observe(root);
    let last = -1;

    const tick = () => {
      if (!visible) return;
      const k = motionStore.reduced ? 1 : 0.085;
      pos.current += (target.current - pos.current) * k;
      if (Math.abs(target.current - pos.current) < 0.0005) pos.current = target.current;
      const p = pos.current;
      if (p === last) return;
      last = p;
      phase.current = p * 1.55;

      visuals.forEach((el, i) => {
        const d = i - p;
        const a = Math.min(Math.abs(d), 1.4);
        const x = d * 24;
        const s = 1 - Math.min(a, 1) * 0.1;
        const blur = a * 8;
        const op = clamp(1 - a * 1.12, 0, 1);
        el.style.transform =
          a < 0.002
            ? "none"
            : `translate3d(${x}%, ${Math.abs(d) * 1.5}%, ${-a * 72}px) rotateY(${-d * 10}deg) scale(${s})`;
        el.style.filter = blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : "none";
        el.style.opacity = op.toFixed(3);
        el.style.visibility = op < 0.01 ? "hidden" : "visible";
        el.style.zIndex = String(10 - Math.round(a * 5));
      });

      texts.forEach((el, i) => {
        const lines = el.querySelectorAll<HTMLElement>("[data-story-line]");
        lines.forEach((line, j) => {
          const d = (i - p) * (1 + j * 0.16);
          const a = Math.abs(d);
          if (a < 0.004) {
            line.style.transform = "none";
            line.style.opacity = "1";
            line.style.filter = "none";
            return;
          }
          line.style.transform = `translate3d(0, ${d * 64}px, 0)`;
          line.style.opacity = clamp(1 - a * 2.2, 0, 1).toFixed(3);
          line.style.filter = a > 0.03 ? `blur(${Math.min(a * 14, 10).toFixed(1)}px)` : "none";
        });
        el.style.visibility = Math.abs(i - p) > 0.92 ? "hidden" : "visible";
      });

      if (numbers) numbers.style.transform = `translate3d(0, ${(-p).toFixed(4)}em, 0)`;
      if (fill) fill.style.transform = `scaleX(${n > 1 ? (p / (n - 1)).toFixed(4) : 1})`;
      dots.forEach((dot, i) => {
        const w = 1 - Math.min(Math.abs(i - p), 1);
        dot.style.width = `${10 + w * 34}px`;
        dot.style.backgroundColor = w > 0.5 ? "var(--accent)" : "rgba(17,19,24,0.18)";
      });

      if (performance.now() >= navLockUntil.current) {
        const idx = Math.round(p);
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
    const onKey = (e: KeyboardEvent) => {
      const root = rootRef.current;
      if (!root) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, [contenteditable]")) return;
      const r = root.getBoundingClientRect();
      if (r.bottom < window.innerHeight * 0.3 || r.top > window.innerHeight * 0.7) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(activeRef.current + 1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(activeRef.current - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = drag.current;
    drag.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
    go(activeRef.current + (dx < 0 ? 1 : -1));
  };

  return (
    <section id="features" data-nav-theme="light" className="relative scroll-mt-20 bg-paper text-ink">
      <div className="container-site pb-1 pt-12 md:pb-2 md:pt-14 lg:pt-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal kind="drift">
              <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
                <span className="h-px w-8 bg-accent" aria-hidden />
                {product.work.label}
              </p>
            </Reveal>
            <MaskLines
              className="heading text-[40px] leading-[0.95] tracking-[-0.045em] sm:text-[52px] md:text-[72px] lg:text-[80px]"
              lines={[
                product.headlines.work.primary,
                <span key="accent" className="text-ink-muted">{product.headlines.work.accent}</span>,
              ]}
            />
          </div>
          <Reveal kind="blur" delay={0.12} className="lg:col-span-4 lg:pb-2">
            <p className="max-w-sm text-[16px] leading-relaxed text-ink-muted md:text-[17px]">
              {product.work.description}
            </p>
          </Reveal>
        </div>
      </div>

      <div className="pt-0">
        <div
          ref={rootRef}
          className="site-product-stage-pin relative overflow-visible bg-paper lg:flex lg:items-start lg:justify-start"
          aria-roledescription="carousel"
          aria-label={product.work.featuredCarouselLabel}
        >
          <div ref={fitRef} className="pin-fit-inner container-site w-full max-w-full py-6 md:py-8 lg:py-5 xl:py-6">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-8 lg:gap-10 xl:gap-12">
              <div className="relative min-h-0 overflow-visible md:order-2 md:col-span-7">
                <LiquidBlob
                  className="-inset-x-[8%] -inset-y-[12%] hidden md:block"
                  tone="light"
                  seed={4.2}
                  amp={0.07}
                  phaseRef={phase}
                  speed={0.18}
                  rim={false}
                />
                <div
                  onPointerDown={onPointerDown}
                  onPointerUp={onPointerUp}
                  onPointerCancel={() => (drag.current = null)}
                  className="site-product-stage-visual relative h-[clamp(220px,52vw,360px)] w-full cursor-grab select-none overflow-hidden active:cursor-grabbing sm:h-[clamp(240px,46vh,400px)] md:mx-auto md:h-[clamp(240px,38vh,420px)] md:max-w-full lg:h-[clamp(260px,42vh,460px)] [touch-action:pan-y]"
                  style={{ perspective: 1500 }}
                >
                  {stories.map((s, i) => (
                    <div
                      key={s.title}
                      data-story-visual
                      className="absolute inset-0 overflow-hidden will-change-[transform,filter,opacity]"
                      style={{ opacity: i === 0 ? 1 : 0, visibility: i === 0 ? "visible" : "hidden" }}
                    >
                      <EuryDesktopMarketingStage screen={DESKTOP_SCREEN[s.variant]} className="h-full" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative min-h-0 md:order-1 md:col-span-5">
                <div className="mb-3 flex items-end justify-between gap-4 md:mb-4">
                  <div className="flex items-end gap-2">
                    <span className="site-product-stage-index heading relative block h-[1em] overflow-hidden text-[52px] leading-none tracking-[-0.05em] text-ink md:text-[64px]">
                      <span data-story-numbers className="block will-change-transform">
                        {stories.map((_, i) => (
                          <span key={i} className="block h-[1em]">
                            {pad(i + 1)}
                          </span>
                        ))}
                      </span>
                    </span>
                    <span className="label-mono pb-2 text-ink-muted">/ {pad(n)}</span>
                  </div>
                  <div className="flex gap-2">
                    <IconButton direction="prev" label={product.work.prevProduct} onClick={() => go(activeRef.current - 1)} />
                    <IconButton direction="next" label={product.work.nextProduct} onClick={() => go(activeRef.current + 1)} />
                  </div>
                </div>

                <div className="grid">
                  {stories.map((story, i) => {
                    const isActive = i === active;
                    return (
                      <div
                        key={story.title}
                        data-story-text
                        className="[grid-area:1/1]"
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${i + 1} of ${n}: ${story.title}`}
                        aria-hidden={!isActive}
                        style={{ visibility: i === 0 ? "visible" : "hidden" }}
                      >
                        <p data-story-line className="label-mono mb-3 flex items-center gap-2 text-accent">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                          {story.kicker}
                        </p>
                        <h3
                          data-story-line
                          className="heading text-[24px] leading-[1.12] tracking-[-0.03em] sm:text-[28px] md:text-[30px] lg:text-[36px]"
                        >
                          {story.title}
                        </h3>
                        <p data-story-line className="mt-3 text-[16px] font-medium leading-snug text-ink md:text-[17px]">
                          {story.tagline}
                        </p>
                        <p data-story-line className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                          {story.body}
                        </p>
                        <div data-story-line className="mt-4 flex flex-wrap gap-1.5">
                          {story.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-light-border px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        {i === 0 ? (
                          <div
                            data-story-line
                            className="mt-6"
                            ref={(el) => {
                              el?.toggleAttribute("inert", !isActive);
                            }}
                          >
                            <PillButton
                              href={`${localizedPath("/eury-code")}#download`}
                              label={product.work.visitLive}
                              tone="solid"
                              size="md"
                            />
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 flex items-center gap-4 border-t border-light-border pt-5 md:mt-10 md:pt-6">
                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Story slides">
                    {stories.map((story, i) => (
                      <button
                        key={story.title}
                        type="button"
                        role="tab"
                        aria-selected={i === active}
                        aria-label={`Show ${story.title}`}
                        onClick={() => go(i)}
                        className="group grid h-11 min-w-[28px] place-items-center"
                      >
                        <span
                          data-story-dot
                          className="block h-1.5 w-2.5 rounded-full bg-ink/20 transition-colors group-hover:bg-ink/40"
                        />
                      </button>
                    ))}
                  </div>
                  <span className="relative h-px flex-1 overflow-hidden bg-ink/10">
                    <span data-story-fill className="absolute inset-0 origin-left scale-x-0 bg-accent" />
                  </span>
                  <span className="site-product-stage-scroll-hint label-mono hidden shrink-0 text-[10px] text-ink-muted min-[520px]:inline sm:text-[11px]">
                    {product.work.scrollHint}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
