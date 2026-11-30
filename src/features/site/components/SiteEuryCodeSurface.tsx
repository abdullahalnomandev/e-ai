"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export function SiteEuryCodeSurface({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.querySelectorAll("section[id]").forEach((section) => {
      if (section.id === "cta") {
        section.setAttribute("data-nav-theme", "dark");
        return;
      }
      if (!section.getAttribute("data-nav-theme")) {
        section.setAttribute("data-nav-theme", "light");
      }
    });
  }, []);

  return (
    <div ref={rootRef} className="site-eury-code-surface bg-paper text-ink">
      {children}
    </div>
  );
}
