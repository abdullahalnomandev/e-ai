import type { MetadataRoute } from "next";
import { locales, withLocalePath } from "@/shared/lib/i18n/config";
import { getPublicSiteUrl } from "@/shared/lib/site-url";

/** Public marketing surfaces indexed for search. */
const PUBLIC_PATHS = [
  "/",
  "/eury-code",
  "/features",
  "/compare",
  "/pricing",
  "/blog",
  "/about",
  "/docs",
  "/docs/quickstart",
  "/docs/models-pricing",
  "/docs/changelog",
  "/docs/release-notes",
  "/privacy",
  "/terms",
  "/refund",
  "/cookies",
  "/contact",
  "/help",
  "/acceptable-use",
  "/workflows",
  "/collab",
  "/work/eury-ai",
  "/work/model-compare",
  "/work/projects-memory",
  "/extension",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getPublicSiteUrl();
  const lastModified = new Date();

  return locales.flatMap((locale) =>
    PUBLIC_PATHS.map((path) => ({
      url: `${base}${withLocalePath(locale, path)}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(locales.map((alt) => [alt, `${base}${withLocalePath(alt, path)}`])),
      },
    }))
  );
}
