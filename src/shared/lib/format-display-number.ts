import { getLocaleMeta } from "./i18n/config";

/** Marketing / UI amounts — Bengali locale uses ০–৯; English uses 0–9. */
export function formatDisplayNumber(value: number, locale: string): string {
  const tag = getLocaleMeta(locale).numberLocale;
  return value.toLocaleString(tag);
}

export function isBdtCurrency(currency: string): boolean {
  return currency === "৳" || currency === "BDT";
}

/** Pricing / marketing UI — BDT amounts are whole taka (`public/plans`, `pricing-display.json`). */
export function displayMarketingMoneyAmount(price: number, currency: string): number {
  if (!isBdtCurrency(currency) || !Number.isFinite(price)) return price;
  if (price <= 0) return price;
  return Math.round(price);
}

/** Formatted marketing price with currency symbol (৳, $, or passthrough). */
export function formatMarketingMoney(
  amount: number,
  currency: string,
  locale: string,
): string {
  const value = displayMarketingMoneyAmount(amount, currency);
  const formatted = formatDisplayNumber(value, locale);
  if (isBdtCurrency(currency)) return `৳${formatted}`;
  if (currency === "$" || currency === "USD") return `$${formatted}`;
  if (currency.trim()) return `${currency}${formatted}`;
  return formatted;
}
