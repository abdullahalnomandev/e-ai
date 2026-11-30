import {
  useCallback,
  useEffect,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";

const INERTIA_MARK = "data-drag-inertia";
const DRAG_THRESHOLD = 4;
const VELOCITY_WINDOW_MS = 90;
/** Fraction of velocity kept per 60fps frame while coasting. */
const FRICTION = 0.95;
const MIN_FLING = 0.08;

type Options = {
  ignoreSelector?: string;
  snapSelector?: string;
};

type DragScrollHandlers = {
  onPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
  onPointerMove: (event: ReactPointerEvent<HTMLElement>) => void;
  onPointerUp: (event: ReactPointerEvent<HTMLElement>) => void;
  onPointerCancel: (event: ReactPointerEvent<HTMLElement>) => void;
  onClickCapture: (event: ReactMouseEvent<HTMLElement>) => void;
};

type Sample = { x: number; t: number };

type DragSession = {
  pointerId: number;
  startX: number;
  startScroll: number;
  dragging: boolean;
  samples: Sample[];
};

function clampScroll(el: HTMLElement, value: number) {
  return Math.max(0, Math.min(Math.max(0, el.scrollWidth - el.clientWidth), value));
}

function snapTarget(el: HTMLElement, selector: string, projected: number): number {
  const items = el.querySelectorAll<HTMLElement>(selector);
  if (!items.length) return clampScroll(el, projected);

  const origin = el.getBoundingClientRect().left - el.scrollLeft;
  let best = projected;
  let bestDist = Number.POSITIVE_INFINITY;
  items.forEach((item) => {
    const left = item.getBoundingClientRect().left - origin;
    const dist = Math.abs(left - projected);
    if (dist < bestDist) {
      bestDist = dist;
      best = left;
    }
  });
  return clampScroll(el, best);
}

/**
 * Mouse drag-to-scroll with fling + snap. Touch and pen use native scrolling,
 * which already has OS momentum.
 */
export function useHorizontalDragScroll<T extends HTMLElement>(
  ref: RefObject<T | null>,
  {
    ignoreSelector = "button, a, input, textarea, select, label",
    snapSelector = ".site-pricing-card",
  }: Options = {},
): DragScrollHandlers {
  const sessionRef = useRef<DragSession | null>(null);
  const animRaf = useRef(0);
  const suppressClick = useRef(false);

  const stopAnimation = useCallback(() => {
    cancelAnimationFrame(animRaf.current);
    animRaf.current = 0;
    ref.current?.removeAttribute(INERTIA_MARK);
  }, [ref]);

  useEffect(() => stopAnimation, [stopAnimation]);

  /** Single eased glide to the snap point the fling would land near. */
  const glideTo = useCallback(
    (el: HTMLElement, target: number, velocity: number) => {
      const from = el.scrollLeft;
      const distance = target - from;
      if (Math.abs(distance) < 1) {
        el.removeAttribute(INERTIA_MARK);
        return;
      }

      const speed = Math.abs(velocity);
      const duration = Math.min(700, Math.max(260, Math.abs(distance) / Math.max(speed, 0.6) * 1.6));
      const start = performance.now();
      el.setAttribute(INERTIA_MARK, "1");

      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.scrollLeft = from + distance * eased;
        if (t < 1) {
          animRaf.current = requestAnimationFrame(step);
        } else {
          animRaf.current = 0;
          el.removeAttribute(INERTIA_MARK);
        }
      };
      animRaf.current = requestAnimationFrame(step);
    },
    [],
  );

  const onPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      const el = ref.current;
      if (!el || event.pointerType !== "mouse" || event.button !== 0) return;
      if ((event.target as HTMLElement | null)?.closest(ignoreSelector)) return;
      if (el.scrollWidth - el.clientWidth < 1) return;

      stopAnimation();
      suppressClick.current = false;
      sessionRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startScroll: el.scrollLeft,
        dragging: false,
        samples: [{ x: event.clientX, t: event.timeStamp }],
      };
    },
    [ignoreSelector, ref, stopAnimation],
  );

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      const el = ref.current;
      const session = sessionRef.current;
      if (!el || !session || event.pointerId !== session.pointerId) return;

      const offset = event.clientX - session.startX;
      if (!session.dragging) {
        if (Math.abs(offset) < DRAG_THRESHOLD) return;
        session.dragging = true;
        session.startX = event.clientX;
        session.startScroll = el.scrollLeft;
        el.classList.add("is-drag-scroll-dragging");
        try {
          el.setPointerCapture(event.pointerId);
        } catch {
          /* pointer already gone */
        }
      }

      event.preventDefault();
      el.scrollLeft = clampScroll(el, session.startScroll - (event.clientX - session.startX));

      session.samples.push({ x: event.clientX, t: event.timeStamp });
      const cutoff = event.timeStamp - VELOCITY_WINDOW_MS;
      while (session.samples.length > 2 && session.samples[0].t < cutoff) {
        session.samples.shift();
      }
    },
    [ref],
  );

  const finish = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      const el = ref.current;
      const session = sessionRef.current;
      if (!session || event.pointerId !== session.pointerId) return;
      sessionRef.current = null;
      if (!el || !session.dragging) return;

      el.classList.remove("is-drag-scroll-dragging");
      try {
        el.releasePointerCapture(session.pointerId);
      } catch {
        /* already released */
      }
      suppressClick.current = true;

      const first = session.samples[0];
      const last = session.samples[session.samples.length - 1];
      const dt = last.t - first.t;
      const recent = event.timeStamp - last.t < 60;
      const velocity = recent && dt > 0 ? -(last.x - first.x) / dt : 0;

      // Distance a 60fps geometric decay would travel: v * frame / (1 - friction).
      const travel = Math.abs(velocity) > MIN_FLING ? (velocity * 16.67) / (1 - FRICTION) : 0;
      const target = snapTarget(el, snapSelector, el.scrollLeft + travel);
      glideTo(el, target, velocity);
    },
    [glideTo, ref, snapSelector],
  );

  const onClickCapture = useCallback((event: ReactMouseEvent<HTMLElement>) => {
    if (!suppressClick.current) return;
    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  }, []);

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: finish,
    onPointerCancel: finish,
    onClickCapture,
  };
}
