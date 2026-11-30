import pricingDisplay from "@/features/pricing/pricing-display.json";
import { isBangladeshDeployment, localPaymentMethodsLabelForLocale } from "@/shared/lib/define-country";
import { displayMarketingMoneyAmount, formatDisplayNumber } from "@/shared/lib/format-display-number";

export type MarketingPricingPlanCopy = {
  id: string;
  name: string;
  description: string;
  features: readonly string[];
  /** Compare-table bullets when they differ from the card (API `showIn`). */
  compareFeatures?: readonly string[];
  /** API features with stable ids — the compare table matches plans by `id`. */
  compareFeatureItems?: readonly { id: string; label: string; compareSort?: number | null }[];
  cta: string;
  highlighted: boolean;
};

export type MarketingPricingPlan = MarketingPricingPlanCopy & {
  price: number | null;
  /** Explicit yearly amount from the API; otherwise derived from the monthly price. */
  yearlyPrice?: number | null;
  currency: string;
};

/** Edit `src/features/pricing/pricing-display.json` — single source for marketing card amounts (bn + en). */
export const MARKETING_PLAN_DISPLAY_PRICES = pricingDisplay;

export type PlanId =
  | "free"
  | "student"
  | "standard"
  | "pro"
  | "pro-plus"
  | "ultra"
  | "teams"
  | "enterprise"
  | "team";

export type PaymentMethodId = "stripe";

export const PLAN_IDS: PlanId[] = [
  "free",
  "student",
  "standard",
  "pro",
  "pro-plus",
  "ultra",
  "teams",
  "enterprise",
  "team",
];

export const ORGANIZATION_PLAN_SLUG = "teams";

/** Admin-assigned — not shown in checkout or change-plan. Free is shown (for reference/downgrade),
 * even though the backend still rejects change-plan → free with a "cancel your subscription" message. */
export const SELF_SERVICE_HIDDEN_PLAN_SLUGS = ["enterprise"] as const;

export function isSelfServiceCheckoutPlan(slug: string): boolean {
  return !(SELF_SERVICE_HIDDEN_PLAN_SLUGS as readonly string[]).includes(slug);
}

export function filterSelfServiceCheckoutPlans<T extends { slug: string }>(plans: readonly T[]): T[] {
  return plans.filter((plan) => isSelfServiceCheckoutPlan(plan.slug));
}

/** Seat-based org checkout (Teams plan; legacy `team` slug still works). */
export function isOrganizationPlanSlug(slug: string): boolean {
  return slug === ORGANIZATION_PLAN_SLUG || slug === "team";
}

export function isPlanId(value: string): value is PlanId {
  return PLAN_IDS.includes(value as PlanId);
}

/** Personal tiers below Ultra — sidebar/profile upgrade CTA only for these. */
const PERSONAL_PLANS_WITH_UPGRADE: PlanId[] = ["free", "student", "standard", "pro", "pro-plus"];

export function showPersonalUpgradeCta(planId: string): boolean {
  return PERSONAL_PLANS_WITH_UPGRADE.includes(planId as PlanId);
}

export function formatPlanLabel(slug: string): string {
  if (slug === "pro-plus") return "Pro+";
  if (slug === "teams") return "Teams";
  if (slug === "team") return "Teams";
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}

/**
 * Stripe is the only checkout method — its own test/sandbox mode (test-mode
 * API keys) stands in for what used to be a separate local dummy gateway,
 * so there's nothing left to choose between.
 */
export const checkoutPaymentMethods = [
  {
    id: "stripe" as const,
    name: "Stripe",
    src: "/payments/stripe.svg",
    width: 67,
    height: 28,
    color: "#635BFF",
    accent: "rgba(99, 91, 255, 0.12)",
  },
] as const;

/** Same list as `checkoutPaymentMethods` — kept as a separate export for public marketing surfaces (pricing copy, footer/contact logos). */
export const publicPaymentMethods = checkoutPaymentMethods;

export function displayPaymentMethodsForLocale(_locale: string) {
  return checkoutPaymentMethods;
}

/** Pricing footers, contact copy — respects `NEXT_PUBLIC_DEFINE_COUNTRY`. */
export function formatMarketingPaymentList(locale: string): string {
  if (isBangladeshDeployment()) {
    return localPaymentMethodsLabelForLocale(locale);
  }
  const names = checkoutPaymentMethods.map((method) => method.name);
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")}, or ${names.at(-1)}`;
}

/** Whether marketing surfaces show local BD payment copy instead of Stripe logos. */
export function showsLocalPaymentMarketing(): boolean {
  return isBangladeshDeployment();
}

