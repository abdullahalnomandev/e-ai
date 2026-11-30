import { backendFetch, throwIfNotOk } from "@/shared/lib/backend/client";

/** Public pricing data for the docs, copied from the product app's billing client (read-only, no sign-in). */

export type BillingPlan = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  price: number;
  /** USD price in cents (e.g. 999 = $9.99). 0 = not sold in USD. */
  priceUsd: number;
  /** Annual USD price in cents, total charged per year. Null = yearly billing not offered. */
  priceUsdYearly: number | null;
  /** Per-seat USD price in cents for the Premium seat tier (Team plan). Null = not offered. */
  priceUsdPremiumSeat: number | null;
  /** Yearly equivalent of priceUsdPremiumSeat. */
  priceUsdPremiumSeatYearly: number | null;
  currency: string;
  interval: string;
  /** Free trial length in days when starting this plan. 0 = no trial. */
  trialDays: number;
  features: string[];
  /** Bangla copy; empty/null falls back to the English `name` / `description` / `features`. */
  nameBn?: string | null;
  descriptionBn?: string | null;
  featuresBn?: string[];
  limits: Record<string, unknown>;
  isActive: boolean;
  sortOrder: number;
};

/** Legacy flat list price, in US dollars per million tokens (older backends). */
export type ModelPricing = {
  id: string;
  name: string;
  provider: string;
  inputPerMTok: number;
  outputPerMTok: number;
  cacheWritePerMTok: number | null;
  cacheReadPerMTok: number | null;
  modes: string[];
};

// Mirrors backend/src/core/pricing/price-types.ts (wire shapes).
export type PricingCell = {
  speed: string;
  contextTier: string;
  tokenClass: string;
  cacheTtl: string;
  /** USD per 1M tokens. */
  usd: number;
  /** Came from a modifier rather than a stored rate. */
  derived: boolean;
  window?: string;
};

export type PublicModelPricing = {
  modelId: string;
  name: string;
  provider: string;
  version: string;
  speeds: string[];
  tiers: Array<{ id: string; aboveInputTokens: number }>;
  columns: Array<{ tokenClass: string; cacheTtl: string }>;
  cells: PricingCell[];
};

export type PublicPricingResponse = { models: PublicModelPricing[] };

export async function fetchBillingPlans(): Promise<BillingPlan[]> {
  const response = await backendFetch("/billing/plans", { method: "GET" });
  await throwIfNotOk(response);
  return (await response.json()) as BillingPlan[];
}

/** Public: the pricing docs read this without a sign-in. Either wire shape is accepted. */
export async function fetchModelPricing(): Promise<PublicPricingResponse | ModelPricing[]> {
  const response = await backendFetch("/billing/model-pricing", { method: "GET" });
  await throwIfNotOk(response);
  return (await response.json()) as PublicPricingResponse | ModelPricing[];
}
