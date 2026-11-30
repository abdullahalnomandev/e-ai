import type { PlanId } from "@/features/pricing/lib/plans";
import { CHECKOUT_INTENT_KEY } from "@/features/pricing/lib/plans";

export function saveCheckoutIntent(planId: PlanId) {
  try {
    sessionStorage.setItem(CHECKOUT_INTENT_KEY, planId);
  } catch {
    /* ignore */
  }
}

export function peekCheckoutIntent(): PlanId | null {
  try {
    const raw = sessionStorage.getItem(CHECKOUT_INTENT_KEY);
    const allowed: PlanId[] = [
      "free",
      "student",
      "standard",
      "pro",
      "pro-plus",
      "ultra",
      "teams",
      "team",
    ];
    if (allowed.includes(raw as PlanId)) {
      return raw === "team" ? "teams" : (raw as PlanId);
    }
  } catch {
    /* ignore */
  }
  return null;
}

export function consumeCheckoutIntent(): PlanId | null {
  try {
    const raw = sessionStorage.getItem(CHECKOUT_INTENT_KEY);
    sessionStorage.removeItem(CHECKOUT_INTENT_KEY);
    const allowed: PlanId[] = [
      "free",
      "student",
      "standard",
      "pro",
      "pro-plus",
      "ultra",
      "teams",
      "team",
    ];
    if (allowed.includes(raw as PlanId)) {
      return raw === "team" ? "teams" : (raw as PlanId);
    }
  } catch {
    /* ignore */
  }
  return null;
}

export function checkoutPath(
  localizedPath: (path: string) => string,
  planId?: PlanId,
  options?: { lockPlan?: boolean; seats?: number },
) {
  const base = localizedPath("/dashboard/checkout");
  if (!planId) {
    return base;
  }
  const params = new URLSearchParams({ plan: planId });
  if (options?.lockPlan) {
    params.set("lock", "1");
  }
  if (options?.seats && options.seats > 0) {
    params.set("seats", String(options.seats));
  }
  return `${base}?${params.toString()}`;
}

export function creditTopupCheckoutPath(
  localizedPath: (path: string) => string,
  amountUsd?: number,
) {
  const params = amountUsd ? `?amount=${encodeURIComponent(amountUsd)}` : "";
  return `${localizedPath("/dashboard/checkout/credit-topup")}${params}`;
}

/** Sends the visitor to the product app: sign in first, then land on the plan's checkout. */
export function goToCheckout(
  localizedPath: (path: string) => string,
  planId: PlanId,
  options?: { seats?: number },
): void {
  const checkout = new URL(checkoutPath(localizedPath, planId, options), window.location.origin);
  const redirect = encodeURIComponent(`${checkout.pathname}${checkout.search}`);
  window.location.assign(`${localizedPath("/login")}?redirect=${redirect}`);
}
