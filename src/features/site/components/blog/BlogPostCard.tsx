"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlogPostMedia } from "@/features/site/components/blog/BlogPostMedia";
import type { BlogPost } from "@/features/site/lib/blogSlugs";

type BlogPostCardProps = {
  post: BlogPost;
  href: string;
  readArticle: string;
  readMinutes: string;
  featured?: boolean;
  featuredBadge?: string;
  index?: number;
};

export function BlogPostCard({
  post,
  href,
  readArticle,
  readMinutes,
  featured = false,
  featuredBadge = "Featured",
  index,
}: BlogPostCardProps) {
  if (featured) {
    return (
      <article className="site-blog-featured group relative">
        <Link
          href={href}
          data-glow
          className="site-blog-featured-editorial glow-border relative grid overflow-hidden rounded-[28px] border border-light-border bg-white/80 shadow-[0_32px_80px_-44px_rgba(17,19,24,0.32)] backdrop-blur-md lg:min-h-[440px] lg:grid-cols-12"
        >
          <div className="relative lg:col-span-7 lg:min-h-[440px]">
            <BlogPostMedia
              src={post.image}
              alt={post.title}
              categoryLabel={post.category}
              variant="featured"
              priority
              className="h-full min-h-[260px] lg:absolute lg:inset-0 lg:min-h-0"
            />
          </div>
          <div className="site-blog-featured-editorial__panel relative flex flex-col justify-center p-8 md:p-10 lg:col-span-5 lg:p-12">
            <span className="label-mono mb-4 text-[11px] uppercase tracking-[0.14em] text-accent">{featuredBadge}</span>
            <p className="label-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              {post.date}
              <span className="mx-2 text-light-border">·</span>
              {post.readMinutes} {readMinutes}
            </p>
            <h2 className="mt-4 heading text-[28px] leading-[1.08] tracking-[-0.035em] text-ink transition-colors duration-500 group-hover:text-accent md:text-[34px] lg:text-[38px]">
              {post.title}
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-ink-muted md:text-[16px]">{post.excerpt}</p>
            <span className="site-blog-card__cta mt-8 inline-flex items-center gap-2 text-[14px] font-medium text-ink">
              {readArticle}
              <ArrowUpRight size={18} className="site-blog-card__cta-icon" aria-hidden />
            </span>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="site-blog-card group h-full">
      <Link
        href={href}
        data-glow
        className="glow-border site-blog-card__shell flex h-full flex-col overflow-hidden rounded-[22px] border border-light-border bg-white/75 shadow-[0_24px_60px_-40px_rgba(17,19,24,0.28)] backdrop-blur-sm"
      >
        <BlogPostMedia
          src={post.image}
          alt={post.title}
          categoryLabel={post.category}
          variant="card"
          className="shrink-0"
        />
        <div className="flex min-h-0 flex-1 flex-col p-6 md:p-7">
          <div className="flex items-center justify-between gap-2">
            <p className="label-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">{post.date}</p>
            {index !== undefined ? (
              <span className="site-blog-card__index label-mono text-[10px] text-ink-muted/45">
                {String(index + 1).padStart(2, "0")}
              </span>
            ) : null}
          </div>
          <h3 className="mt-3 line-clamp-2 min-h-[2.65rem] heading text-[19px] leading-snug tracking-[-0.03em] text-ink md:min-h-[2.75rem] md:text-[20px]">
            {post.title}
          </h3>
          <p className="mt-3 line-clamp-3 min-h-[4.15rem] flex-1 text-[14px] leading-[1.65] text-ink-muted">
            {post.excerpt}
          </p>
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-light-border/80 pt-5">
            <span className="text-[12px] text-ink-muted">{post.readMinutes} {readMinutes}</span>
            <span className="site-blog-card__cta inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-muted">
              {readArticle}
              <ArrowUpRight size={16} className="site-blog-card__cta-icon" aria-hidden />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
