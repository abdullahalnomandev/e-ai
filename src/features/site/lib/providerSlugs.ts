/** URL hash segment for a provider name (footer + /providers page). */
export function providerSlug(provider: string) {
  return provider
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Providers with a dedicated `/providers/[slug]` page (footer links here instead of hash). */
const PROVIDER_PAGE_SLUGS: Record<string, string> = {
  OpenAI: "openai",
  Anthropic: "anthropic",
  Google: "google",
  DeepSeek: "deepseek",
  xAI: "xai",
};

export function providerPageKeyFromSlug(slug: string) {
  return isProviderDetailPageSlug(slug) ? slug : null;
}

export function hasProviderDetailPage(provider: string) {
  return provider in PROVIDER_PAGE_SLUGS;
}

export function providerDetailPageSlug(provider: string) {
  return PROVIDER_PAGE_SLUGS[provider];
}

export function isProviderDetailPageSlug(slug: string) {
  return Object.values(PROVIDER_PAGE_SLUGS).includes(slug);
}

export function providerNameForDetailSlug(slug: string) {
  return Object.entries(PROVIDER_PAGE_SLUGS).find(([, s]) => s === slug)?.[0];
}

export const PROVIDER_DETAIL_SLUGS = [...new Set(Object.values(PROVIDER_PAGE_SLUGS))];
