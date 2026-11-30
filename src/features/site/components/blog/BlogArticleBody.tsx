"use client";

import { blogHeadingId } from "@/features/site/lib/blogSlugs";

type BlogArticleBodyProps = {
  body: string[];
};

export function BlogArticleBody({ body }: BlogArticleBodyProps) {
  const [lead, ...rest] = body;

  return (
    <div className="site-blog-prose site-blog-prose--article">
      {lead ? <p className="site-blog-prose__first site-blog-prose__dropcap">{lead}</p> : null}
      {rest.map((paragraph) => {
        if (paragraph.startsWith("## ")) {
          const title = paragraph.slice(3);
          const id = blogHeadingId(title);
          return (
            <h2 key={id} id={id} className="site-blog-prose__h2 heading scroll-mt-28">
              <span className="site-blog-prose__h2-mark" aria-hidden />
              {title}
            </h2>
          );
        }
        if (paragraph.startsWith("> ")) {
          return (
            <blockquote key={paragraph.slice(0, 48)} className="site-blog-prose__pullquote">
              <p>{paragraph.slice(2)}</p>
            </blockquote>
          );
        }
        return <p key={paragraph.slice(0, 48)}>{paragraph}</p>;
      })}
    </div>
  );
}
