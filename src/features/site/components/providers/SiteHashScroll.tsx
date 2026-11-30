"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isSiteInPageNav } from "@/features/site/lib/routes";
import {
  applySiteLocationHash,
  applySiteReturnScroll,
  resolveSiteSectionId,
  scrollSiteToSection,
} from "@/features/site/lib/sectionSpy";

gsap.registerPlugin(ScrollTrigger);

/** After navigating to marketing home, eury-code, or extension — restore scroll or honor `#section`. */
export function SiteHashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (!isSiteInPageNav(pathname)) return;

    let cancelled = false;
    let clearHashScroll = () => {};
    const timers: number[] = [];

    const refreshPins = () => {
      timers.push(
        window.setTimeout(() => {
          ScrollTrigger.refresh();
          const hash = window.location.hash.replace("#", "").split("?")[0];
          if (hash && document.getElementById(resolveSiteSectionId(hash))) {
            scrollSiteToSection(resolveSiteSectionId(hash), { immediate: true });
          }
        }, 380),
      );
    };

    const run = () => {
      if (cancelled) return;
      clearHashScroll();
      if (applySiteReturnScroll()) {
        refreshPins();
        return;
      }
      clearHashScroll = applySiteLocationHash();
      refreshPins();
    };

    run();
    const onHashChange = () => run();
    window.addEventListener("hashchange", onHashChange);

    return () => {
      cancelled = true;
      clearHashScroll();
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [pathname]);

  return null;
}