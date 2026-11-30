"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_NAV_BAR_PX, SITE_PIN_MQ } from "@/features/site/lib/sectionSpy";

gsap.registerPlugin(ScrollTrigger);

/**
 * Shrink a desktop pin scene when the viewport is shorter than the unscaled layout
 * (browser zoom / short laptop). Tall screens stay at scale 1 — layout unchanged.
 */
export type PinFitScaleOptions = {
  /** Space reserved below the nav (px). */
  reservePx?: number;
  minScale?: number;
  /** When this value changes, re-measure (e.g. pinned slide copy height). */
  recalcKey?: unknown;
};

export function usePinFitScale(
  pinRef: RefObject<HTMLElement | null>,
  innerRef: RefObject<HTMLElement | null>,
  opts?: PinFitScaleOptions
) {
  const reservePx = opts?.reservePx ?? 16;
  const minScale = opts?.minScale ?? 0.55;
  const recalcKey = opts?.recalcKey;
  useLayoutEffect(() => {
    const pin = pinRef.current;
    const inner = innerRef.current;
    if (!pin || !inner) return;

    const mq = window.matchMedia(SITE_PIN_MQ);
    let applying = false;
    let last = "1";
    let refreshTimer: number | undefined;

    const schedulePinRefresh = () => {
      if (refreshTimer) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        refreshTimer = undefined;
        ScrollTrigger.refresh();
      }, 150);
    };

    const apply = () => {
      if (applying) return;
      applying = true;

      const finish = (next: string) => {
        const prev = parseFloat(last);
        const value = parseFloat(next);
        if (next !== last) {
          last = next;
          inner.style.setProperty("--pin-fit-scale", next);
          if (Math.abs(value - prev) > 0.02) {
            schedulePinRefresh();
          }
        }
        applying = false;
      };

      if (!mq.matches) {
        finish("1");
        return;
      }

      inner.style.setProperty("--pin-fit-scale", "1");
      window.requestAnimationFrame(() => {
        const avail = Math.max(160, window.innerHeight - SITE_NAV_BAR_PX - reservePx);
        const content = Math.max(inner.scrollHeight, inner.getBoundingClientRect().height);
        const next = content > 1 ? Math.min(1, Math.max(minScale, avail / content)).toFixed(4) : "1";
        finish(next);
      });
    };

    apply();
    window.addEventListener("resize", apply);
    window.visualViewport?.addEventListener("resize", apply);
    mq.addEventListener("change", apply);
    const t1 = window.setTimeout(apply, 80);
    const t2 = window.setTimeout(apply, 420);
    // Web fonts swap in after the first measurement; re-measure once they are ready.
    let fontsDisposed = false;
    void document.fonts?.ready.then(() => {
      if (!fontsDisposed) apply();
    });

    return () => {
      window.removeEventListener("resize", apply);
      window.visualViewport?.removeEventListener("resize", apply);
      mq.removeEventListener("change", apply);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      if (refreshTimer) window.clearTimeout(refreshTimer);
      fontsDisposed = true;
      inner.style.removeProperty("--pin-fit-scale");
    };
  }, [pinRef, innerRef, minScale, reservePx, recalcKey]);
}
