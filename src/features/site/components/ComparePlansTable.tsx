"use client";

import { type CSSProperties, useMemo } from "react";
import { Check } from "lucide-react";
import {
    marketingPlanBillingAmount,
    buildMarketingPlanCompareRows,
    buildMarketingPlanCompareRowsById,
    filterMarketingPlansByAudience,
    isPlanId,
    localizePricingPlans,
    type MarketingPricingAudience,
    type PlanId,
} from "@/features/pricing/lib/plans";
import type { MarketingBillingCycle } from "@/features/site/components/PricingPlanToggles";
import { ArrowIcon } from "@/features/site/components/ui/Button";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { compareHeadlineMaskLines } from "@/features/site/components/SiteCompareTable";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { AnimatedPrice } from "@/shared/components/ui/AnimatedCounter";
import { useContent, useLocale } from "@/shared/components/LocaleProvider";

function featuredColClass(isFeatured: boolean) {
    return isFeatured ? "site-compare-plans-ledger__pro" : "";
}

function IncludedMark() {
    return (
        <span className="site-compare-plans-ledger__yes" aria-label="Included">
            <Check size={15} className="text-ink" strokeWidth={2} aria-hidden />
        </span>
    );
}

function ExcludedMark() {
    return (
        <span className="site-compare-plans-ledger__no" aria-label="Not included">
            —
        </span>
    );
}

type ComparePlansTableProps = {
    onSelect: (planId: PlanId) => void;
    className?: string;
    embedded?: boolean;
    audience?: MarketingPricingAudience;
    billing?: MarketingBillingCycle;
};

