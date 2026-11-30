"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "@/shared/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type SectionRevealProps = {
  children: ReactNode;
  className?: string;
};

/**
 * GSAP + ScrollTrigger powered reveal for section title blocks — the label
 * chip slides in, the heading rises out of a blur, and any description
 * paragraphs settle in behind it, once the block is ~85% into the viewport.
 * Drop-in replacement for FadeIn around a label/h2/p title group.
 */
export function SectionReveal({ children, className = "" }: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      const labels = ref.current.querySelectorAll(".label-accent");
      const headings = ref.current.querySelectorAll("h2");
      const paragraphs = Array.from(ref.current.querySelectorAll("p")).filter(
        (p) => !p.classList.contains("label-accent")
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        defaults: { ease: "power3.out" },
      });

      if (labels.length) {
        tl.from(labels, { opacity: 0, x: -16, duration: 0.5 });
      }
      if (headings.length) {
        tl.from(
          headings,
          { opacity: 0, y: 36, filter: "blur(10px)", duration: 0.8 },
          labels.length ? "-=0.25" : 0
        );
      }
      if (paragraphs.length) {
        tl.from(
          paragraphs,
          { opacity: 0, y: 18, duration: 0.6, stagger: 0.08 },
          "-=0.45"
        );
      }
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
