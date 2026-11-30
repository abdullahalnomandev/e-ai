import type { Messages } from "@/locales/types";

export type BlogPost = Messages["legalPages"]["blog"]["posts"][number];

export function blogPostSlugs(posts: BlogPost[]) {
  return posts.map((p) => p.slug);
}

export function findBlogPost(posts: BlogPost[], slug: string) {
  return posts.find((p) => p.slug === slug) ?? null;
}

export function isBlogPostSlug(posts: BlogPost[], slug: string) {
  return posts.some((p) => p.slug === slug);
}

export function blogHeadingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function blogTableOfContents(body: string[]) {
  return body
    .filter((block) => block.startsWith("## "))
    .map((block) => {
      const title = block.slice(3);
      return { id: blogHeadingId(title), title };
    });
}
