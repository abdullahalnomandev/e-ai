"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { BlogArticleBody } from "@/features/site/components/blog/BlogArticleBody";
import { BlogPostCard } from "@/features/site/components/blog/BlogPostCard";
import { BlogPostMedia } from "@/features/site/components/blog/BlogPostMedia";
import { BlogReadingProgress } from "@/features/site/components/blog/BlogReadingProgress";
import { BlogTableOfContents } from "@/features/site/components/blog/BlogTableOfContents";
import { SiteDarkCtaSection } from "@/features/site/components/SiteDarkCtaSection";
import { Footer } from "@/features/site/components/Footer";
import { PillButton } from "@/features/site/components/ui/Button";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { useSiteRoutes } from "@/features/site/hooks/useSiteCopy";
import { blogTableOfContents, type BlogPost } from "@/features/site/lib/blogSlugs";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";

type BlogPostPageProps = {
  post: BlogPost;
};

export function BlogPostPage({ post }: BlogPostPageProps) {
  const { legalPages, hero, site } = useContent();
  const page = legalPages.blog;
  const routes = useSiteRoutes();
  const localizedPath = useLocalizedPath();
  const registerPath = localizedPath("/register");

  const related = page.posts.filter((p) => p.slug !== post.slug && p.categoryId === post.categoryId).slice(0, 2);
  const more =
    related.length > 0 ? related : page.posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const toc = blogTableOfContents(post.body);

  const exploreLinks = [
    { label: page.exploreHome, href: routes.home },
    { label: page.exploreViewPricing, href: routes.viewPricing },
    { label: page.exploreCompare, href: routes.compare },
  ];

  return (
    <main data-legal-page className="site-blog-article-page bg-paper">
      <BlogReadingProgress />

      <section
        data-nav-theme="light"
        className="site-provider-hero relative overflow-hidden bg-paper pb-0 pt-20 md:pt-24"
      >
        <div className="container-site relative z-[1]">
          <Reveal kind="drift" mount>
            <Link
              href={routes.blog}
              className="site-legal-back mb-6 inline-flex items-center gap-2 text-[14px] text-ink-muted transition-colors duration-300 hover:text-ink"
            >
              <ArrowLeft size={16} aria-hidden />
              {page.backToBlog}
            </Link>
          </Reveal>

          <div
            data-glow
            className="site-blog-cinematic glow-border relative overflow-hidden rounded-[28px] border border-light-border shadow-[0_40px_100px_-48px_rgba(17,19,24,0.38)]"
          >
            <BlogPostMedia src={post.image} alt={post.title} variant="hero" priority />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(17,19,24,0.88)] via-[rgba(17,19,24,0.35)] to-[rgba(17,19,24,0.05)]"
              aria-hidden
            />
            <div className="absolute inset-x-0 bottom-0 p-8 md:p-11 lg:p-14">
              <Reveal kind="blur" mount delay={0.06}>
                <p className="label-mono mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  {post.category}
                </p>
              </Reveal>
              <MaskLines
                trigger="mount"
                as="h1"
                className="heading max-w-4xl text-[34px] leading-[1.05] tracking-[-0.04em] text-white sm:text-[42px] md:text-[50px] lg:text-[54px]"
                lines={[post.title]}
              />
              <Reveal kind="drift" mount delay={0.12}>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-[14px] text-white/75">
                  <span className="font-medium text-white">{site.name}</span>
                  <span className="h-1 w-1 rounded-full bg-white/35" aria-hidden />
                  <span>{post.date}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={14} className="text-accent" aria-hidden />
                    {post.readMinutes} {page.readMinutes}
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section
        data-nav-theme="light"
        className="relative z-10 scroll-mt-20 bg-paper-2 pb-24 pt-0 md:pb-36"
      >
        <div className="container-site -mt-10 md:-mt-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-4 lg:pt-6">
              <div className="space-y-5 lg:sticky lg:top-28">
                <BlogTableOfContents items={toc} label={page.onThisPage} />

                <div className="site-why-card site-why-card--fluid rounded-2xl p-6 md:p-7">
                  <p className="label-mono mb-4 flex items-center gap-3 text-ink-muted">
                    <span className="h-px w-6 bg-accent" aria-hidden />
                    {page.exploreTitle}
                  </p>
                  <ul className="space-y-3">
                    {exploreLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="group flex items-center justify-between gap-2 text-[14px] font-medium text-ink transition-colors duration-300 hover:text-accent"
                        >
                          {link.label}
                          <ArrowUpRight
                            size={16}
                            className="text-ink-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                            aria-hidden
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <PillButton href={registerPath} label={hero.primaryCta} tone="solid" size="md" className="mt-6 w-full !justify-center" />
                </div>
              </div>
            </aside>

            <article className="lg:col-span-8">
              <Reveal kind="rise">
                <div
                  data-glow
                  className="site-blog-article-shell glow-border rounded-[28px] border border-light-border bg-white/85 p-6 shadow-[0_32px_80px_-44px_rgba(17,19,24,0.3)] backdrop-blur-md md:p-9 lg:p-11"
                >
                  <p className="site-blog-dek text-[18px] leading-[1.55] tracking-[-0.02em] text-ink md:text-[20px]">{post.excerpt}</p>
                  <BlogArticleBody body={post.body} />
                </div>
              </Reveal>
            </article>
          </div>
        </div>
      </section>

      {more.length > 0 ? (
        <section
          data-nav-theme="light"
          className="relative scroll-mt-20 border-t border-light-border bg-paper pb-24 pt-20 md:pb-36 md:pt-28"
        >
          <div className="container-site">
            <Reveal kind="drift">
              <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
                <span className="h-px w-8 bg-accent" aria-hidden />
                {page.latestLabel}
              </p>
              <h2 className="heading text-[32px] tracking-[-0.03em] text-ink md:text-[40px]">{page.readArticle}</h2>
            </Reveal>
            <ul className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
              {more.map((item, i) => (
                <li key={item.slug} className="flex min-h-0 flex-col">
                  <Reveal kind="rise" delay={i * 0.06} className="h-full min-h-0 flex-1">
                    <BlogPostCard
                      post={item}
                      href={routes.blogPost(item.slug)}
                      readArticle={page.readArticle}
                      readMinutes={page.readMinutes}
                      index={i}
                    />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <SiteDarkCtaSection
        id="blog-post-cta"
        kicker={page.ctaKicker}
        headlineLines={[
          page.ctaHeadline,
          <span key="accent" className="text-dark-muted">{page.ctaHeadlineAccent}</span>,
        ]}
        description={page.ctaDescription}
        trackCtaProgress={false}
        showLiquidEdge={false}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <PillButton href={registerPath} label={hero.primaryCta} tone="glass" size="lg" />
          <PillButton href={routes.blog} label={page.backToBlog} tone="outline-dark" size="lg" />
        </div>
      </SiteDarkCtaSection>

      <Footer />
    </main>
  );
}
