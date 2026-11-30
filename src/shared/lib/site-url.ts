const PUBLIC_SITE_ORIGIN = "https://eury.ai";

/** Canonical origin for sitemap, canonical URLs, and Open Graph (no trailing slash). */
export function getPublicSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (fromEnv && !/localhost|127\.0\.0\.1/i.test(fromEnv)) return fromEnv;
  return PUBLIC_SITE_ORIGIN;
}

/** The docs live on this site. */
export function getPublicDocsUrl(): string {
  return `${getPublicSiteUrl()}/docs`;
}
