import type { Metadata } from "next";
import { getLocaleMeta } from "@/shared/lib/i18n";
import { BlogPage } from "@/features/site/components/legal/BlogPage";
import { JsonLd } from "@/shared/components/seo/JsonLd";
import { getMessages, isLocale } from "@/shared/lib/i18n";
import { withLocalePath } from "@/shared/lib/i18n/config";
import { buildPageMetadata } from "@/shared/lib/seo-metadata";
import { getPublicSiteUrl } from "@/shared/lib/site-url";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const { legalPages, site } = getMessages(loc);
  const { meta } = legalPages.blog;

  return buildPageMetadata({
    locale: loc,
    path: "/blog",
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    siteName: site.name,
    ogImagePath: "/eury-logo.png",
  });
}

export default async function BlogListingRoute({ params }: PageProps) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const { legalPages, site } = getMessages(loc);
  const base = getPublicSiteUrl();
  const pageUrl = `${base}${withLocalePath(loc, "/blog")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${pageUrl}#blog`,
    url: pageUrl,
    name: legalPages.blog.meta.title,
    description: legalPages.blog.meta.description,
    isPartOf: { "@id": `${base}${withLocalePath(loc, "/")}#website` },
    inLanguage: getLocaleMeta(loc).htmlLang,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <BlogPage />
    </>
  );
}
