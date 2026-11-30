"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isSiteInPageNav, isSiteLegalPath, isSiteWorkDetail } from "@/features/site/lib/routes";
import { applySiteLocationHash, scrollSiteToTopRepeatedly } from "@/features/site/lib/sectionSpy";

export function SiteRouteScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    if (isSiteInPageNav(pathname)) return;

    let clearHashScroll = () => {};

    if (isSiteWorkDetail(pathname)) {
      scrollSiteToTopRepeatedly();
      return () => clearHashScroll();
    }

    if (isSiteLegalPath(pathname)) {
      clearHashScroll = applySiteLocationHash();
      return () => clearHashScroll();
    }

    scrollSiteToTopRepeatedly();
    return () => clearHashScroll();
  }, [pathname]);

  useEffect(() => {
    if (!isSiteLegalPath(pathname)) return;

    let clearHashScroll = () => {};
    const onHashChange = () => {
      clearHashScroll();
      clearHashScroll = applySiteLocationHash();
    };
    window.addEventListener("hashchange", onHashChange);
    return () => {
      clearHashScroll();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [pathname]);

  return null;
}
