"use client";

import { useEffect, useState } from "react";

type TocItem = { id: string; title: string };

type BlogTableOfContentsProps = {
  items: TocItem[];
  label: string;
};

export function BlogTableOfContents({ items, label }: BlogTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    if (items.length === 0) return;

    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: 0 },
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav className="site-blog-toc site-why-card site-why-card--fluid rounded-2xl p-6 md:p-7" aria-label={label}>
      <p className="label-mono mb-4 flex items-center gap-3 text-ink-muted">
        <span className="h-px w-6 bg-accent" aria-hidden />
        {label}
      </p>
      <ol className="space-y-1">
        {items.map((item, index) => {
          const active = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`site-blog-toc__link group flex gap-3 rounded-xl px-2 py-2.5 ${active ? "site-blog-toc__link--active text-ink" : "text-ink-muted hover:text-ink"
                  }`}
              >
                <span
                  className={`label-mono mt-0.5 text-[10px] tabular-nums transition-colors ${active ? "text-accent" : "text-ink-muted/50 group-hover:text-ink-muted"
                    }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[14px] leading-snug">{item.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