type MarketingLocalePriceTable = (typeof MARKETING_PLAN_DISPLAY_PRICES)["bn"];
type MarketingPriceTableKey = "bn" | "en";

function marketingPriceTableKeyForLocale(locale: string): MarketingPriceTableKey {
  const useBdtDisplay = isBangladeshDeployment() || locale === "bn";
  return useBdtDisplay ? "bn" : "en";
}

function marketingLocalePriceTable(locale: string): MarketingLocalePriceTable {
  return MARKETING_PLAN_DISPLAY_PRICES[marketingPriceTableKeyForLocale(locale)];
}

export type MarketingEnterpriseSeatConfig = {
  min: number;
  default: number;
  max: number;
};

export function marketingYearlyDiscountRate(): number {
  const raw = (MARKETING_PLAN_DISPLAY_PRICES as { yearlyDiscountPercent?: number }).yearlyDiscountPercent;
  return typeof raw === "number" && raw > 0 ? raw / 100 : 0.05;
}

/**
 * Monthly toggle: monthly rate. Yearly toggle: 12× monthly total minus
 * `yearlyDiscountPercent` (e.g. 149×12×0.95 ≈ 1699).
 */
export function marketingBillingDisplayAmount(
  monthlyAmount: number,
  billing: "monthly" | "yearly",
): number {
  if (monthlyAmount <= 0) return monthlyAmount;
  if (billing === "monthly") return monthlyAmount;
  return Math.round(monthlyAmount * 12 * (1 - marketingYearlyDiscountRate()));
}

export function marketingPlanBillingAmount(
  plan: { price: number | null; yearlyPrice?: number | null; currency?: string },
  billing: "monthly" | "yearly",
): number {
  const currency = plan.currency ?? "$";
  const monthly = plan.price ?? 0;
  let amount: number;
  if (billing === "monthly") {
    amount = monthly;
  } else if (plan.yearlyPrice === undefined) {
    amount = marketingBillingDisplayAmount(monthly, billing);
  } else {
    amount =
      plan.yearlyPrice !== null && plan.yearlyPrice > 0 ? plan.yearlyPrice : monthly * 12;
  }
  return displayMarketingMoneyAmount(amount, currency);
}

/** True when any plan's yearly amount is actually cheaper than 12× monthly. */
export function marketingPlansHaveYearlyDiscount(
  plans: readonly { price: number | null; yearlyPrice?: number | null }[],
): boolean {
  return plans.some((plan) => {
    const monthly = plan.price ?? 0;
    return monthly > 0 && marketingPlanBillingAmount(plan, "yearly") < monthly * 12;
  });
}

/** @deprecated Use `marketingBillingDisplayAmount`. */
export function applyMarketingYearlyDiscount(
  monthlyAmount: number,
  billing: "monthly" | "yearly",
): number {
  return marketingBillingDisplayAmount(monthlyAmount, billing);
}

export function marketingEnterpriseSeatConfig(locale: string): MarketingEnterpriseSeatConfig {
  const table = marketingLocalePriceTable(locale);
  const raw = table.enterpriseSeats;
  const min = typeof raw?.min === "number" && raw.min > 0 ? raw.min : 3;
  const max = typeof raw?.max === "number" && raw.max >= min ? raw.max : 50;
  const defaultSeats =
    typeof raw?.default === "number" && raw.default >= min && raw.default <= max ? raw.default : min;
  return { min, default: defaultSeats, max };
}

export function displayMarketingPlanPrice(locale: string, planId: string) {
  const table = marketingLocalePriceTable(locale);
  const currency = table.currency;
  const raw = table.plans[planId as keyof typeof table.plans];
  const price =
    typeof raw === "number"
      ? raw <= 0
        ? raw
        : displayMarketingMoneyAmount(raw, currency)
      : null;
  return {
    price,
    currency,
  };
}

export function displayPlanPriceForLocale(locale: string, planId: PlanId) {
  return displayMarketingPlanPrice(locale, planId);
}

export type MarketingPricingAudience = "individual" | "enterprise";

const ENTERPRISE_MARKETING_PLAN_IDS = new Set(["teams", "team", "enterprise"]);

export function isEnterpriseMarketingPlan(planId: string): boolean {
  return ENTERPRISE_MARKETING_PLAN_IDS.has(planId);
}

export function filterMarketingPlansByAudience<T extends { id: string }>(
  plans: readonly T[],
  audience: MarketingPricingAudience,
): T[] {
  return plans.filter((plan) =>
    audience === "enterprise" ? isEnterpriseMarketingPlan(plan.id) : !isEnterpriseMarketingPlan(plan.id),
  );
}

