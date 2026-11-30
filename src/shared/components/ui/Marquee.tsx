"use client";

import { type ReactNode } from "react";

export function Marquee({
  children,
  speed = 40,
  reverse = false,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={`marquee-container overflow-hidden ${className}`}>
      <div
        className={`marquee-track flex w-max gap-4 ${reverse ? "marquee-reverse" : ""}`}
        style={{ "--marquee-speed": `${speed}s` } as React.CSSProperties}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
