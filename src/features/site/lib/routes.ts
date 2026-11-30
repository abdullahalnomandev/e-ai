import { isWorkspaceSurfaceSlug, type AppSurfaceSlug } from "@/features/site/apps/app-surface-slug";
import { isProviderDetailPageSlug } from "@/features/site/lib/providerSlugs";
import { LEGACY_MARKETING_URL_SEGMENT } from "@/features/site/lib/legacy-marketing-url";
import { defaultLocale, isLocale, type Locale } from "@/shared/lib/i18n";

/** Path after locale prefix, e.g. `/en/compare` → `/compare`. */
export function pathAfterLocale(pathname: string): string {
  const path = pathname.replace(/\/+$/, "") || "/";
  const segments = path.split("/").filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0])) {
    const rest = segments.slice(1);
    return rest.length ? `/${rest.join("/")}` : "/";
  }
  return path;
}

export const SITE_HOME = "/";

export function sitePathForLocale(locale: Locale) {
  return `/${locale}`;
}

export function siteHashForLocale(locale: Locale, id: string) {
  return `${sitePathForLocale(locale)}#${id}`;
}

export function siteWorkPathForLocale(locale: Locale, slug: string) {
  return `/${locale}/work/${slug}`;
}

export function siteHash(id: string) {
  return siteHashForLocale(defaultLocale, id);
}

export function siteWorkPath(slug: string) {
  return siteWorkPathForLocale(defaultLocale, slug);
}

export const SITE_EURY_CODE = "/eury-code";

export function siteEuryCodePathForLocale(locale: Locale) {
  return `/${locale}/eury-code`;
}

export function isSiteHome(pathname: string) {
  const after = pathAfterLocale(pathname);
  return after === "/" || after === SITE_HOME;
}

export function isSiteEuryCode(pathname: string) {
  const after = pathAfterLocale(pathname);
  return after === SITE_EURY_CODE || after.endsWith(SITE_EURY_CODE);
}

export function isSiteExtension(pathname: string) {
  return pathAfterLocale(pathname) === "/extension";
}

export function isSiteWorkflows(pathname: string) {
  return pathAfterLocale(pathname) === "/workflows";
}

export function isSiteCollab(pathname: string) {
  return pathAfterLocale(pathname) === "/collab";
}

export type AppSurfaceMarketingSlug = AppSurfaceSlug;

/** Marketing app-surface pages: `/workflows`, `/collab`, and `/work/{eury-ai,model-compare,projects-memory}`. */
export function isSiteAppSurface(pathname: string): AppSurfaceMarketingSlug | null {
  const segments = pathAfterLocale(pathname).split("/").filter(Boolean);
  if (segments.length === 1 && (segments[0] === "workflows" || segments[0] === "collab")) {
    return segments[0];
  }
  if (segments.length === 2 && segments[0] === "work" && isWorkspaceSurfaceSlug(segments[1])) {
    return segments[1];
  }
  return null;
}

/** @deprecated Use {@link isSiteExtension}. Legacy `/vscode-extension` redirects. */
export function isSiteVscodeExtension(pathname: string) {
  return isSiteExtension(pathname);
}

const SITE_LEGAL_SEGMENTS = new Set([
  "privacy",
  "terms",
  "cookies",
  "acceptable-use",
  "contact",
  "help",
  "providers",
  "refund",
]);

export const SITE_MARKETING_SUBPAGES = new Set([
  "about",
  "features",
  "pricing",
  "view-pricing",
  "compare",
  "blog",
  "extension",
  "vscode-extension",
  "workflows",
  "collab",
]);

export function siteAboutPathForLocale(locale: Locale) {
  return `/${locale}/about`;
}

export function siteFeaturesPathForLocale(locale: Locale) {
  return `/${locale}/features`;
}

export function sitePricingPathForLocale(locale: Locale) {
  return `/${locale}/pricing`;
}

/** @deprecated Use {@link sitePricingPathForLocale}. */
export function siteViewPricingPathForLocale(locale: Locale) {
  return sitePricingPathForLocale(locale);
}

export function siteComparePathForLocale(locale: Locale) {
  return `/${locale}/compare`;
}

export function siteBlogPathForLocale(locale: Locale) {
  return `/${locale}/blog`;
}

export function siteBlogPostPathForLocale(locale: Locale, slug: string) {
  return `/${locale}/blog/${slug}`;
}

export function isSiteMarketingSubpage(pathname: string) {
  const after = pathAfterLocale(pathname);
  const segments = after.split("/").filter(Boolean);
  if (segments[0] === "blog") return segments.length === 1 || segments.length === 2;
  return segments.length === 1 && SITE_MARKETING_SUBPAGES.has(segments[0]);
}

export function isSiteLegalPath(pathname: string) {
  if (isSiteMarketingSubpage(pathname)) return true;

  const after = pathAfterLocale(pathname);
  const segments = after.split("/").filter(Boolean);
  if (segments.length === 1 && SITE_LEGAL_SEGMENTS.has(segments[0])) {
    return true;
  }
  return segments.length === 2 && segments[0] === "providers" && isProviderDetailPageSlug(segments[1]);
}

export function isSiteInPageNav(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (isSiteHome(path)) return true;
  if (isSiteEuryCode(path)) return true;
  if (isSiteExtension(path)) return true;
  if (isSiteAppSurface(path)) return true;
  return false;
}

export function isSiteWorkDetail(pathname: string) {
  const after = pathAfterLocale(pathname);
  const segments = after.split("/").filter(Boolean);
  return segments.length === 2 && segments[0] === "work";
}

/** Legacy prefixed marketing URLs (redirect only; see {@link LEGACY_MARKETING_URL_SEGMENT}). */
export function isLegacyMarketingUrlPath(pathname: string) {
  const after = pathAfterLocale(pathname);
  const segments = after.split("/").filter(Boolean);
  if (segments[0] !== LEGACY_MARKETING_URL_SEGMENT) return false;
  if (segments.length === 1) return true;
  if (segments[1] === "work" && segments.length === 3) return true;
  if (segments[1] === "blog" && (segments.length === 2 || segments.length === 3)) return true;
  return segments.length === 2 && (SITE_MARKETING_SUBPAGES.has(segments[1]) || segments[1] === "eury-code");
}

export function isSiteShellPath(pathname: string) {
  return isSiteInPageNav(pathname) || isSiteLegalPath(pathname) || isSiteWorkDetail(pathname);
}
