import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionStore, smoothstep } from "@/features/site/lib/motion";
import { SITE_PIN_FLOW_MQ, SITE_PIN_MQ } from "@/features/site/lib/sectionSpy";

gsap.registerPlugin(ScrollTrigger);

type SlideScrollOptions = {
  root: HTMLElement;
  slideCount: number;
  target: { current: number };
  stRef?: { current: ScrollTrigger | null };
  pinStep?: number;
  flowStep?: number;
  pinMedia?: string;
  flowMedia?: string;
  pinStart?: string;
  /** In-flow scrub (phones / very short height) — align with pinned feel when set. */
  flowStart?: string;
  smooth?: { in: number; out: number };
};

function mapProgress(progress: number, n: number, smoothIn: number, smoothOut: number) {
  if (n <= 1) return 0;
  const raw = progress * (n - 1);
  const seg = Math.min(Math.floor(raw), n - 2);
  return seg + smoothstep(smoothIn, smoothOut, raw - seg);
}

/** Pinned runway on large screens; scrubbed slide index on smaller viewports. */
export function attachEurySlideScroll({
  root,
  slideCount: n,
  target,
  stRef,
  pinStep = 90,
  flowStep = 55,
  pinMedia = SITE_PIN_MQ,
  flowMedia = SITE_PIN_FLOW_MQ,
  pinStart = "top top",
  flowStart,
  smooth = { in: 0.22, out: 0.78 },
}: SlideScrollOptions) {
  if (motionStore.reduced || n <= 1) return () => {};

  const mm = gsap.matchMedia();
  mm.add(
    {
      pinned: pinMedia,
      flow: flowMedia,
    },
    (ctx) => {
      const pinned = !!ctx.conditions?.pinned;
      const flowRunway = n <= 1 ? 120 : Math.max(150, (n - 1) * flowStep + Math.round(flowStep * 0.65));
      const st = ScrollTrigger.create({
        trigger: root,
        start: pinned ? pinStart : (flowStart ?? "top 78%"),
        end: pinned ? `+=${(n - 1) * pinStep}%` : `+=${flowRunway}%`,
        pin: pinned,
        anticipatePin: pinned ? 1 : 0,
        scrub: 0.45,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          target.current = mapProgress(self.progress, n, smooth.in, smooth.out);
        },
      });
      if (stRef) stRef.current = st;
      return () => {
        if (stRef) stRef.current = null;
        st.kill();
      };
    },
    root
  );

  return () => mm.revert();
}
