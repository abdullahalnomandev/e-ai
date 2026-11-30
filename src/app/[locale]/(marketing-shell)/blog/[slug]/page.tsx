import type { Metadata } from "next";
import { getLocaleMeta } from "@/shared/lib/i18n";
import { notFound } from "next/navigation";
import { BlogPostPage } from "@/features/site/components/legal/BlogPostPage";
import { blogPostSlugs, findBlogPost, isBlogPostSlug } from "@/features/site/lib/blogSlugs";
import { JsonLd } from "@/shared/components/seo/JsonLd";
import { getMessages, isLocale, locales } from "@/shared/lib/i18n";
import { withLocalePath } from "@/shared/lib/i18n/config";
import { buildPageMetadata } from "@/shared/lib/seo-metadata";
import { getPublicSiteUrl } from "@/shared/lib/site-url";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  const { legalPages } = getMessages("en");
  return locales.flatMap((locale) =>
    blogPostSlugs(legalPages.blog.posts).map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const { legalPages, site } = getMessages(loc);
  const post = findBlogPost(legalPages.blog.posts, slug);
  if (!post) return {};

  return buildPageMetadata({
    locale: loc,
    path: `/blog/${slug}`,
    title: `${post.title} — ${site.name} Blog`,
    description: post.excerpt,
    siteName: site.name,
    ogImagePath: post.image,
  });
}

export default async function BlogPostRoute({ params }: PageProps) {
  const { locale, slug } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const { legalPages, site } = getMessages(loc);
  const posts = legalPages.blog.posts;

  if (!isBlogPostSlug(posts, slug)) notFound();

  const post = findBlogPost(posts, slug)!;
  const base = getPublicSiteUrl();
  const pageUrl = `${base}${withLocalePath(loc, `/blog/${slug}`)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${pageUrl}#article`,
    url: pageUrl,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: post.image,
    isPartOf: { "@id": `${base}${withLocalePath(loc, "/blog")}#blog` },
    inLanguage: getLocaleMeta(loc).htmlLang,
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <BlogPostPage post={post} />
    </>
  );
}
