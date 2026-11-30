"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  WORK_FILTERS,
  WorkFilter,
  getProjectsByFilter,
  localizeProjectList,
  LocalizedProject,
  resolveExploreMoreHref,
} from "@/features/site/data/projects";
import { useLocalizedPath } from "@/shared/components/LocaleProvider";
import { ProductVisual } from "@/features/site/components/work/ProductVisual";
import { ArrowIcon } from "@/features/site/components/ui/Button";
import { MaskLines } from "@/features/site/components/ui/Reveal";
import { motionStore } from "@/features/site/lib/motion";
import { saveSiteReturnScroll } from "@/features/site/lib/sectionSpy";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";

const PREVIEW_LERP = 0.16;
const TOUCH_LIFT = 52;
const TOUCH_SLOP = 6;

const pad = (n: number) => String(n).padStart(2, "0");

type Props = {
  /** Show All / Workspace / Apps filter pills */
  showFilters?: boolean;
  /** Rows visible before “show more” */
  previewCount?: number;
  /** Show “Explore more” heading row above the list */
  showListHeader?: boolean;
  className?: string;
};

/** Editorial product index with cursor-following UI preview (Work explore pattern). */
export function ProductExploreList({
  showFilters = false,
  previewCount = 2,
  showListHeader = true,
  className = "",
}: Props) {
  const { routes, product } = useSiteCopy();
  const localizedPath = useLocalizedPath();
  const [filter, setFilter] = useState<WorkFilter>("All");
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState<LocalizedProject | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<LocalizedProject[]>([]);
  const hoveredSlugRef = useRef<string | null>(null);

  const filtered = getProjectsByFilter(filter);
  const visible = expanded ? filtered : filtered.slice(0, previewCount);
  const localizedVisible = useMemo(
    () => localizeProjectList(visible, product.work.products),
    [visible, product.work.products],
  );
  const hiddenCount = Math.max(0, filtered.length - previewCount);

  useEffect(() => {
    projectsRef.current = localizedVisible;
  }, [localizedVisible]);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 50);
    return () => window.clearTimeout(id);
  }, [expanded, filter]);

  useEffect(() => {
    const list = listRef.current;
    const card = previewRef.current;
    if (!list || !card || !("PointerEvent" in window)) return;

    let cx = 0;
    let cy = 0;
    let x = 0;
    let y = 0;
    let kind: "mouse" | "touch" = "mouse";
    let on = false;
    let running = false;
    let last = 0;
    let snap = true;
    let hold = 0;
    let sx = 0;
    let sy = 0;
    let touchId: number | null = null;
    let didPreview = false;
    let ignoreMouseUntil = 0;

    const ac = new AbortController();
    const opt = { signal: ac.signal };
    const optP: AddEventListenerOptions = { signal: ac.signal, passive: true };

    const rowAt = (clientY: number) => {
      const rows = list.querySelectorAll<HTMLElement>("[data-explore-slug]");
      for (const row of rows) {
        const b = row.getBoundingClientRect();
        if (clientY >= b.top && clientY <= b.bottom) return row;
      }
      return null;
    };

    const setRow = (row: HTMLElement | null) => {
      const slug = row?.dataset.exploreSlug ?? null;
      if (hoveredSlugRef.current === slug) return;
      hoveredSlugRef.current = slug;
      setHovered(slug ? (projectsRef.current.find((p) => p.slug === slug) ?? null) : null);
    };

    const targetPos = () => {
      const w = card.offsetWidth;
      const h = card.offsetHeight;
      const m = 8;
      const tx = kind === "touch" ? cx - w / 2 : cx + 28;
      const ty = kind === "touch" ? cy - h - TOUCH_LIFT : cy - 120;
      return {
        x: Math.max(m, Math.min(window.innerWidth - w - m, tx)),
        y: Math.max(m, Math.min(window.innerHeight - h - m, ty)),
      };
    };

    const snapToPointer = () => {
      const t = targetPos();
      x = t.x;
      y = t.y;
      snap = false;
      card.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    };

    const activate = () => {
      if (on) return;
      on = true;
      snap = true;
      if (kind === "touch") didPreview = true;
      snapToPointer();
      setRow(rowAt(cy));
      start();
    };

    const deactivate = () => {
      window.clearTimeout(hold);
      hold = 0;
      touchId = null;
      on = false;
      setRow(null);
    };

    const frame = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      if (on) {
        const t = targetPos();
        if (snap || motionStore.reduced) {
          x = t.x;
          y = t.y;
          snap = false;
        } else {
          const k = 1 - Math.pow(1 - PREVIEW_LERP, dt / 16.667);
          x += (t.x - x) * k;
          y += (t.y - y) * k;
        }
        card.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
        const row = rowAt(cy);
        if (row) setRow(row);
        else if (kind === "mouse") deactivate();
      }
      if (on) requestAnimationFrame(frame);
      else running = false;
    };

    const overRows = (clientY: number) => !!rowAt(clientY);

    list.addEventListener(
      "pointerenter",
      (e) => {
        if (e.pointerType === "touch" || performance.now() < ignoreMouseUntil) return;
        kind = "mouse";
        cx = e.clientX;
        cy = e.clientY;
        if (overRows(cy)) activate();
      },
      optP,
    );

    list.addEventListener(
      "pointermove",
      (e) => {
        cx = e.clientX;
        cy = e.clientY;
        if (e.pointerType !== "touch") {
          if (performance.now() < ignoreMouseUntil) return;
          kind = "mouse";
          if (!on && overRows(cy)) activate();
          else if (on) setRow(rowAt(cy));
          return;
        }
        if (e.pointerId !== touchId) return;
        kind = "touch";
        if (!on && Math.abs(cx - sx) > TOUCH_SLOP && Math.abs(cx - sx) > Math.abs(cy - sy)) {
          window.clearTimeout(hold);
          activate();
        }
      },
      optP,
    );

    list.addEventListener(
      "pointerleave",
      (e) => {
        if (e.pointerType !== "touch") deactivate();
      },
      optP,
    );

    list.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType !== "touch") return;
        kind = "touch";
        touchId = e.pointerId;
        didPreview = false;
        sx = cx = e.clientX;
        sy = cy = e.clientY;
        window.clearTimeout(hold);
        hold = window.setTimeout(() => {
          if (touchId !== null && overRows(cy)) activate();
        }, 140);
      },
      optP,
    );

    for (const type of ["pointerup", "pointercancel"] as const) {
      list.addEventListener(
        type,
        (e) => {
          if (e.pointerType !== "touch") return;
          ignoreMouseUntil = performance.now() + 700;
          deactivate();
        },
        optP,
      );
    }

    list.addEventListener(
      "click",
      (e) => {
        if (!didPreview) return;
        e.preventDefault();
        e.stopPropagation();
        didPreview = false;
      },
      { capture: true, signal: ac.signal },
    );

    list.addEventListener(
      "contextmenu",
      (e) => {
        if (kind === "touch" && touchId !== null) e.preventDefault();
      },
      opt,
    );

    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.hidden) deactivate();
      },
      optP,
    );

    return () => {
      deactivate();
      ac.abort();
    };
  }, []);

  const rememberScroll = () => saveSiteReturnScroll();
  const showMoreParts = product.work.showMore.split("{count}");

  return (
    <div className={`work-explore-more container-site relative ${className}`}>
      {showListHeader ? (
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <MaskLines
            as="h3"
            className="heading text-[40px] leading-[0.98] tracking-[-0.04em] text-ink md:text-[64px]"
            lines={[product.work.moreWork]}
          />
          {showFilters ? (
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
              {WORK_FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => {
                    setFilter(f);
                    setExpanded(false);
                  }}
                  className={`cursor-pointer min-h-[40px] rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300 md:min-h-0 md:px-3.5 md:py-1.5 ${filter === f
                    ? "border-ink bg-ink text-white"
                    : "border-light-border bg-transparent text-ink-muted hover:border-ink/30 hover:text-ink"
                    }`}
                >
                  {f}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      <ul
        ref={listRef}
        className="touch-pan-y select-none border-t border-light-border [-webkit-tap-highlight-color:transparent]"
      >
        {localizedVisible.map((p, i) => {
          const active = hovered?.slug === p.slug;
          const href = resolveExploreMoreHref(p, routes.work(p.slug), localizedPath);
          return (
            <li
              key={p.slug}
              data-explore-slug={p.slug}
              className="animate-[fadeUp_0.7s_cubic-bezier(0.16,1,0.3,1)_both] border-b border-light-border"
              style={{ animationDelay: `${i * 45}ms` }}
            >
              <div className="group relative grid grid-cols-[88px_1fr_auto] items-center gap-4 py-7 md:grid-cols-[48px_1fr_minmax(0,1fr)_40px] md:gap-6 md:py-9">
                <Link
                  href={href}
                  onClick={rememberScroll}
                  className="relative aspect-[4/3] w-[88px] overflow-hidden rounded-[10px] border border-light-border md:hidden"
                  aria-label={p.title}
                >
                  <ProductVisual project={p} />
                </Link>
                <span className="label-mono hidden text-ink-muted md:block">{pad(i + 1)}</span>
                <div className="min-w-0">
                  <Link
                    href={href}
                    onClick={rememberScroll}
                    className={`heading block truncate text-[19px] text-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-active:translate-x-2 md:text-[28px] ${active ? "translate-x-2" : ""}`}
                  >
                    {p.title}
                  </Link>
                  <span className="mt-1 block truncate text-[14px] text-ink-muted md:hidden">{p.categoryLabel}</span>
                </div>
                <span className="hidden truncate text-[14px] text-ink-muted md:block">{p.categoryLabel}</span>
                <Link
                  href={href}
                  onClick={rememberScroll}
                  aria-label={`Open ${p.title}`}
                  className={`grid h-9 w-9 place-items-center rounded-full border transition-all duration-500 group-hover:-rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white group-active:-rotate-45 group-active:border-accent group-active:bg-accent group-active:text-white ${active ? "-rotate-45 border-accent bg-accent text-white" : "border-light-border text-ink"}`}
                >
                  <ArrowIcon className="h-3.5 w-3.5" plain />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>

      {hiddenCount > 0 ? (
        <div className="mt-10 flex justify-center md:mt-12">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="group inline-flex min-h-[52px] cursor-pointer items-center gap-0 rounded-full border border-light-border bg-paper pl-5 pr-1.5 shadow-[0_1px_0_rgba(17,19,24,0.05),0_12px_40px_-28px_rgba(17,19,24,0.18)] transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-ink/20 hover:shadow-[0_1px_0_rgba(17,19,24,0.06),0_20px_50px_-24px_rgba(17,19,24,0.22)] active:scale-[0.98]"
            aria-expanded={expanded}
            aria-label={expanded ? product.work.showLess : product.work.showMore.replace("{count}", String(hiddenCount))}
          >
            <span className="flex items-center gap-2.5 pr-4 text-[14px] font-medium tracking-[-0.01em] text-ink md:text-[15px]">
              {expanded ? (
                product.work.showLess
              ) : (
                <>
                  {showMoreParts[0]?.trim() ? <span>{showMoreParts[0].trim()}</span> : null}
                  <span className="label-mono rounded-full border border-light-border bg-white/80 px-2 py-0.5 text-[11px] text-ink-muted tabular-nums">
                    +{hiddenCount}
                  </span>
                  {showMoreParts[1]?.trim() ? (
                    <span className="text-ink-muted">{showMoreParts[1].trim()}</span>
                  ) : null}
                </>
              )}
            </span>
            <span
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-light-border bg-white/90 text-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-accent group-hover:bg-accent group-hover:text-white"
              aria-hidden
            >
              <svg
                className={`h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${expanded ? "rotate-180" : "group-hover:translate-y-0.5"}`}
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 4.5 6 8l3.5-3.5" />
              </svg>
            </span>
          </button>
        </div>
      ) : null}

      <div ref={previewRef} className="pointer-events-none fixed left-0 top-0 z-40" aria-hidden>
        <div
          className={`work-explore-cursor-preview aspect-[16/10] w-[min(340px,calc(100vw-32px))] overflow-hidden rounded-[18px] border border-ink/10 bg-[#1e1e1e] shadow-[0_30px_70px_-30px_rgba(17,19,24,0.6)] transition-opacity duration-200 ease-out md:w-[min(480px,38vw)] ${hovered ? "opacity-100" : "opacity-0"}`}
        >
          {hovered ? (
            <ProductVisual key={hovered.slug} project={hovered} variant="explore" className="h-full w-full" />
          ) : null}
        </div>
      </div>
    </div>
  );
}