export function ComparePlansTable({
    onSelect,
    className = "",
    embedded = false,
    audience = "individual",
    billing = "monthly",
}: ComparePlansTableProps) {
    const { pricingPlans } = useContent();
    const { sections, ui } = useSiteCopy();
    const { plansTitle, plansTitleAccent, plansTitleAccentLine2, plansDescription, plansTagline } =
        sections.compare;
    const locale = useLocale();

    const plans = useMemo(() => {
        const localized = localizePricingPlans(pricingPlans, locale);
        return filterMarketingPlansByAudience(localized, audience);
    }, [pricingPlans, locale, audience]);
    const rows = useMemo(() => {
        // API plans carry feature ids → match by id. Static fallback plans keep the old tier logic.
        if (plans.some((plan) => (plan.compareFeatureItems?.length ?? 0) > 0)) {
            return buildMarketingPlanCompareRowsById(plans);
        }
        return buildMarketingPlanCompareRows(
            plans.map((plan) => ({ id: plan.id, features: plan.compareFeatures ?? plan.features })),
            sections.pricing.paidCompareFeatures,
            sections.pricing.agenticWorkflowCompareLabel,
        );
    }, [plans, sections.pricing.paidCompareFeatures, sections.pricing.agenticWorkflowCompareLabel]);

    const gridCols = plans.length + 1;
    const gridStyle = { "--compare-cols": gridCols } as CSSProperties;

    const shellClass = embedded
        ? "border-t border-light-border pt-12 md:pt-16 scroll-mt-[var(--site-nav-clearance)]"
        : "mt-20 md:mt-28";

    return (
        <div
            className={`${shellClass} ${className}`.trim()}
            id={embedded ? "pricing-compare" : undefined}
            aria-labelledby="compare-plans-title"
        >
            <div className="mb-14 md:mb-16">
                <Reveal kind="drift">
                    <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
                        <span className="site-pricing-label-rule h-px w-8" aria-hidden />
                        {sections.compare.label}
                    </p>
                </Reveal>
                <h2 id="compare-plans-title">
                    <MaskLines
                        as="div"
                        className="heading text-[44px] leading-[0.96] tracking-[-0.045em] text-ink sm:text-[64px] md:text-[84px]"
                        lines={compareHeadlineMaskLines(
                            plansTitle,
                            plansTitleAccent ?? "",
                            plansTitleAccentLine2 ?? "",
                        )}
                    />
                </h2>
                <Reveal kind="blur" delay={0.12} className="mt-6 max-w-xl">
                    <p className="text-[16px] text-ink-muted md:text-[17px]">{plansDescription}</p>
                    {plansTagline ? (
                        <p className="mt-3 text-[16px] font-bold text-ink md:text-[17px]">{plansTagline}</p>
                    ) : null}
                </Reveal>
            </div>

            <Reveal kind="drift" delay={0.06}>
                <div
                    className="site-compare-plans-ledger site-compare-plans-ledger--mono"
                    style={gridStyle}
                    role="table"
                    aria-label="Plan comparison"
                >
                    <div className="site-compare-plans-ledger__viewport">
                        <div className="site-compare-plans-ledger__sheet" style={gridStyle}>
                            <div className="site-compare-plans-ledger__head-feature" role="columnheader">
                                <span className="label-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                                    Feature
                                </span>
                            </div>

                            {plans.map((plan) => {
                                const featured = plan.highlighted;
                                return (
                                    <header
                                        key={plan.id}
                                        role="columnheader"
                                        className={`site-compare-plans-ledger__head-plan ${featuredColClass(!!featured)} ${featured ? "site-compare-plans-ledger__head-plan--lift" : ""
                                            }`}
                                    >
                                        {featured ? (
                                            <p className="label-mono text-[10px] uppercase tracking-[0.1em] text-ink">
                                                {ui.checkout.mostPopular}
                                            </p>
                                        ) : (
                                            <span className="min-h-[1.125rem]" aria-hidden />
                                        )}
                                        <span
                                            className={`site-compare-plans-dot ${featured ? "site-compare-plans-dot--ink" : "site-compare-plans-dot--muted"
                                                }`}
                                            aria-hidden
                                        />
                                        <span className="heading text-[15px] text-ink md:text-[16px]">{plan.name}</span>
                                        <span className="text-[12px] text-ink-muted">
                                            {plan.price !== null ? (
                                                <span className="inline-flex items-baseline gap-0.5">
                                                    <AnimatedPrice
                                                        price={marketingPlanBillingAmount(plan, billing)}
                                                        currency={plan.currency}
                                                        locale={locale}
                                                    />
                                                    <span>
                                                        {billing === "yearly"
                                                            ? ui.checkout.perYear
                                                            : ui.checkout.perMonth}
                                                    </span>
                                                </span>
                                            ) : (
                                                ui.checkout.custom
                                            )}
                                        </span>
                                    </header>
                                );
                            })}

                            {rows.map((row, rowIndex) => (
                                <article
                                    key={row.id ?? row.feature}
                                    className="site-compare-plans-ledger__row"
                                    style={gridStyle}
                                    role="row"
                                >
                                    <div className="site-compare-plans-ledger__feature" role="rowheader">
                                        <Check
                                            size={15}
                                            className="mt-0.5 shrink-0 text-ink"
                                            strokeWidth={2}
                                            aria-hidden
                                        />
                                        <span className="text-[14px] leading-snug text-ink-muted">{row.feature}</span>
                                        <span className="sr-only">{String(rowIndex + 1)}</span>
                                    </div>
                                    {row.cells.map((cell, i) => {
                                        const featured = plans[i]?.highlighted;
                                        const isTier = row.kind === "tier";
                                        return (
                                            <div
                                                key={plans[i]?.id ?? i}
                                                role="cell"
                                                className={`site-compare-plans-ledger__cell ${featuredColClass(!!featured)}`}
                                            >
                                                {isTier ? (
                                                    <span className="heading tabular-nums text-[15px] text-ink">
                                                        {cell}
                                                    </span>
                                                ) : cell ? (
                                                    <IncludedMark />
                                                ) : (
                                                    <ExcludedMark />
                                                )}
                                            </div>
                                        );
                                    })}
                                </article>
                            ))}

                            <div className="site-compare-plans-ledger__foot-spacer" aria-hidden />
                            {plans.map((plan) => {
                                const planId = isPlanId(plan.id) ? plan.id : "free";
                                const featured = plan.highlighted;
                                return (
                                    <div key={plan.id} className="site-compare-plans-ledger__foot-cta">
                                        <button
                                            type="button"
                                            data-track="plan"
                                            data-plan-id={planId}
                                            data-billing-cycle={billing}
                                            onClick={() => onSelect(planId)}
                                            className={`site-compare-plans-ledger__btn site-compare-plans-ledger__btn--compact group/price ${featured ? "site-compare-plans-ledger__btn--primary" : ""
                                                }`}
                                        >
                                            <span>{plan.cta}</span>
                                            <ArrowIcon className="h-4 w-4 opacity-80" plain />
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </Reveal>
        </div>
    );
}