import { useEffect } from "react";

const SMOOTH_MARK = "data-smooth-h-scroll";
/** Per-frame easing at 60fps; scaled by real frame time so it feels the same on 120Hz. */
const WHEEL_EASE = 0.3;

function maxScrollLeft(el: HTMLElement) {
  return Math.max(0, el.scrollWidth - el.clientWidth);
}

function normalize(delta: number, mode: number) {
  if (mode === 1) return delta * 16;
  if (mode === 2) return delta * window.innerWidth * 0.85;
  return delta;
}

/**
 * Horizontal wheel/trackpad scrolling for a card rail.
 * - Trackpad horizontal swipes apply 1:1 (already smooth from the OS).
 * - Mouse wheel with Shift (or tilt wheels) is eased.
 * - Vertical intent is left alone so the page keeps scrolling.
 */
export function useContainedHorizontalWheel(el: HTMLElement | null) {
  useEffect(() => {
    if (!el) return;

    const state = { target: el.scrollLeft, raf: 0, running: false, last: 0 };

    const stop = () => {
      cancelAnimationFrame(state.raf);
      state.running = false;
      el.removeAttribute(SMOOTH_MARK);
    };

    const tick = (now: number) => {
      const dt = state.last ? Math.min(64, now - state.last) : 16.67;
      state.last = now;
      const diff = state.target - el.scrollLeft;

      if (Math.abs(diff) < 0.5) {
        el.scrollLeft = state.target;
        stop();
        return;
      }

      const ease = 1 - Math.pow(1 - WHEEL_EASE, dt / 16.67);
      el.scrollLeft += diff * ease;
      state.raf = requestAnimationFrame(tick);
    };

    const animate = () => {
      if (state.running) return;
      state.running = true;
      state.last = 0;
      el.setAttribute(SMOOTH_MARK, "1");
      state.raf = requestAnimationFrame(tick);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const max = maxScrollLeft(el);
      if (max < 1) return;
      if (el.classList.contains("is-drag-scroll-dragging")) return;

      const dx = normalize(event.deltaX, event.deltaMode);
      const dy = normalize(event.deltaY, event.deltaMode);
      const horizontal = Math.abs(dx) > Math.abs(dy) * 1.1;
      const shifted = event.shiftKey && dx === 0 && dy !== 0;
      if (!horizontal && !shifted) return;

      const delta = horizontal ? dx : dy;
      const base = state.running ? state.target : el.scrollLeft;
      const next = Math.max(0, Math.min(max, base + delta));
      if (Math.abs(next - base) < 0.01) return;

      event.preventDefault();
      event.stopPropagation();
      el.removeAttribute("data-drag-inertia");

      const isTrackpad = event.deltaMode === 0 && horizontal && Math.abs(delta) < 60;
      if (isTrackpad) {
        stop();
        el.scrollLeft = next;
        state.target = next;
        return;
      }

      state.target = next;
      animate();
    };

    const onScroll = () => {
      if (!state.running) state.target = el.scrollLeft;
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      stop();
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", onScroll);
    };
  }, [el]);
}
