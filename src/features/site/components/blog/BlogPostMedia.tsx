"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const FALLBACK_SRC =
  "https://images.unsplash.com/photo-1497215843250-796b4c87d6b5?auto=format&fit=crop&w=1600&h=900&q=85";

type BlogPostMediaProps = {
  src: string;
  alt: string;
  categoryLabel?: string;
  variant: "card" | "featured" | "hero";
  className?: string;
  priority?: boolean;
};

const HEIGHT = {
  card: "h-[200px] sm:h-[220px]",
  featured: "h-[260px] sm:h-[320px] lg:h-full lg:min-h-[440px]",
  hero: "min-h-[320px] sm:min-h-[400px] md:min-h-[520px]",
} as const;

export function BlogPostMedia({
  src: initialSrc,
  alt,
  categoryLabel,
  variant,
  className = "",
  priority = false,
}: BlogPostMediaProps) {
  const [resolvedSrc, setResolvedSrc] = useState(initialSrc);

  useEffect(() => {
    setResolvedSrc(initialSrc);
  }, [initialSrc]);

  const gradient =
    variant === "hero"
      ? "bg-gradient-to-t from-[rgba(17,19,24,0.55)] via-[rgba(17,19,24,0.08)] to-transparent"
      : "bg-gradient-to-t from-[rgba(17,19,24,0.35)] via-transparent to-transparent";

  return (
    <div
      className={`site-blog-media site-blog-media--${variant} relative w-full overflow-hidden bg-ink/[0.04] ${HEIGHT[variant]} ${className}`}
    >
      <Image
        src={resolvedSrc}
        alt={alt}
        fill
        priority={priority}
        className="site-blog-media__img object-cover"
        sizes={
          variant === "hero"
            ? "(min-width: 1024px) 1100px, 100vw"
            : variant === "featured"
              ? "(min-width: 1024px) 900px, 100vw"
              : "(min-width: 768px) 400px, 100vw"
        }
        onError={() => setResolvedSrc(FALLBACK_SRC)}
      />
      <div className={`pointer-events-none absolute inset-0 ${gradient}`} aria-hidden />
      {categoryLabel && variant !== "hero" ? (
        <span className="absolute left-5 top-5 z-[1] label-mono rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur-md">
          {categoryLabel}
        </span>
      ) : null}
    </div>
  );
}
