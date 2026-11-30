"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/shared/hooks/useReducedMotion";

/**
 * Wraps interactive content and gently pulls it toward the cursor while hovered
 * — the "magnetic button" effect common on premium marketing sites. Falls back
 * to a static wrapper under reduced-motion.
 */
export function Magnetic({
  children,
  className = "",
  strength = 0.35,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    ref.current.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate(0, 0)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={className}
      style={{ transition: "transform 0.25s cubic-bezier(0.21,0.47,0.32,0.98)" }}
    >
      {children}
    </div>
  );
}
