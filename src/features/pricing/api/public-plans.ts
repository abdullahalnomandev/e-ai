import { getBackendUrl } from "@/shared/lib/backend/config";
import { reportCaughtError } from "@/shared/lib/error-reporter";
import {
  isEnterpriseMarketingPlan,
  marketingFeatureSortOrder,
  type MarketingPricingPlan,
} from "@/features/pricing/lib/plans";
import type { Messages } from "@/locales/types";
import { BD_STUDENT_MONTHLY_BDT } from "@/shared/lib/define-country";
import { formatDisplayNumber } from "@/shared/lib/format-display-number";

type PublicPlanFeature = {
  id: string;
  label: string;
  labelBn: string | null;
  showIn: "both" | "plans" | "compare" | string;
  planSort?: number | null;
  compareSort?: number | null;
};

type PublicPlanPrice = {
  currency: string;
  monthly: number | null;
  yearly: number | null;
};

export type PublicPlan = {
  slug: string;
  name: string;
  nameBn: string | null;
  description: string;
  descriptionBn: string | null;
  prices: PublicPlanPrice[];
  trialDays: number;
  monthlyCredit: number;
  features: PublicPlanFeature[];
  selfServe: boolean;
  isFree: boolean;
};

/** `prices[0].currency` → marketing symbol (BDT → ৳, USD → $). */
export function marketingCurrencySymbol(currency: string | undefined): string {
  const code = (currency ?? "").trim().toUpperCase();
  if (code === "BDT") return "৳";
  if (code === "USD") return "$";
  return currency?.trim() || "৳";
}

/** Browser fetch for marketing pricing (cards, compare table, entry-price copy). */
export async function fetchPublicPlans(): Promise<PublicPlan[] | null> {
  const path = "/public/plans";
  try {
    const response = await fetch(`${getBackendUrl()}${path}`, {
      cache: "no-store",
      credentials: "omit",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const body = (await response.json()) as { plans?: PublicPlan[] };
    return Array.isArray(body.plans) && body.plans.length > 0 ? body.plans : null;
  } catch (error) {
    reportCaughtError(error, { type: "PublicPlansError", location: `GET ${path}`, source: "http" });
    return null;
  }
}

function pickBn(bn: string | null | undefined, en: string): string {
  return bn && bn.trim() ? bn : en;
}

function normalizePrice(amount: number | null | undefined): number | null {
  if (typeof amount !== "number" || amount <= 0) return null;
  return Math.round(amount);
}

/** Ascending `planSort` / `compareSort` (10 → 20 → 60 → 90); `null` stays in API order after those. */
function sortApiFeatures<T extends PublicPlanFeature>(
  items: readonly T[],
  sortKey: "planSort" | "compareSort",
): T[] {
  return [...items]
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const oa = marketingFeatureSortOrder(a.item[sortKey], a.index);
      const ob = marketingFeatureSortOrder(b.item[sortKey], b.index);
      return oa !== ob ? oa - ob : a.index - b.index;
    })
    .map(({ item }) => item);
}

function planCta(locale: string, name: string, isFree: boolean, fallback: readonly MarketingPricingPlan[]): string {
  if (isFree) {
    const freeCta = fallback.find((plan) => plan.id === "free")?.cta;
    if (freeCta) return freeCta;
  }
  return locale === "bn" ? `${name} নিন` : `Go ${name}`;
}

function primaryPrice(plan: PublicPlan): PublicPlanPrice | undefined {
  return plan.prices[0];
}

/** Cheapest paid monthly price from `prices[0]` — "From ৳…" copy on BD marketing. */
export function entryMonthlyPrice(plans: readonly PublicPlan[]): number | null {
  const amounts = plans
    .filter((plan) => !plan.isFree)
    .map((plan) => normalizePrice(primaryPrice(plan)?.monthly))
    .filter((amount): amount is number => amount !== null);
  return amounts.length > 0 ? Math.min(...amounts) : null;
}

const STATIC_ENTRY_PRICE_PATTERN = new RegExp(
  `৳\\s?(${BD_STUDENT_MONTHLY_BDT}|${formatDisplayNumber(BD_STUDENT_MONTHLY_BDT, "bn")})(?![\\d০-৯,])`,
  "g"
);

function replaceEntryPrice<T>(value: T, en: string, bn: string): T {
  if (typeof value === "string") {
    return value.replace(STATIC_ENTRY_PRICE_PATTERN, (_match, digits: string) =>
      /^\d/.test(digits) ? `৳${en}` : `৳${bn}`
    ) as T;
  }
  if (Array.isArray(value)) return value.map((item) => replaceEntryPrice(item, en, bn)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, replaceEntryPrice(item, en, bn)])) as T;
  }
  return value;
}

/** Merge live API plans into locale messages — call from the client only. */
export function applyPublicPlansToMessages(
  messages: Messages,
  plans: readonly PublicPlan[],
  locale: string,
): Messages {
  return {
    ...withEntryPriceFromPlans(messages, plans),
    pricingPlans: mapPublicPlansToMarketing(plans, locale, messages.pricingPlans),
  };
}

/** Swap the hard-coded "From ৳149" copy for the API's cheapest paid plan. */
export function withEntryPriceFromPlans<T extends object>(messages: T, plans: readonly PublicPlan[]): T {
  const entry = entryMonthlyPrice(plans);
  if (entry === null || entry === BD_STUDENT_MONTHLY_BDT) return messages;
  return replaceEntryPrice(messages, formatDisplayNumber(entry, "en"), formatDisplayNumber(entry, "bn"));
}

/** API plans → marketing card shape. Bangla fields fall back to English when null/empty. */
export function mapPublicPlansToMarketing(
  plans: readonly PublicPlan[],
  locale: string,
  fallback: readonly MarketingPricingPlan[]
): MarketingPricingPlan[] {
  const bn = locale === "bn";
  const featuredSlug = plans.filter((plan) => !isEnterpriseMarketingPlan(plan.slug))[2]?.slug;
  return plans.map((plan) => {
    const name = bn ? pickBn(plan.nameBn, plan.name) : plan.name;
    const label = (feature: PublicPlanFeature) => (bn ? pickBn(feature.labelBn, feature.label) : feature.label);

    const priceRow = primaryPrice(plan);
    const currency = marketingCurrencySymbol(priceRow?.currency);
    const monthly = normalizePrice(priceRow?.monthly);

    const planFeatures = sortApiFeatures(
      plan.features.filter((f) => f.showIn !== "compare"),
      "planSort",
    );
    const compareFeatures = sortApiFeatures(
      plan.features.filter((f) => f.showIn !== "plans"),
      "compareSort",
    );

    return {
      id: plan.slug,
      name,
      description: bn ? pickBn(plan.descriptionBn, plan.description) : plan.description,
      features: planFeatures.map(label),
      compareFeatures: compareFeatures.map(label),
      compareFeatureItems: compareFeatures.map((f) => ({
        id: f.id,
        label: label(f),
        compareSort: f.compareSort ?? null,
      })),
      cta: planCta(locale, name, plan.isFree, fallback),
      highlighted: plan.slug === featuredSlug,
      price: plan.isFree ? 0 : monthly,
      yearlyPrice: normalizePrice(priceRow?.yearly),
      currency,
    };
  });
}