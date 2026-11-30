"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Project,
  getFeaturedProjects,
  isExternalProjectLink,
  localizeProjectList,
  LocalizedProject,
  resolveProjectLink,
} from "@/features/site/data/projects";
import { useLocalizedPath } from "@/shared/components/LocaleProvider";
import { ProductExploreList } from "@/features/site/components/work/ProductExploreList";
import { ProductVisual } from "@/features/site/components/work/ProductVisual";
import { ArrowIcon, IconButton, PillButton } from "@/features/site/components/ui/Button";
import { LiquidBlob } from "@/features/site/components/ui/LiquidBlob";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { clamp, getLenis, hasFinePointer, motionStore, scrollToTarget, smoothstep } from "@/features/site/lib/motion";
import { SITE_NAV_BAR_PX, SITE_PIN_MQ, saveSiteReturnScroll } from "@/features/site/lib/sectionSpy";
import { usePinFitScale } from "@/features/site/lib/usePinFitScale";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/* Featured: one product owns the stage; scroll (desktop) or swipe      */
/* (touch) moves a continuous position through the set.                 */
/* ------------------------------------------------------------------ */

function FeaturedStage({ items }: { items: LocalizedProject[] }) {
  const { routes, product } = useSiteCopy();
  const localizedPath = useLocalizedPath();
  const n = items.length;
  const rootRef = useRef<HTMLDivElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pos = useRef(0);
  const target = useRef(0);
  const phase = useRef(0);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  usePinFitScale(rootRef, fitRef, { reservePx: 28, minScale: 0.65 });
  const activeRef = useRef(0);
  const navLockUntil = useRef(0);
  const drag = useRef<{ x: number; y: number } | null>(null);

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

  // Pin + scroll mapping on desktop; the position holds on each product before moving on.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add(SITE_PIN_MQ, () => {
      if (motionStore.reduced) return;
      const workSection = root.closest<HTMLElement>("#work");
      const st = ScrollTrigger.create({
        trigger: root,
        start: `top ${SITE_NAV_BAR_PX}px`,
        end: `+=${(n - 1) * 95}%`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 0,
        scrub: 0.65,
        invalidateOnRefresh: true,
        onToggle: (self) => {
          workSection?.classList.toggle("is-work-featured-pinned", self.isActive);
        },
        onUpdate: (self) => {
          const raw = self.progress * (n - 1);
          const seg = Math.min(Math.floor(raw), n - 2);
          const frac = raw - seg;
          target.current = seg + smoothstep(0.22, 0.78, frac);
        },
      });
      stRef.current = st;
      return () => {
        workSection?.classList.remove("is-work-featured-pinned");
        stRef.current = null;
        st.kill();
      };
    });
    return () => mm.revert();
  }, [n]);

  // Render loop: smooth the position and write styles directly.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const visuals = Array.from(root.querySelectorAll<HTMLElement>("[data-feat-visual]"));
    const texts = Array.from(root.querySelectorAll<HTMLElement>("[data-feat-text]"));
    const numbers = root.querySelector<HTMLElement>("[data-feat-numbers]");
    const fill = root.querySelector<HTMLElement>("[data-feat-fill]");
    const dots = Array.from(root.querySelectorAll<HTMLElement>("[data-feat-dot]"));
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
      phase.current = p * 1.6;

      const soft = !hasFinePointer() || window.innerWidth < 768;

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
        el.style.willChange = op > 0.02 && a > 0.002 ? "transform, opacity" : "auto";
      });

      texts.forEach((el, i) => {
        const lines = el.querySelectorAll<HTMLElement>("[data-feat-line]");
        lines.forEach((line, j) => {
          const d = (i - p) * (1 + j * 0.18);
          const a = Math.abs(d);
          if (a < 0.004) {
            line.style.transform = "none";
            line.style.opacity = "1";
            line.style.filter = "none";
            return;
          }
          line.style.transform = `translate3d(0, ${d * (soft ? 40 : 70)}px, 0)`;
          line.style.opacity = clamp(1 - a * 2.4, 0, 1).toFixed(3);
          line.style.filter = !soft && a > 0.03 ? `blur(${Math.min(a * 16, 10).toFixed(1)}px)` : "none";
        });
        el.style.visibility = Math.abs(i - p) > 0.9 ? "hidden" : "visible";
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

  // Arrow keys while the stage is on screen.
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
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasFinePointer() || motionStore.reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };

  return (
    <div
      ref={rootRef}
      className="work-featured-pin relative isolate overflow-x-clip bg-paper lg:flex lg:min-h-0 lg:flex-col lg:items-stretch lg:justify-start lg:overflow-x-clip lg:pb-0 lg:pt-1"
      aria-roledescription="carousel"
      aria-label={product.work.featuredCarouselLabel}
    >
      <div ref={fitRef} className="pin-fit-inner work-featured-fit container-site relative mx-auto w-full min-h-0 py-4 lg:py-1">
        <div className="work-featured-grid site-product-band grid min-h-0 grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-5 xl:gap-6">
          {/* Visual stage — clipped like #features Product surfaces (8/4 grid) */}
          <div className="work-featured-visual relative isolate order-2 min-h-0 min-w-0 max-w-full overflow-hidden lg:order-2 lg:col-span-8">
            <LiquidBlob
              className="-inset-x-[8%] -inset-y-[12%] hidden overflow-hidden lg:block"
              tone="light"
              seed={3.3}
              amp={0.07}
              phaseRef={phase}
              speed={0.18}
              rim={false}
            />
            <div
              ref={stageRef}
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (drag.current = null)}
              onPointerMove={onPointerMove}
              className="work-featured-stage work-featured-preview-wrap group relative mx-auto aspect-[16/10] w-full max-w-xl cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing lg:mx-0 lg:max-w-none [touch-action:pan-y]"
              style={{ perspective: 1500, ["--px" as string]: 0, ["--py" as string]: 0 }}
            >
              {items.map((p, i) => (
                <div
                  key={p.slug}
                  data-feat-visual
                  className="absolute inset-0 overflow-hidden rounded-[22px] border border-ink/10 shadow-[0_40px_90px_-40px_rgba(17,19,24,0.55)] will-change-[transform,filter,opacity] md:rounded-[28px]"
                  style={{ opacity: i === 0 ? 1 : 0, visibility: i === 0 ? "visible" : "hidden" }}
                >
                  <ProductVisual project={p} variant="stage" />
                </div>
              ))}
            </div>
          </div>

          {/* Text — every product's copy is stacked in one cell and crossfades line by line. */}
          <div className="work-featured-copy relative order-1 z-[1] min-h-0 min-w-0 lg:order-1 lg:col-span-4">
            <div className="work-featured-head mb-3 flex items-end justify-between gap-4 md:mb-4">
              <div className="flex items-end gap-3">
                <span className="work-featured-index heading relative block h-[1em] overflow-hidden text-[56px] leading-none tracking-[-0.05em] text-ink md:text-[72px]">
                  <span data-feat-numbers className="block will-change-transform">
                    {items.map((_, i) => (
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

            <div className="work-featured-copy-stack relative grid min-h-0">
              {items.map((p, i) => {
                const isActive = i === active;
                return (
                  <div
                    key={p.slug}
                    data-feat-text
                    className={`[grid-area:1/1] ${isActive ? "relative z-[1]" : "pointer-events-none absolute inset-0 z-0"}`}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${n}: ${p.title}`}
                    aria-hidden={!isActive}
                    style={{ visibility: i === 0 ? "visible" : "hidden" }}
                  >
                    <p data-feat-line className="label-mono mb-4 flex items-center gap-2 text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                      {p.categoryLabel}
                    </p>
                    <h3 data-feat-line className="heading mb-3 text-[32px] leading-[1.02] tracking-[-0.04em] text-ink md:text-[44px]">
                      {p.title}
                    </h3>
                    <p data-feat-line className="mb-4 text-[17px] font-medium text-ink md:text-[18px]">
                      {p.tagline}
                    </p>
                    <p data-feat-line className="mb-6 text-[15px] leading-[1.7] text-ink-muted">
                      {p.description}
                    </p>
                    <div data-feat-line className="mb-6 flex flex-wrap gap-1.5">
                      {p.stack.slice(0, 5).map((t) => (
                        <span key={t} className="rounded-full border border-light-border px-2.5 py-1 font-mono text-[12px] text-ink-muted">
                          {t}
                        </span>
                      ))}
                    </div>
                    {p.results.length > 0 && (
                      <ul data-feat-line className="mb-6 space-y-1">
                        {p.results.map((r) => (
                          <li key={r} className="text-[14px] text-ink">
                            {r}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div data-feat-line className="flex flex-wrap items-center gap-3"
                      ref={(el) => {
                        el?.toggleAttribute("inert", !isActive);
                      }}
                    >
                      <PillButton
                        href={routes.work(p.slug)}
                        label={product.work.viewCaseStudy}
                        tone="solid"
                        size="md"
                        onClick={saveSiteReturnScroll}
                      />
                      {p.link ? (
                        <PillButton
                          href={resolveProjectLink(p.link, localizedPath)!}
                          label={
                            isExternalProjectLink(p.link) ? product.work.visitLive : product.work.openInEury
                          }
                          tone="outline"
                          size="md"
                          external={isExternalProjectLink(p.link)}
                        />
                      ) : (
                        <span className="label-mono px-2 text-ink-muted">
                          {p.status === "proprietary" ? product.work.statusProprietary : product.work.statusInternal}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Morphing progress */}
            <div className="work-featured-progress mt-6 flex shrink-0 items-center gap-4 md:mt-7">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose product">
                {items.map((p, i) => (
                  <button
                    key={p.slug}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`Show ${p.title}`}
                    onClick={() => go(i)}
                    className="group grid h-11 min-w-[28px] place-items-center"
                  >
                    <span data-feat-dot className="block h-1.5 w-2.5 rounded-full bg-ink/20 transition-colors group-hover:bg-ink/40" />
                  </button>
                ))}
              </div>
              <span className="relative h-px flex-1 overflow-hidden bg-ink/10">
                <span data-feat-fill className="absolute inset-0 origin-left scale-x-0 bg-ink" />
              </span>
              <span className="label-mono hidden text-[11px] text-ink-muted lg:inline">{product.work.scrollHint}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MoreWork() {
  return <ProductExploreList showFilters showListHeader previewCount={2} className="pb-20 md:pb-28" />;
}

export function WorkSection() {
  const { product } = useSiteCopy();
  const featured = useMemo(
    () => localizeProjectList(getFeaturedProjects(), product.work.products),
    [product.work.products],
  );

  return (
    <section id="work" data-nav-theme="light" className="relative scroll-mt-20 bg-paper">
      <div className="container-site pb-6 pt-24 md:pb-10 md:pt-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal kind="drift">
              <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
                <span className="h-px w-8 bg-accent" aria-hidden />
                {product.work.label}
              </p>
            </Reveal>
            <MaskLines
              className="heading text-[52px] leading-[0.95] tracking-[-0.045em] text-ink sm:text-[72px] md:text-[96px]"
              lines={[
                product.headlines.work.primary,
                <span key="w" className="text-ink-muted">{product.headlines.work.accent}</span>,
              ]}
            />
          </div>
          <Reveal kind="blur" delay={0.15} className="lg:col-span-4 lg:pb-3">
            <p className="max-w-sm text-[16px] text-ink-muted md:text-[17px]">
              {product.work.description}
            </p>
          </Reveal>
        </div>
      </div>

      <div className="pt-4 lg:pt-0">
        <FeaturedStage items={featured} />
      </div>

      <MoreWork />
    </section>
  );
}
