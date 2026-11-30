"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Minus, Plus } from "lucide-react";
import type { MarketingBillingCycle } from "@/features/site/components/PricingPlanToggles";
import {
  marketingPlanBillingAmount,
  marketingEnterpriseSeatConfig,
  type MarketingPricingPlan,
} from "@/features/pricing/lib/plans";
import { ArrowIcon } from "@/features/site/components/ui/Button";
import { SmoothPrice } from "@/shared/components/ui/AnimatedCounter";
import { useLocale } from "@/shared/components/LocaleProvider";

type EnterpriseTeamsPricingCardProps = {
  plan: MarketingPricingPlan;
  billing: MarketingBillingCycle;
  copy: {
    mostPopular: string;
    perMonth: string;
    seatsLabel: string;
    seatsDecrease: string;
    seatsIncrease: string;
    seatsMinHint: string;
    enterpriseSeatBadge: string;
    enterpriseSeatHeadline: string;
    enterprisePerSeatNote: string;
    enterpriseTotalForSeats: string;
  };
  onSelect: (seats: number) => void;
};

export function EnterpriseTeamsPricingCard({ plan, billing, copy, onSelect }: EnterpriseTeamsPricingCardProps) {
  const locale = useLocale();
  const limits = useMemo(() => marketingEnterpriseSeatConfig(locale), [locale]);
  const [seats, setSeats] = useState(limits.default);

  useEffect(() => {
    setSeats((prev) => Math.min(Math.max(prev, limits.min), limits.max));
  }, [limits.min, limits.max, limits.default]);

  const displayPerSeat = marketingPlanBillingAmount(plan, billing);
  const displayPackage = displayPerSeat * seats;

  return (
    <article className="site-pricing-card site-pricing-card--compact site-pricing-card--enterprise site-pricing-card--featured glow-border flex min-h-full w-full flex-col rounded-xl p-5 md:p-6">
      <div className="mb-2.5 flex min-h-[1.125rem] items-center justify-between gap-2">
        <p className="label-mono text-[10px] uppercase tracking-[0.1em] text-accent">
          {plan.highlighted ? copy.mostPopular : null}
        </p>
        <span className="site-pricing-enterprise-badge site-pricing-enterprise-badge--compact shrink-0">
          {copy.enterpriseSeatBadge}
        </span>
      </div>

      <header>
        <h3 className="heading text-[18px] text-ink">{plan.name}</h3>
        <p className="mt-1.5 text-[13px] leading-snug text-ink-muted">{copy.enterpriseSeatHeadline}</p>
        <p className="mt-1.5 text-[13px] leading-snug text-ink-muted">{plan.description}</p>
        <p className="mt-1.5 text-[12px] text-ink-muted">
          {copy.seatsMinHint.replace("{count}", String(limits.min))}
        </p>
      </header>

      <div className="site-pricing-seats-row site-pricing-seats-row--compact mt-4">
        <span className="text-[13px] font-medium text-ink">{copy.seatsLabel}</span>
        <div className="site-pricing-seats-stepper">
          <button
            type="button"
            className="site-pricing-seats-btn"
            aria-label={copy.seatsDecrease}
            disabled={seats <= limits.min}
            onClick={() => setSeats((count) => Math.max(limits.min, count - 1))}
          >
            <Minus size={16} strokeWidth={2} aria-hidden />
          </button>
          <motion.span
            key={seats}
            className="site-pricing-seats-value tabular-nums"
            aria-live="polite"
            initial={{ opacity: 0.55, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 520, damping: 28 }}
          >
            {seats}
          </motion.span>
          <button
            type="button"
            className="site-pricing-seats-btn"
            aria-label={copy.seatsIncrease}
            disabled={seats >= limits.max}
            onClick={() => setSeats((count) => Math.min(limits.max, count + 1))}
          >
            <Plus size={16} strokeWidth={2} aria-hidden />
          </button>
        </div>
      </div>

      <div className="my-5">
        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
          <span className="heading text-[32px] leading-none tracking-tight text-ink">
            <SmoothPrice price={displayPerSeat} currency={plan.currency} locale={locale} />
          </span>
          <span className="text-[13px] text-ink-muted">{copy.perMonth}</span>
        </div>
        <p className="mt-1 text-[12px] text-ink-muted">
          {copy.enterprisePerSeatNote.replace("{amount}", "").trim()}
        </p>
        <p className="mt-2 text-[12px] leading-snug text-ink-muted">
          {copy.enterpriseTotalForSeats.split("{amount}").map((part, index, parts) => (
            <span key={index}>
              {part.replace("{count}", String(seats))}
              {index < parts.length - 1 ? (
                <>
                  <SmoothPrice price={displayPackage} currency={plan.currency} locale={locale} />
                  {copy.perMonth}
                </>
              ) : null}
            </span>
          ))}
        </p>
      </div>

      <ul className="mb-5 flex flex-1 flex-col gap-2 border-t border-light-border pt-5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-[13px] leading-snug text-ink-muted">
            <Check size={14} className="mt-0.5 shrink-0 text-accent" strokeWidth={2} aria-hidden />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        data-track="plan"
        data-plan-id={plan.id}
        data-billing-cycle={billing}
        data-seat-count={seats}
        onClick={() => onSelect(seats)}
        className="site-pricing-cta site-pricing-cta--featured site-pricing-cta--compact group/price"
      >
        <span>{plan.cta}</span>
        <ArrowIcon className="h-4 w-4 opacity-80" plain />
      </button>
    </article>
  );
}