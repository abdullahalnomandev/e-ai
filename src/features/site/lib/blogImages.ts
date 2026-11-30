/** Curated Unsplash covers (dummy photography until custom art ships). */
const SLUG_TO_UNSPLASH_ID: Record<string, string> = {
  "one-subscription-five-models": "1551434678-e076c223a692",
  "compare-models-without-copy-paste": "1551288049-bebda4e38f71",
  "global-checkout-for-ai-saas": "1460925895917-afdab827c52f",
  "document-analysis-in-one-thread": "1586281380349-632531db7ed4",
  "shipping-faster-with-eury-code": "1555066931-4365d14bab8c",
  "team-knowledge-without-another-silo": "1522071820081-009f0129c71c",
  "switch-models-during-a-live-project": "1553877522-43269d4ea984",
  "free-plan-to-pro-upgrade-guide": "1556742049-0cfed4f6a45d",
  "provider-pages-and-model-trust": "1552664730-d307ca884978",
};

const DEFAULT_PHOTO = "1497215843250-796b4c87d6b5";

export function blogImageForSlug(slug: string) {
  const id = SLUG_TO_UNSPLASH_ID[slug] ?? DEFAULT_PHOTO;
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&h=900&q=85`;
}

/** @deprecated Use blogImageForSlug */
export function blogDummyImageForIndex(_index: number) {
  return `https://images.unsplash.com/photo-${DEFAULT_PHOTO}?auto=format&fit=crop&w=1600&h=900&q=85`;
}
