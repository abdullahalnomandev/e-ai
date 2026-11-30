"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, Check, ChevronDown } from "lucide-react";
import { useContent, useLocale } from "@/shared/components/LocaleProvider";
import { formatDisplayNumber } from "@/shared/lib/format-display-number";
import { isBangladeshDeployment } from "@/shared/lib/define-country";
import {
  PAY_TODAY_DEFAULT_SELECTION,
  PAY_TODAY_TOOLS,
  type PayTodayToolId,
} from "@/features/site/components/pricing/pricing-pay-today-tools";

function useAnimatedNumber(value: number, duration = 600) {
  const [display, setDisplay] = useState(value);
  const displayRef = useRef(value);

  useEffect(() => {
    const from = displayRef.current;
    if (from === value) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      displayRef.current = value;
      setDisplay(value);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(from + (value - from) * eased);
      displayRef.current = next;
      setDisplay(next);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);

  return display;
}

export function PricingPayTodayPanel() {
  const locale = useLocale();
  const { sections } = useContent();
  const copy = sections.pricing.payToday;
  const useBdt = isBangladeshDeployment();

  const [selected, setSelected] = useState<Set<PayTodayToolId>>(
    () => new Set(PAY_TODAY_DEFAULT_SELECTION),
  );
  const toggle = (id: PayTodayToolId) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        if (next.size <= 3) return prev;
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const selectedTools = useMemo(
    () => PAY_TODAY_TOOLS.filter((t) => selected.has(t.id)),
    [selected],
  );

  const toolAmount = (tool: (typeof PAY_TODAY_TOOLS)[number]) =>
    useBdt ? tool.monthlyBdt : tool.monthlyUsd;
  const paidTools = selectedTools.filter((t) => toolAmount(t) > 0);
  const total = paidTools.reduce((sum, t) => sum + toolAmount(t), 0);
  const bills = paidTools.length;
  const logins = selectedTools.length;
  const animatedTotal = useAnimatedNumber(total);

  /** `amount` is already normalized by `toolAmount`; formatting must not rescale it again. */
  const formatMoney = (amount: number) => {
    if (amount <= 0) return copy.free;
    return `${useBdt ? "৳" : "$"}${formatDisplayNumber(amount, locale)}`;
  };

  const scrollRef = useRef<HTMLDivElement>(null);
  const [moreCount, setMoreCount] = useState(0);

  const refreshMoreCount = useCallback(() => {
    const el = scrollRef.current;
    if (!el) {
      setMoreCount(0);
      return;
    }
    const viewportBottom = el.getBoundingClientRect().bottom;
    const rows = el.querySelectorAll<HTMLElement>(".site-pricing-pay-today-panel__line");
    let hidden = 0;
    rows.forEach((row) => {
      if (row.getBoundingClientRect().top >= viewportBottom - 2) hidden += 1;
    });
    setMoreCount(hidden);
  }, []);

  useEffect(() => {
    refreshMoreCount();
    const el = scrollRef.current;
    if (!el) return;

    let target = el.scrollTop;
    let frame = 0;

    const step = () => {
      const diff = target - el.scrollTop;
      if (Math.abs(diff) < 0.5) {
        el.scrollTop = target;
        frame = 0;
        return;
      }
      el.scrollTop += diff * 0.18;
      frame = requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      const max = el.scrollHeight - el.clientHeight;
      if (max <= 1) return;
      if (!frame) target = el.scrollTop;
      const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
      const canScrollUp = target > 0;
      const canScrollDown = target < max - 1;
      if ((delta < 0 && canScrollUp) || (delta > 0 && canScrollDown)) {
        event.preventDefault();
        event.stopPropagation();
        target = Math.max(0, Math.min(max, target + delta));
        if (!frame) frame = requestAnimationFrame(step);
      }
    };

    el.addEventListener("scroll", refreshMoreCount, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });
    const observer = new ResizeObserver(refreshMoreCount);
    observer.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", refreshMoreCount);
      el.removeEventListener("wheel", onWheel);
      observer.disconnect();
    };
  }, [refreshMoreCount, selectedTools.length]);

  const scrollListMore = () => {
    scrollRef.current?.scrollBy({ top: 120, behavior: "smooth" });
  };

  return (
    <article
      tabIndex={0}
      aria-label={copy.badge}
      className="site-pricing-card glow-border site-pricing-pay-today-panel site-pricing-pay-today-panel--focusable flex h-full min-h-[28rem] w-full min-w-0 flex-col rounded-2xl md:min-h-[30rem]"
    >
      <header className="site-pricing-pay-today-panel__head">
        <span className="site-pricing-pay-today-panel__badge">
          <AlertCircle size={13} strokeWidth={2.25} aria-hidden />
          {copy.badge}
        </span>
        <span
          className="site-pricing-pay-today-panel__tools-count"
          aria-label={copy.toolsCount.replace("{count}", String(selectedTools.length))}
        >
          <span className="site-pricing-pay-today-panel__tools-count-value">
            {selectedTools.length}
          </span>
          <span className="site-pricing-pay-today-panel__tools-count-suffix">
            {copy.toolsCount.replace(/\{count\}\s*/, "")}
          </span>
        </span>
      </header>

      <p className="site-pricing-pay-today-panel__prompt">{copy.prompt}</p>

      <div className="site-pricing-pay-today-panel__body">
        <div className="site-pricing-pay-today-panel__grid-wrap" data-lenis-prevent>
          <div
            className="site-pricing-pay-today-panel__grid"
            role="group"
            aria-label={copy.prompt}
          >
            {PAY_TODAY_TOOLS.map((tool) => {
              const on = selected.has(tool.id);
              const Icon = tool.Icon;
              return (
                <button
                  key={tool.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(tool.id)}
                  className={`site-pricing-pay-today-panel__tile${on ? " is-on" : ""}`}
                >
                  <Icon size={26} aria-hidden />
                  {on ? (
                    <span className="site-pricing-pay-today-panel__tile-check" aria-hidden>
                      <Check size={11} strokeWidth={3} />
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={scrollRef}
          className="site-pricing-pay-today-panel__scroll-wrap"
          data-lenis-prevent
        >
          <ul className="site-pricing-pay-today-panel__lines">
            {selectedTools.map((tool) => (
              <li key={tool.id} className="site-pricing-pay-today-panel__line">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="site-pricing-pay-today-panel__line-icon">
                    <tool.Icon size={14} aria-hidden />
                  </span>
                  <span className="truncate text-ink">{tool.listLabel}</span>
                </span>
                <span className="site-pricing-pay-today-panel__line-price tabular-nums">
                  {formatMoney(toolAmount(tool))}
                </span>
              </li>
            ))}
          </ul>
          {moreCount > 0 ? (
            <button
              type="button"
              className="site-pricing-pay-today-panel__more"
              onClick={scrollListMore}
            >
              {copy.more.replace("{count}", String(moreCount))}
              <ChevronDown size={12} strokeWidth={2.5} aria-hidden />
            </button>
          ) : null}
        </div>
      </div>

      <div className="site-pricing-pay-today-panel__footer">
        <div className="site-pricing-pay-today-panel__total">
          <div className="site-pricing-pay-today-panel__total-copy">
            <p className="site-pricing-pay-today-panel__total-label">{copy.total}</p>
            <p className="site-pricing-pay-today-panel__total-footnote">
              {copy.totalFootnote
                .replace("{logins}", String(logins))
                .replace("{bills}", String(bills))}
            </p>
          </div>
          <p className="site-pricing-pay-today-panel__total-value tabular-nums">
            {formatMoney(animatedTotal)}
            <span className="site-pricing-pay-today-panel__total-suffix">{copy.perMonth}</span>
          </p>
        </div>

        <p className="site-pricing-pay-today-panel__eury">{copy.euryHint}</p>
      </div>
    </article>
  );
}