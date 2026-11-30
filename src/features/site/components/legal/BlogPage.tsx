"use client";

import { useMemo, useState } from "react";
import { BlogPostCard } from "@/features/site/components/blog/BlogPostCard";
import { SiteDarkCtaSection } from "@/features/site/components/SiteDarkCtaSection";
import { Footer } from "@/features/site/components/Footer";
import { PillButton } from "@/features/site/components/ui/Button";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { useSiteRoutes } from "@/features/site/hooks/useSiteCopy";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";

export function BlogPage() {
  const { legalPages, hero } = useContent();
  const page = legalPages.blog;
  const routes = useSiteRoutes();
  const localizedPath = useLocalizedPath();
  const registerPath = localizedPath("/register");
  const [category, setCategory] = useState("all");

  const featured = page.posts.find((p) => p.featured) ?? page.posts[0];
  const filtered = useMemo(() => {
    const list = page.posts.filter((p) => p.slug !== featured?.slug);
    if (category === "all") return list;
    return list.filter((p) => p.categoryId === category);
  }, [category, featured?.slug, page.posts]);

  return (
    <main data-legal-page className="site-blog-page bg-paper">
      <section
        data-nav-theme="light"
        className="site-provider-hero site-compare-hero relative overflow-hidden bg-paper pb-20 pt-24 md:pb-28 md:pt-32"
      >
        <div className="container-site relative z-[1]">
          <Reveal kind="blur" mount>
            <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {page.label}
            </p>
          </Reveal>
          <MaskLines
            trigger="mount"
            className="heading max-w-4xl text-[48px] leading-[0.96] tracking-[-0.045em] text-ink sm:text-[56px] md:text-[68px]"
            lines={[page.title, <span key="accent" className="text-ink-muted">{page.titleAccent}</span>]}
          />
          <Reveal kind="blur" delay={0.1} className="mt-6 max-w-2xl">
            <p className="text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{page.intro}</p>
          </Reveal>

          {featured ? (
            <Reveal kind="rise" delay={0.14} className="mt-14 md:mt-16">
              <BlogPostCard
                post={featured}
                href={routes.blogPost(featured.slug)}
                readArticle={page.readArticle}
                readMinutes={page.readMinutes}
                featuredBadge={page.featuredLabel}
                featured
              />
            </Reveal>
          ) : null}
        </div>
      </section>

      <section
        id="blog-latest"
        data-nav-theme="light"
        className="relative scroll-mt-20 border-t border-light-border/80 bg-paper-2 pb-24 pt-20 md:pb-36 md:pt-28"
      >
        <div className="container-site">
          <div className="mb-12 flex flex-col gap-8 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Reveal kind="drift">
                <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
                  <span className="h-px w-8 bg-accent" aria-hidden />
                  {page.latestLabel}
                </p>
              </Reveal>
              <MaskLines
                className="heading text-[40px] leading-[0.96] tracking-[-0.045em] text-ink sm:text-[48px] md:text-[56px]"
                lines={[
                  page.gridTitleLine1,
                  <span key="accent" className="text-ink-muted">{page.gridTitleAccent}</span>,
                ]}
              />
              <Reveal kind="blur" delay={0.08} className="mt-5 max-w-xl">
                <p className="text-[16px] text-ink-muted md:text-[17px]">{page.topicsLead}</p>
              </Reveal>
            </div>
            <Reveal kind="drift">
              <div
                className="site-blog-category-rail inline-flex max-w-full flex-wrap gap-1 rounded-2xl border border-light-border bg-paper/90 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-sm"
                role="tablist"
                aria-label={page.latestLabel}
              >
                {page.categories.map((cat) => {
                  const selected = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setCategory(cat.id)}
                      className={`site-blog-category-rail__btn rounded-xl px-4 py-2.5 text-[13px] font-medium ${selected ? "site-blog-category-rail__btn--active" : ""
                        }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <ul key={category} className="site-blog-grid grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post, i) => (
              <li key={post.slug} className="flex min-h-0 flex-col">
                <Reveal kind="rise" delay={Math.min(i * 0.05, 0.25)} className="h-full min-h-0 flex-1">
                  <BlogPostCard
                    post={post}
                    href={routes.blogPost(post.slug)}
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

      <section
        data-nav-theme="light"
        className="relative scroll-mt-20 border-t border-light-border bg-paper pb-24 pt-20 md:pb-36 md:pt-28"
      >
        <div className="container-site">
          <Reveal kind="drift">
            <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {page.topicsTitle}
            </p>
            <h2 className="heading max-w-2xl text-[32px] leading-[0.98] tracking-[-0.04em] text-ink sm:text-[40px] md:text-[48px]">
              {page.topicsLead}
            </h2>
          </Reveal>
          <ul className="mt-12 grid items-stretch gap-5 md:grid-cols-3">
            {page.topics.map((topic, i) => (
              <li key={topic.title} className="flex min-h-0 flex-col">
                <Reveal kind="rise" delay={i * 0.06} className="h-full min-h-0 flex-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (topic.categoryId) setCategory(topic.categoryId);
                      document.getElementById("blog-latest")?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="site-why-card site-why-card--fluid flex h-full w-full flex-col rounded-2xl p-6 text-left md:p-8"
                  >
                    <span className="label-mono text-[11px] tracking-[0.12em] text-ink-muted/80">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 line-clamp-2 min-h-[2.75rem] heading text-[18px] leading-snug text-ink md:min-h-[3rem] md:text-[20px]">
                      {topic.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 min-h-[4.15rem] flex-1 text-[14px] leading-[1.65] text-ink-muted">
                      {topic.description}
                    </p>
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SiteDarkCtaSection
        id="blog-cta"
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
          <PillButton href={routes.home} label={legalPages.about.exploreCta} tone="outline-dark" size="lg" />
        </div>
      </SiteDarkCtaSection>

      <Footer />
    </main>
  );
}
