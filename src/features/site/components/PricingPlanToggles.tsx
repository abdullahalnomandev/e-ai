"use client";

import { motion } from "framer-motion";
import type { MarketingPricingAudience } from "@/features/pricing/lib/plans";

export type MarketingBillingCycle = "monthly" | "yearly";

type PricingPlanTogglesProps = {
  audience: MarketingPricingAudience;
  billing: MarketingBillingCycle;
  onAudienceChange: (value: MarketingPricingAudience) => void;
  onBillingChange: (value: MarketingBillingCycle) => void;
  labels: {
    individual: string;
    enterprise: string;
    monthly: string;
    yearly: string;
    yearlyBadge: string;
  };
  className?: string;
};

function SegmentedToggle<T extends string>({
  value,
  options,
  onChange,
  name,
  layoutId,
}: {
  value: T;
  options: { id: T; label: string; badge?: string }[];
  onChange: (next: T) => void;
  name: string;
  layoutId: string;
}) {
  return (
    <div className="site-pricing-toggle-group" role="group" aria-label={name}>
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            className={`site-pricing-toggle-btn${active ? " site-pricing-toggle-btn--active" : ""}`}
            aria-pressed={active}
            onClick={() => onChange(option.id)}
          >
            {active ? (
              <motion.span
                layoutId={layoutId}
                className="site-pricing-toggle-indicator"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            <span className="site-pricing-toggle-label">{option.label}</span>
            {option.badge ? <span className="site-pricing-yearly-badge">{option.badge}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

export function PricingPlanToggles({
  audience,
  billing,
  onAudienceChange,
  onBillingChange,
  labels,
  className = "",
}: PricingPlanTogglesProps) {
  return (
    <div className={`site-pricing-toggles ${className}`.trim()}>
      <SegmentedToggle
        name={labels.individual}
        layoutId="pricing-audience"
        value={audience}
        onChange={onAudienceChange}
        options={[
          { id: "individual", label: labels.individual },
          { id: "enterprise", label: labels.enterprise },
        ]}
      />
      <SegmentedToggle
        name={labels.monthly}
        layoutId="pricing-billing"
        value={billing}
        onChange={onBillingChange}
        options={[
          { id: "monthly", label: labels.monthly },
          { id: "yearly", label: labels.yearly, badge: labels.yearlyBadge },
        ]}
      />
    </div>
  );
}