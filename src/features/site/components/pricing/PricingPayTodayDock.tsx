"use client";

import { type RefObject, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, type Variants } from "framer-motion";
import { PricingPayTodayPanel } from "@/features/site/components/pricing/PricingPayTodayPanel";
import { useReducedMotion } from "@/shared/hooks/useReducedMotion";
import { getLenisInstance, SITE_NAV_BAR_PX } from "@/features/site/lib/sectionSpy";

const DESKTOP_MQ = "(min-width: 1024px)";
const ENTER_SCALE = 0.94;
const LAND_EASE = [0.19, 1, 0.28, 1] as const;
const LIFT_EASE = [0.45, 0, 0.55, 1] as const;
const LAND_DURATION = 1.18;
const LIFT_DURATION = 0.72;
const DROP_OFFSET = "-32vh";
/** Open only when the plan row is clearly on screen — avoids flicker at the header/toggles edge. */
const DOCK_OPEN_RATIO = 0.34;
const DOCK_CLOSE_RATIO = 0.1;

type Props = {
  sectionRef: RefObject<HTMLElement | null>;
  plansTriggerRef?: RefObject<HTMLElement | null>;
  triggerRef?: RefObject<HTMLElement | null>;
  railRef: RefObject<HTMLElement | null>;
  mobileSlotRef: RefObject<HTMLElement | null>;
  enabled?: boolean;
  /** Easier open threshold on `/pricing` (hero above plans). */
  relaxedDockOpen?: boolean;
  onLayoutOpenChange?: (open: boolean, enterBeat: number) => void;
};

function plansVisibleRatio(el: HTMLElement): number {
  const nav = SITE_NAV_BAR_PX;
  const r = el.getBoundingClientRect();
  if (r.bottom <= nav + 48 || r.top >= window.innerHeight) return 0;
  const visible = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, nav);
  return visible / Math.max(r.height, 1);
}

function shouldOpenPayTodayDock(el: HTMLElement, relaxed = false): boolean {
  if (relaxed) {
    const nav = SITE_NAV_BAR_PX;
    const r = el.getBoundingClientRect();
    return r.bottom > nav + 64 && r.top < window.innerHeight - 48;
  }
  return plansVisibleRatio(el) >= DOCK_OPEN_RATIO;
}

function shouldClosePayTodayDock(el: HTMLElement): boolean {
  return plansVisibleRatio(el) <= DOCK_CLOSE_RATIO;
}

export function PricingPayTodayDock({
  sectionRef,
  plansTriggerRef,
  triggerRef,
  railRef,
  mobileSlotRef,
  enabled = true,
  relaxedDockOpen = false,
  onLayoutOpenChange,
}: Props) {
  const reduced = useReducedMotion();
  const [inSection, setInSection] = useState(false);
  const [enterBeat, setEnterBeat] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [portalEl, setPortalEl] = useState<HTMLElement | null>(null);
  const inSectionRef = useRef(false);
  const enterBeatRef = useRef(0);
  const isDesktopRef = useRef(false);

  const panelVariants: Variants = useMemo(
    () =>
      reduced
        ? {
          hidden: { opacity: 0, visibility: "hidden" },
          visible: { opacity: 1, visibility: "visible" },
        }
        : {
          hidden: {
            opacity: 0,
            y: DROP_OFFSET,
            scale: ENTER_SCALE,
            filter: "blur(6px)",
            pointerEvents: "none",
            transition: {
              y: { duration: LIFT_DURATION, ease: LIFT_EASE },
              opacity: { duration: LIFT_DURATION * 0.85, ease: LIFT_EASE },
              scale: { duration: LIFT_DURATION, ease: LIFT_EASE },
              filter: { duration: LIFT_DURATION * 0.7, ease: LIFT_EASE },
            },
          },
          visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            pointerEvents: "auto",
            transition: {
              y: { duration: LAND_DURATION, ease: LAND_EASE },
              scale: { duration: LAND_DURATION, ease: LAND_EASE },
              opacity: { duration: LAND_DURATION * 0.72, delay: 0.06, ease: LAND_EASE },
              filter: { duration: LAND_DURATION * 0.65, delay: 0.04, ease: LAND_EASE },
            },
          },
        },
    [reduced],
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const apply = () => {
      isDesktopRef.current = mq.matches;
      setIsDesktop(mq.matches);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!enabled) {
      inSectionRef.current = false;
      setInSection(false);
      return;
    }

    const target = relaxedDockOpen
      ? sectionRef.current ?? plansTriggerRef?.current ?? triggerRef?.current
      : plansTriggerRef?.current ?? sectionRef.current ?? triggerRef?.current;
    if (!target) return;

    const applyVisible = (visible: boolean) => {
      if (visible === inSectionRef.current) return;
      // In the mobile slot the panel sits in normal flow above the plans, so collapsing it moves
      // the trigger back into view and reopens it in a loop.
      if (!visible && !isDesktopRef.current) return;
      inSectionRef.current = visible;
      setInSection(visible);
      if (visible) {
        enterBeatRef.current += 1;
        setEnterBeat(enterBeatRef.current);
      }
    };

    const syncVisibility = () => {
      if (!inSectionRef.current) {
        if (shouldOpenPayTodayDock(target, relaxedDockOpen)) applyVisible(true);
        return;
      }
      if (!relaxedDockOpen && shouldClosePayTodayDock(target)) applyVisible(false);
      if (relaxedDockOpen) {
        const r = target.getBoundingClientRect();
        if (r.bottom < SITE_NAV_BAR_PX + 32 || r.top > window.innerHeight) applyVisible(false);
      }
    };

    const observer = new IntersectionObserver(
      () => {
        syncVisibility();
      },
      {
        root: null,
        rootMargin: `-${SITE_NAV_BAR_PX}px 0px -8% 0px`,
        threshold: [0, 0.08, 0.12, 0.2, DOCK_CLOSE_RATIO, DOCK_OPEN_RATIO, 0.45, 0.65, 0.85, 1],
      },
    );

    observer.observe(target);

    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        syncVisibility();
      });
    };

    syncVisibility();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const lenis = getLenisInstance();
    lenis?.on?.("scroll", onScroll);

    return () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      lenis?.off?.("scroll", onScroll);
    };
  }, [enabled, plansTriggerRef, relaxedDockOpen, sectionRef, triggerRef]);

  useEffect(() => {
    if (!enabled) {
      onLayoutOpenChange?.(false, 0);
      return;
    }
    onLayoutOpenChange?.(inSection, enterBeat);
  }, [enabled, inSection, enterBeat, onLayoutOpenChange]);

  useLayoutEffect(() => {
    if (!mounted || !enabled) {
      setPortalEl(null);
      return;
    }
    if (isDesktop) {
      setPortalEl(railRef.current);
      return;
    }
    setPortalEl(mobileSlotRef.current);
  }, [mounted, isDesktop, enabled, railRef, mobileSlotRef]);

  const dock = (
    <div
      className={`site-pricing-pay-today-dock${inSection ? " is-open" : ""}`}
      aria-live="polite"
    >
      <motion.div
        key={enterBeat}
        className="site-pricing-pay-today-dock__inner"
        layout={false}
        initial="hidden"
        animate={inSection ? "visible" : "hidden"}
        variants={panelVariants}
        aria-hidden={!inSection}
      >
        <PricingPayTodayPanel />
      </motion.div>
    </div>
  );

  if (!mounted || !enabled) return null;

  if (portalEl) {
    return createPortal(dock, portalEl);
  }

  return dock;
}