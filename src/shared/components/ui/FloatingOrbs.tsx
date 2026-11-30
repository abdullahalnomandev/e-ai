"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/shared/hooks/useReducedMotion";

type Orb = {
  className: string;
  duration: number;
  delay?: number;
};

const defaultOrbs: Orb[] = [
  { className: "left-[8%] top-[15%] h-64 w-64 bg-accent/10", duration: 8 },
  { className: "right-[10%] top-[35%] h-48 w-48 bg-accent-orange/8", duration: 10, delay: 1 },
  { className: "bottom-[20%] left-[35%] h-32 w-32 bg-accent/8", duration: 7, delay: 0.5 },
];

export function FloatingOrbs({ orbs = defaultOrbs }: { orbs?: Orb[] }) {
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${orb.className}`}
          animate={{ y: [0, -18, 0], x: [0, i % 2 === 0 ? 10 : -10, 0], scale: [1, 1.06, 1] }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: orb.delay ?? 0,
          }}
        />
      ))}
    </div>
  );
}