export function withMarketingPlanPrices<T extends { pricingPlans: readonly MarketingPricingPlanCopy[] }>(
  messages: T,
  locale: string,
): Omit<T, "pricingPlans"> & { pricingPlans: MarketingPricingPlan[] } {
  return {
    ...messages,
    pricingPlans: messages.pricingPlans.map((plan) => ({
      ...plan,
      ...displayMarketingPlanPrice(locale, plan.id),
    })),
  };
}

/**
 * User-facing money in settings and billing lists — BN keeps ৳; EN never
 * shows the taka sign. `amount` is in the unit the backend actually stores:
 * BDT is whole taka (`Plan.price`), but USD is cents (`Plan.priceUsd`,
 * `Payment.amount` for a USD-method payment) — so only USD needs /100.
 */
export function formatBillingAmount(
  locale: string,
  currency: string,
  amount: number,
): string {
  if (locale === "bn" && (currency === "BDT" || currency === "৳")) {
    const taka = displayMarketingMoneyAmount(amount, "৳");
    return `৳${formatDisplayNumber(taka, locale)}`;
  }
  if (currency === "৳" || currency === "BDT") {
    const taka = displayMarketingMoneyAmount(amount, currency);
    return `৳${formatDisplayNumber(taka, locale)}`;
  }
  if (currency === "USD") {
    return `$${(amount / 100).toFixed(2)}`;
  }
  const symbol = currency === "BDT" ? "$" : `${currency} `;
  return `${symbol}${amount.toLocaleString()}`;
}

/** Fill amounts from `pricing-display.json` only for plans that are not already priced (API plans are). */
export function localizePricingPlans<T extends MarketingPricingPlanCopy & { price?: number | null; currency?: string }>(
  plans: readonly T[],
  locale: string,
): (T & { price: number | null; currency: string })[] {
  return plans.map((plan) =>
    plan.price !== undefined && plan.currency
      ? (plan as T & { price: number | null; currency: string })
      : { ...plan, ...displayMarketingPlanPrice(locale, plan.id) },
  );
}

/** Skip tier summary bullets like “Everything in Pro” / “Pro-তে সব কিছু” — inheritance is applied in code. */
export function isTierInheritanceFeatureLabel(feature: string): boolean {
  const text = feature.trim();
  if (/^everything in /i.test(text)) return true;
  if (/তে\s+সব\s+কিছু/i.test(text)) return true;
  return false;
}

export type MarketingPlanCompareRow = {
  id?: string;
  feature: string;
  kind?: "boolean" | "tier";
  cells: boolean[] | (number | string)[];
};

function hasMarketingFeatureSort(value: unknown): boolean {
  if (typeof value === "number" && Number.isFinite(value)) return true;
  if (typeof value === "string" && value.trim() !== "") {
    return Number.isFinite(Number(value));
  }
  return false;
}

/** API `planSort` / `compareSort` — numeric ascending; missing values sort after numbered rows. */
export function marketingFeatureSortOrder(value: unknown, originalIndex: number): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return 1_000_000 + originalIndex;
}

/** Free = 0, Student = 5, each further paid tier +5 (10, 15, 20, …). */
export function agenticWorkflowTierValues(plans: readonly { id: string }[]): number[] {
  let paidStep = 0;
  return plans.map((plan) => {
    if (plan.id === "free") return 0;
    paidStep += 1;
    return paidStep * 5;
  });
}

/**
 * Compare rows from API feature ids — row order follows `compareSort` (10, 20, 60, 90, …).
 */
export function buildMarketingPlanCompareRowsById(
  plans: readonly { compareFeatureItems?: readonly { id: string; label: string; compareSort?: number | null }[] }[],
): MarketingPlanCompareRow[] {
  const meta = new Map<string, { label: string; order: number }>();
  let missingSortOrdinal = 0;
  for (const plan of plans) {
    for (const item of plan.compareFeatureItems ?? []) {
      const order = marketingFeatureSortOrder(item.compareSort, missingSortOrdinal);
      if (!hasMarketingFeatureSort(item.compareSort)) missingSortOrdinal += 1;
      const prev = meta.get(item.id);
      if (!prev) {
        meta.set(item.id, { label: item.label, order });
        continue;
      }
      meta.set(item.id, {
        label: prev.label,
        order: Math.min(prev.order, order),
      });
    }
  }
  const rows = [...meta.entries()].sort(([, a], [, b]) => {
    if (a.order !== b.order) return a.order - b.order;
    return a.label.localeCompare(b.label);
  });
  return rows.map(([id, { label }]) => ({
    id,
    feature: label,
    kind: "boolean" as const,
    cells: plans.map((plan) => (plan.compareFeatureItems ?? []).some((item) => item.id === id)),
  }));
}

