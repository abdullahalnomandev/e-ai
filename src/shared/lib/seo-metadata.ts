import type { Metadata } from "next";
import type { Locale } from "@/shared/lib/i18n";
import { defaultLocale, getLocaleMeta, locales, withLocalePath } from "@/shared/lib/i18n/config";
import { getPublicSiteUrl } from "@/shared/lib/site-url";

export type PageSeoInput = {
  locale: Locale;
  /** Path without locale, e.g. `/` or `/compare`. */
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  siteName?: string;
  /** When set, used for `og:image` (absolute or site-relative). */
  ogImagePath?: string;
};

export function buildPageMetadata(input: PageSeoInput): Metadata {
  const base = getPublicSiteUrl();
  const canonicalPath = withLocalePath(input.locale, input.path);
  const canonical = `${base}${canonicalPath}`;

  const languages: Record<string, string> = {};
  for (const loc of locales) {
    languages[loc] = `${base}${withLocalePath(loc, input.path)}`;
  }
  languages["x-default"] = `${base}${withLocalePath(defaultLocale, input.path)}`;

  const siteName = input.siteName ?? "Eury AI";

  const ogImage = input.ogImagePath
    ? input.ogImagePath.startsWith("http")
      ? input.ogImagePath
      : `${base}${input.ogImagePath.startsWith("/") ? "" : "/"}${input.ogImagePath}`
    : `${base}/og/eury-og-1200x630.png`;

  return {
    title: input.title,
    description: input.description,
    keywords: input.keywords,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title: input.title,
      description: input.description,
      url: canonical,
      siteName,
      type: "website",
      locale: getLocaleMeta(input.locale).ogLocale,
      alternateLocale: locales
        .filter((loc) => loc !== input.locale)
        .map((loc) => getLocaleMeta(loc).ogLocale),
      images: [{ url: ogImage, width: 1200, height: 630, alt: siteName }],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}
