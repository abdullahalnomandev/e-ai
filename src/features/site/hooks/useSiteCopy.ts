"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import type { ServiceItem } from "@/features/site/data/services";
import { appSurfacePageKey, appSurfacePath } from "@/features/site/apps/app-surface-slug";
import {
  isSiteAppSurface,
  isSiteEuryCode,
  isSiteExtension,
  isSiteHome,
} from "@/features/site/lib/routes";

const HOME_HASH_TO_SECTION: Record<string, string> = {
  "#features": "features",
  "#eury-flow": "eury-flow",
  "#services": "eury-flow",
  "#models": "models-gallery",
  "#pricing": "pricing",
  "#compare": "compare",
  "#faq": "faq",
};

const FEATURE_ICONS: ServiceItem["icon"][] = ["ai", "web", "mobile", "cloud", "team", "design", "web", "qa"];

export function useSiteRoutes() {
  const localizedPath = useLocalizedPath();
  const pathname = usePathname();
  const home = localizedPath("/");
  const about = localizedPath("/about");
  const features = localizedPath("/features");
  const viewPricing = localizedPath("/pricing");
  const compare = localizedPath("/compare");
  const blog = localizedPath("/blog");
  const euryCode = localizedPath("/eury-code");
  const contact = localizedPath("/contact");
  const onEuryCode = isSiteEuryCode(pathname);

  return useMemo(
    () => ({
      home,
      about,
      features,
      viewPricing,
      compare,
      blog,
      blogPost: (slug: string) => localizedPath(`/blog/${slug}`),
      euryCode,
      contact,
      hash: (id: string) => `${onEuryCode ? euryCode : home}#${id}`,
      work: (slug: string) => localizedPath(`/work/${slug}`),
    }),
    [about, blog, compare, contact, euryCode, features, home, onEuryCode, viewPricing, localizedPath]
  );
}

export type SiteNavItem = {
  label: string;
  id: string;
  href: string;
  inPage: boolean;
};

export function useSiteCopy() {
  const m = useContent();
  const routes = useSiteRoutes();
  const localizedPath = useLocalizedPath();
  const pathname = usePathname();
  const onEuryCode = isSiteEuryCode(pathname);
  const onExtension = isSiteExtension(pathname);
  const appSurface = isSiteAppSurface(pathname);
  const onHome = isSiteHome(pathname);

  const nav = useMemo((): SiteNavItem[] => {
    if (appSurface) {
      const { nav: appNav } = m[appSurfacePageKey(appSurface)];
      const base = localizedPath(appSurfacePath(appSurface));
      const items: { label: string; id: string }[] = [
        { label: appNav.why, id: "why" },
        { label: appNav.features, id: "features" },
        { label: appNav.howItWorks, id: "how-it-works" },
        { label: appNav.faq, id: "faq" },
        { label: appNav.cta, id: "cta" },
      ];
      return items.map(({ label, id }) => ({
        label,
        id,
        href: `${base}#${id}`,
        inPage: true,
      }));
    }

    if (onExtension) {
      const { nav: en } = m.vscodeExtensionPage;
      const base = localizedPath("/extension");
      const items: { label: string; id: string }[] = [
        { label: en.why, id: "why" },
        { label: en.features, id: "features" },
        { label: en.howItWorks, id: "how-it-works" },
        { label: en.faq, id: "faq" },
        { label: en.install, id: "cta" },
      ];
      return items.map(({ label, id }) => ({
        label,
        id,
        href: `${base}#${id}`,
        inPage: true,
      }));
    }

    if (onEuryCode) {
      const { nav: ec } = m.euryCode;
      const base = routes.euryCode;
      const items: { label: string; id: string }[] = [
        { label: ec.why, id: "why" },
        { label: ec.features, id: "features" },
        { label: ec.howItWorks, id: "how-it-works" },
        { label: ec.download, id: "download" },
        { label: ec.faq, id: "faq" },
      ];
      return items.map(({ label, id }) => ({
        label,
        id,
        href: `${base}#${id}`,
        inPage: true,
      }));
    }

    return m.navLinks.map((link) => {
      if (link.href.startsWith("#")) {
        const id = HOME_HASH_TO_SECTION[link.href] ?? link.href.replace("#", "");
        if (id === "pricing" && !onHome) {
          return { label: link.label, id, href: routes.viewPricing, inPage: false };
        }
        if (id === "models-gallery") {
          return {
            label: link.label,
            id,
            href: routes.hash(id),
            inPage: onHome,
          };
        }
        return { label: link.label, id, href: routes.hash(id), inPage: onHome };
      }
      if (link.href === "/pricing") {
        return {
          label: link.label,
          id: "pricing",
          href: onHome ? routes.hash("pricing") : routes.viewPricing,
          inPage: onHome,
        };
      }
      const path = link.href === "/eury-code" ? "/eury-code" : link.href;
      const id = path.replace(/^\//, "").replace(/\//g, "-") || "link";
      return {
        label: link.label,
        id,
        href: localizedPath(path),
        inPage: false,
      };
    });
  }, [appSurface, m, onEuryCode, onExtension, onHome, routes, localizedPath]);

  const services: ServiceItem[] = useMemo(
    () =>
      m.product.services.map((f, i) => ({
        id: `eury-service-${i}`,
        title: f.title,
        icon: FEATURE_ICONS[i] ?? "ai",
        large: i === 0,
        description: f.description,
        capabilities: f.capabilities.length > 0 ? f.capabilities : m.product.serviceCapabilities,
        flowNodes: f.flowNodes,
      })),
    [m.product.services, m.product.serviceCapabilities]
  );

  const processStages = useMemo(
    () =>
      m.problems.map((p) => ({
        number: p.step,
        title: p.title,
        copy: p.description,
        label: (p.panelLabel ?? p.title).toUpperCase(),
      })),
    [m.problems]
  );

  return {
    nav,
    routes,
    hero: m.hero,
    faqs: m.faqs,
    site: m.site,
    sections: m.sections,
    comparison: m.comparison,
    aiModels: m.aiModels,
    product: m.product,
    services,
    processStages,
    ui: m.ui,
  };
}