/** Build compare-matrix rows from the same `pricingPlans` bullets shown on marketing cards. */
export function buildMarketingPlanCompareRows(
  plans: readonly { id: string; features: readonly string[] }[],
  paidOnlyFeatures: readonly string[] = [],
  agenticWorkflowLabel?: string,
): MarketingPlanCompareRow[] {
  const cumulative: string[][] = [];

  for (let i = 0; i < plans.length; i += 1) {
    const inherited = i > 0 ? [...cumulative[i - 1]] : [];
    const added = plans[i].features.filter((f) => !isTierInheritanceFeatureLabel(f));
    cumulative.push([...inherited, ...added]);
  }

  const orderedFeatures: string[] = [];
  const seen = new Set<string>();
  for (const list of cumulative) {
    for (const feature of list) {
      if (seen.has(feature)) continue;
      seen.add(feature);
      orderedFeatures.push(feature);
    }
  }

  const fromPlans: MarketingPlanCompareRow[] = orderedFeatures.map((feature) => ({
    feature,
    kind: "boolean",
    cells: cumulative.map((list) => list.includes(feature)),
  }));

  const agenticRow: MarketingPlanCompareRow | null = agenticWorkflowLabel
    ? {
        feature: agenticWorkflowLabel,
        kind: "tier",
        cells: agenticWorkflowTierValues(plans),
      }
    : null;

  const paidOnly: MarketingPlanCompareRow[] = paidOnlyFeatures.map((feature) => ({
    feature,
    kind: "boolean",
    cells: plans.map((plan) => plan.id !== "free"),
  }));

  const capabilityRows = [...(agenticRow ? [agenticRow] : []), ...paidOnly];

  return [...fromPlans, ...capabilityRows];
}

export const CHECKOUT_INTENT_KEY = "eury-checkout-plan";

export function generateTransactionId(method: PaymentMethodId): string {
  const prefix = method.toUpperCase().slice(0, 2);
  const time = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `EURY-${prefix}${time}${rand}`;
}

/** Fallback copy when `/billing/plans` has not loaded yet. Mirrors seeded plans. */
export const PLAN_FEATURES: Record<PlanId, string[]> = {
  free: ["Access to base models", "Basic chat history"],
  student: [
    "GPT, Claude, Gemini, DeepSeek & Grok",
    "Document & Excel analysis",
    "Image understanding",
    "Web search",
  ],
  standard: [
    "Everything in Student",
    "Higher monthly AI credit",
    "All premium models included",
    "Web search & file uploads",
  ],
  pro: [
    "Everything in Standard",
    "Higher monthly AI credit",
    "Priority model routing",
    "Advanced exports",
  ],
  "pro-plus": [
    "Everything in Pro",
    "Higher monthly AI credit",
    "Priority model routing",
    "Advanced exports",
  ],
  ultra: [
    "Everything in Pro+",
    "Highest personal AI credit",
    "Fastest priority queue",
  ],
  teams: [
    "Everything in Ultra",
    "Team collaboration",
    "Organization knowledge files",
    "Per-seat billing",
    "Priority support",
  ],
  team: [
    "Everything in Ultra",
    "Team collaboration",
    "Organization knowledge files",
    "Per-seat billing",
    "Priority support",
  ],
  enterprise: [
    "Custom usage limits",
    "Organization & team features",
    "Priority support",
    "Assigned by your account team",
  ],
};

/** USD micros of AI credit → the same "$X.XX" shape as `formatUsdMicros`, without importing the usage module. */
export function formatCreditUsdMicros(creditUsdMicros: number): string {
  return `$${(creditUsdMicros / 1_000_000).toFixed(2)}`;
}

export function catalogFeatureList(features: unknown, fallback: string[]): string[] {
  if (!Array.isArray(features)) return fallback;
  const list = features.filter(
    (item): item is string => typeof item === "string" && item.trim().length > 0,
  );
  return list.length > 0 ? list : fallback;
}

/**
 * The plan's real monthly USD price — what checkout actually charges. Every
 * checkout is USD now regardless of locale (see `BillingCheckoutService`), so
 * unlike `displayPlanPriceForLocale`'s static table (marketing-page display
 * only, see `Pricing.tsx`) this never consults a locale-keyed display table,
 * and it works for any plan row from `/billing/plans`, not just built-in ids.
 */
export function formatPlanUsdPrice(
  plan: { priceUsd: number } | undefined,
  freeLabel: string,
  perMonth: string,
): string {
  if (!plan || plan.priceUsd <= 0) return freeLabel;
  return `$${(plan.priceUsd / 100).toFixed(2)}${perMonth}`;
}
