"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/** Pick the item whose trigger row is closest to ~42% viewport height while scrolling. */
export function useScrollSpyIndex(count: number, rootRef: RefObject<HTMLElement | null>, enabled = true) {
  const [active, setActive] = useState(0);
  const userLock = useRef(false);
  const lockTimer = useRef(0);

  const pick = (i: number) => {
    userLock.current = true;
    window.clearTimeout(lockTimer.current);
    lockTimer.current = window.setTimeout(() => {
      userLock.current = false;
    }, 1400);
    setActive(i);
  };

  useEffect(() => {
    if (!enabled || count < 1) return;
    const root = rootRef.current;
    if (!root) return;

    const sync = () => {
      if (userLock.current) return;
      const triggers = root.querySelectorAll<HTMLElement>("[data-spy-item]");
      if (!triggers.length) return;
      const cy = window.innerHeight * 0.42;
      let best = 0;
      let bestDist = Infinity;
      triggers.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const mid = r.top + r.height * 0.5;
        const d = Math.abs(mid - cy);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [count, enabled, rootRef]);

  return { active, pick };
}
