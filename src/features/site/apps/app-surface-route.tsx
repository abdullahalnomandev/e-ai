import type { Metadata } from "next";
import AppSurfaceMarketingPage from "@/features/site/apps/AppSurfaceMarketingPage";
import {
  appSurfacePageKey,
  appSurfacePath,
  type AppSurfaceSlug,
} from "@/features/site/apps/app-surface-slug";
import { JsonLd } from "@/shared/components/seo/JsonLd";
import { getMessages, isLocale } from "@/shared/lib/i18n";
import { withLocalePath } from "@/shared/lib/i18n/config";
import { buildPageMetadata } from "@/shared/lib/seo-metadata";
import { getPublicSiteUrl } from "@/shared/lib/site-url";

type LocaleParams = { params: Promise<{ locale: string }> };

/** `generateMetadata` for an app-surface marketing route (server). */
export async function appSurfaceMetadata(slug: AppSurfaceSlug, { params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const messages = getMessages(loc);
  const page = messages[appSurfacePageKey(slug)];
  return buildPageMetadata({
    locale: loc,
    path: appSurfacePath(slug),
    title: page.meta.title,
    description: page.meta.description,
    keywords: page.meta.keywords,
    siteName: messages.site.name,
    ogImagePath: "/eury-logo.png",
  });
}

/** Page body for an app-surface marketing route (server). */
export async function AppSurfaceRoutePage({ slug, params }: LocaleParams & { slug: AppSurfaceSlug }) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const page = getMessages(loc)[appSurfacePageKey(slug)];
  const base = getPublicSiteUrl();
  const pageUrl = `${base}${withLocalePath(loc, appSurfacePath(slug))}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    url: pageUrl,
    name: page.meta.title,
    description: page.meta.description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Cross-platform",
    isPartOf: { "@id": `${base}${withLocalePath(loc, "/")}#website` },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AppSurfaceMarketingPage slug={slug} />
    </>
  );
}
