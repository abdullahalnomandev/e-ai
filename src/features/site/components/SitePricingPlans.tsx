"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { useContainedHorizontalWheel } from "@/shared/hooks/useContainedHorizontalWheel";
import { useHorizontalDragScroll } from "@/shared/hooks/useHorizontalDragScroll";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { goToCheckout } from "@/features/pricing/lib/checkout";
import {
  marketingPlanBillingAmount,
  marketingPlansHaveYearlyDiscount,
  filterMarketingPlansByAudience,
  localizePricingPlans,
  type MarketingPricingAudience,
  type PlanId,
} from "@/features/pricing/lib/plans";
import { PricingPlanToggles, type MarketingBillingCycle } from "@/features/site/components/PricingPlanToggles";
import { ArrowIcon } from "@/features/site/components/ui/Button";
import { pricingHeadlineMaskLines } from "@/features/site/components/SiteCompareTable";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { AnimatedPrice } from "@/shared/components/ui/AnimatedCounter";
import { useContent, useLocale, useLocalizedPath } from "@/shared/components/LocaleProvider";
import { PricingPayTodayDock } from "@/features/site/components/pricing/PricingPayTodayDock";
import { ComparePlansTable } from "./ComparePlansTable";
import { EnterpriseCustomContactCard } from "./EnterpriseCustomContactCard";
import { EnterpriseTeamsPricingCard } from "./EnterpriseTeamsPricingCard";

function pricingGridClass(count: number): string {
  if (count >= 5) return "xl:grid-cols-5";
  if (count === 4) return "xl:grid-cols-4";
  if (count === 3) return "xl:grid-cols-3";
  return "xl:grid-cols-2";
}

type SitePricingPlansProps = {
  id?: string;
  showHeader?: boolean;
  headlineLines?: ReactNode[];
  className?: string;
  sectionRef?: RefObject<HTMLElement | null>;
  plansPanelRef?: RefObject<HTMLDivElement | null>;
  /** Edge-to-edge plan cards across the viewport (#pricing marketing section). */
  cardsBleed?: boolean;
  /** Dedicated `/pricing` page — relax pay-today dock visibility. */
  beneathHero?: boolean;
  onAudienceChange?: (audience: MarketingPricingAudience) => void;
};

export function SitePricingPlans({
  id,
  showHeader = true,
  headlineLines,
  className = "",
  sectionRef,
  plansPanelRef,
  cardsBleed = false,
  beneathHero = false,
  onAudienceChange,
}: SitePricingPlansProps) {
  const payTodayRailRef = useRef<HTMLDivElement>(null);
  const payTodayScrollSentinelRef = useRef<HTMLDivElement>(null);
  const mobilePayTodaySlotRef = useRef<HTMLDivElement>(null);
  const [payTodayDockOpen, setPayTodayDockOpen] = useState(false);
  const [payTodayDockEnter, setPayTodayDockEnter] = useState(0);

  const onPayTodayLayoutChange = useCallback((open: boolean, enterBeat: number) => {
    setPayTodayDockOpen(open);
    setPayTodayDockEnter(enterBeat);
  }, []);
  const { pricingPlans, ui, site } = useContent();
  const { sections } = useSiteCopy();
  const locale = useLocale();
  const allPlans = localizePricingPlans(pricingPlans, locale);
  const [audience, setAudience] = useState<MarketingPricingAudience>("individual");
  /** Audience whose cards are on screen — lags `audience` until the exit animation finishes. */
  const [shownAudience, setShownAudience] = useState<MarketingPricingAudience>("individual");
  const audienceRef = useRef(audience);
  audienceRef.current = audience;
  const [billing, setBilling] = useState<MarketingBillingCycle>("monthly");
  const plans = useMemo(
    () => filterMarketingPlansByAudience(allPlans, audience),
    [allPlans, audience],
  );

  useEffect(() => {
    onAudienceChange?.(audience);
  }, [audience, onAudienceChange]);
  const gridClass = pricingGridClass(plans.length);
  const individualScrollerRef = useRef<HTMLDivElement>(null);
  const enterpriseScrollerRef = useRef<HTMLDivElement>(null);
  const individualDragScroll = useHorizontalDragScroll(individualScrollerRef);
  const enterpriseDragScroll = useHorizontalDragScroll(enterpriseScrollerRef);
  const [individualScrollerEl, setIndividualScrollerEl] = useState<HTMLDivElement | null>(null);
  const [enterpriseScrollerEl, setEnterpriseScrollerEl] = useState<HTMLDivElement | null>(null);
  const attachIndividualScroller = useCallback((node: HTMLDivElement | null) => {
    individualScrollerRef.current = node;
    setIndividualScrollerEl(node);
  }, []);
  const attachEnterpriseScroller = useCallback((node: HTMLDivElement | null) => {
    enterpriseScrollerRef.current = node;
    setEnterpriseScrollerEl(node);
  }, []);
  useContainedHorizontalWheel(individualScrollerEl);

  const [activePlanIndex, setActivePlanIndex] = useState(0);
  useEffect(() => {
    const scroller = individualScrollerEl;
    if (!scroller) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const cards = scroller.querySelectorAll<HTMLElement>(":scope > .site-pricing-card");
      const left = scroller.getBoundingClientRect().left;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const dist = Math.abs(card.getBoundingClientRect().left - left);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      if (scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 2) best = cards.length - 1;
      setActivePlanIndex(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", onScroll);
    };
  }, [individualScrollerEl]);

  const scrollToPlan = useCallback(
    (index: number) => {
      const card = individualScrollerEl?.querySelectorAll<HTMLElement>(":scope > .site-pricing-card")[index];
      if (!card || !individualScrollerEl) return;
      const offset = card.getBoundingClientRect().left - individualScrollerEl.getBoundingClientRect().left;
      individualScrollerEl.scrollTo({ left: individualScrollerEl.scrollLeft + offset, behavior: "smooth" });
    },
    [individualScrollerEl],
  );
  useContainedHorizontalWheel(enterpriseScrollerEl);

  const activeScrollerEl = shownAudience === "individual" ? individualScrollerEl : enterpriseScrollerEl;

  const syncPayTodayLayout = useCallback(() => {
    const scroller = activeScrollerEl;
    const body = scroller?.closest<HTMLElement>(".site-pricing-body");
    const section = scroller?.closest<HTMLElement>(".site-pricing-section");
    if (!scroller || !body || !section) return;

    const cards = scroller.querySelectorAll<HTMLElement>(":scope > .site-pricing-card");
    const planCount = cards.length;
    if (planCount === 0) return;

    // offsetTop/offsetHeight ignore the enter animation's translateY, so the first frame already matches.
    const layoutTopWithin = (el: HTMLElement, ancestor: HTMLElement) => {
      let top = 0;
      let node: HTMLElement | null = el;
      while (node && node !== ancestor) {
        top += node.offsetTop;
        const parent = node.offsetParent as HTMLElement | null;
        if (parent && !ancestor.contains(parent) && parent !== ancestor) {
          return el.getBoundingClientRect().top - ancestor.getBoundingClientRect().top;
        }
        node = parent;
      }
      return top;
    };

    let maxH = 0;
    cards.forEach((card) => {
      maxH = Math.max(maxH, card.offsetHeight);
    });
    if (maxH > 0) {
      body.style.setProperty("--pay-today-panel-match-h", `${maxH}px`);
    }

    const cardTops = Array.from(cards, (card) => layoutTopWithin(card, body));
    const cardTop = Math.max(...cardTops);
    const cardBottom = Math.max(...Array.from(cards, (card, i) => cardTops[i] + card.offsetHeight));
    body.style.setProperty("--pay-today-panel-offset-top", `${Math.round(cardTop)}px`);

    const dock = body.querySelector<HTMLElement>(".site-pricing-pay-today-rail .site-pricing-pay-today-dock");
    const dockH = dock?.offsetHeight ?? 0;
    if (dockH > 0) {
      const extraPx =
        parseFloat(getComputedStyle(section).getPropertyValue("--pay-today-panel-extra-per-side")) *
        (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
      const overhang = (dockH - (cardBottom - cardTop)) / 2;
      body.style.setProperty("--pay-today-panel-nudge", `${Math.round((extraPx || 0) - overhang)}px`);
    }

    const dockGapRem =
      parseFloat(getComputedStyle(section).getPropertyValue("--site-pricing-dock-rail-gap")) || 0.75;
    const rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const DOCK_RAIL_GAP_PX = Math.round(dockGapRem * rootPx);
    let panelW = 0;

    if (window.matchMedia("(min-width: 1280px)").matches) {
      const scrollerGap = parseFloat(getComputedStyle(scroller).columnGap) || 0;
      const bodyW = body.clientWidth;
      panelW = (bodyW - DOCK_RAIL_GAP_PX - (planCount - 1) * scrollerGap) / (planCount + 1);
    } else {
      const refCard = cards[0];
      if (refCard) panelW = refCard.offsetWidth;
    }

    const nextW = Math.round(panelW);
    if (nextW > 0) {
      section.style.setProperty("--pay-today-panel-w", `${nextW}px`);
    }
  }, [activeScrollerEl]);

  useLayoutEffect(() => {
    if (!activeScrollerEl) return;
    syncPayTodayLayout();
    if (!payTodayDockOpen) return;
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(syncPayTodayLayout);
    });
    // Audience switches animate the new cards in; re-measure once they have settled.
    const settle = window.setTimeout(syncPayTodayLayout, 450);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
    };
  }, [activeScrollerEl, shownAudience, payTodayDockOpen, syncPayTodayLayout, plans.length, billing]);

  useEffect(() => {
    const onResize = () => syncPayTodayLayout();

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [syncPayTodayLayout]);

  useEffect(() => {
    if (!activeScrollerEl || typeof ResizeObserver === "undefined") return;
    let frame = 0;
    const observer = new ResizeObserver(() => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        syncPayTodayLayout();
      });
    });
    observer.observe(activeScrollerEl);
    activeScrollerEl
      .querySelectorAll<HTMLElement>(":scope > .site-pricing-card")
      .forEach((card) => observer.observe(card));
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [activeScrollerEl, syncPayTodayLayout, plans.length]);

  useEffect(() => {
    const body = activeScrollerEl?.closest<HTMLElement>(".site-pricing-body");
    if (!body || payTodayDockOpen) return;
    body.style.removeProperty("--pay-today-panel-match-h");
  }, [payTodayDockOpen, activeScrollerEl]);

  const localizedPath = useLocalizedPath();

  const handlePlanSelect = (planId: PlanId, seats?: number) =>
    goToCheckout(localizedPath, planId, seats ? { seats } : undefined);

  const enterprisePlan = plans.find((plan) => plan.id === "teams" || plan.id === "team") ?? plans[0];
  const customPlan = plans.find((plan) => plan.id === "enterprise");

  const pricingCopy = sections.pricing;

  const lines =
    headlineLines ??
    pricingHeadlineMaskLines(
      pricingCopy.title,
      pricingCopy.titleAccent,
      pricingCopy.titleAccentLine2,
    );

  const headerBlock = showHeader ? (
    <div className="mb-14 md:mb-16">
      <Reveal kind="drift">
        <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
          <span className="site-pricing-label-rule h-px w-8" aria-hidden />
          {sections.pricing.label}
        </p>
      </Reveal>
      <MaskLines
        className="heading text-[44px] leading-[0.96] tracking-[-0.045em] text-ink sm:text-[64px] md:text-[84px]"
        lines={lines}
      />
      <Reveal kind="blur" delay={0.12} className="mt-6 max-w-xl">
        <p className="text-[16px] text-ink-muted md:text-[17px]">{sections.pricing.description}</p>
      </Reveal>
    </div>
  ) : null;

  const cardsAndToggles = (() => {
    const toggles = (
      <Reveal kind="drift">
        <PricingPlanToggles
          audience={audience}
          billing={billing}
          onAudienceChange={setAudience}
          onBillingChange={setBilling}
          labels={{
            individual: sections.pricing.audienceIndividual,
            enterprise: sections.pricing.audienceEnterprise,
            monthly: sections.pricing.billingMonthly,
            yearly: sections.pricing.billingYearly,
            yearlyBadge: marketingPlansHaveYearlyDiscount(allPlans) ? sections.pricing.billingYearlyBadge : "",
          }}
        />
      </Reveal>
    );

    const plansPanel = (
      <div ref={plansPanelRef} className="site-pricing-plans-panel site-pricing-plans-panel--scroll w-full min-w-0">
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => setShownAudience(audienceRef.current)}>
          {audience === "enterprise" && enterprisePlan ? (
            <motion.div
              key="enterprise"
              className="w-full min-w-0"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                ref={attachEnterpriseScroller}
                className="site-pricing-plans-scroller site-pricing-plans-scroller--duo w-full min-w-0 gap-3 sm:gap-3 xl:grid xl:grid-cols-2 xl:gap-2"
                {...enterpriseDragScroll}
              >
                <EnterpriseTeamsPricingCard
                  plan={enterprisePlan}
                  billing={billing}
                  copy={{
                    mostPopular: ui.checkout.mostPopular,
                    perMonth: billing === "yearly" ? ui.checkout.perYear : ui.checkout.perMonth,
                    seatsLabel: ui.checkout.seatsLabel,
                    seatsDecrease: ui.checkout.seatsDecrease,
                    seatsIncrease: ui.checkout.seatsIncrease,
                    seatsMinHint: ui.checkout.seatsMinHint,
                    enterpriseSeatBadge: sections.pricing.enterpriseSeatBadge,
                    enterpriseSeatHeadline: sections.pricing.enterpriseSeatHeadline,
                    enterprisePerSeatNote: sections.pricing.enterprisePerSeatNote,
                    enterpriseTotalForSeats: sections.pricing.enterpriseTotalForSeats,
                  }}
                  onSelect={(seats) => handlePlanSelect(enterprisePlan.id as PlanId, seats)}
                />
                <EnterpriseCustomContactCard
                  plan={customPlan}
                  copy={{
                    label: sections.pricing.customPlanLabel,
                    title: sections.pricing.customPlanTitle,
                    description: sections.pricing.customPlanDescription,
                    hero: sections.pricing.customPlanHero,
                    cta: sections.pricing.customPlanEmailCta,
                    contactFormCta: sections.pricing.customPlanContactFormCta,
                    emailHint: sections.pricing.customPlanEmailHint,
                    emailTopics: sections.pricing.customPlanEmailTopics,
                    replyNote: sections.pricing.customPlanReplyNote,
                  }}
                  contactHref={localizedPath("/contact")}
                  emailHref={`mailto:${site.email}`}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="individual"
              className="w-full min-w-0"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                ref={attachIndividualScroller}
                className={`site-pricing-plans-scroller w-full min-w-0 gap-3 sm:gap-3 xl:gap-2 ${gridClass}${payTodayDockOpen ? " site-pricing-plans-scroller--dock-shift" : ""
                  }`}
                {...individualDragScroll}
              >
                {plans.map((plan) => {
                  const featured = plan.highlighted;
                  return (
                    <article
                      key={plan.id}
                      data-glow={featured ? true : undefined}
                      className={`site-pricing-card glow-border flex h-full flex-col rounded-2xl p-6 ${featured ? "site-pricing-card--featured" : ""}`}
                    >
                      <div className="mb-2 flex min-h-[1.125rem] items-center">
                        {featured ? (
                          <p className="label-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                            {ui.checkout.mostPopular}
                          </p>
                        ) : (
                          <span className="label-mono invisible text-[11px] uppercase tracking-[0.1em]" aria-hidden>
                            —
                          </span>
                        )}
                      </div>

                      <header className="site-pricing-card__header">
                        <h3 className="heading text-[20px] text-ink">{plan.name}</h3>
                        <p className="site-pricing-card__description mt-2 text-[14px] leading-snug text-ink-muted">
                          {plan.description}
                        </p>
                      </header>

                      <div className="my-4">
                        {plan.price !== null ? (
                          <div className="flex items-baseline gap-1.5">
                            <span className="heading text-[32px] leading-none tracking-tight text-ink">
                              <AnimatedPrice
                                price={marketingPlanBillingAmount(plan, billing)}
                                currency={plan.currency}
                                locale={locale}
                              />
                            </span>
                            <span className="text-[13px] text-ink-muted">
                              {billing === "yearly" ? ui.checkout.perYear : ui.checkout.perMonth}
                            </span>
                          </div>
                        ) : (
                          <p className="heading text-[28px] leading-none text-ink">{ui.checkout.custom}</p>
                        )}
                      </div>

                      <ul className="mb-5 flex flex-1 flex-col gap-2 border-t border-light-border pt-4">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-[14px] leading-snug text-ink-muted">
                            <Check size={15} className="mt-0.5 shrink-0 text-accent" strokeWidth={2} aria-hidden />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        data-track="plan"
                        data-plan-id={plan.id}
                        data-billing-cycle={billing}
                        onClick={() => handlePlanSelect(plan.id as PlanId)}
                        className={`site-pricing-cta group/price ${featured ? "site-pricing-cta--featured" : ""}`}
                      >
                        <span>{plan.cta}</span>
                        <ArrowIcon className="h-4 w-4 opacity-80" plain />
                      </button>
                    </article>
                  );
                })}
              </div>
              {plans.length > 1 ? (
                <div className="site-pricing-plans-dots">
                  {plans.map((plan, i) => (
                    <button
                      key={plan.id}
                      type="button"
                      aria-label={plan.name}
                      aria-current={i === activePlanIndex}
                      onClick={() => scrollToPlan(i)}
                    />
                  ))}
                </div>
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );

    const pricingBodyClass = [
      "site-pricing-body",
      payTodayDockOpen ? "site-pricing-body--dock-open" : "",
      shownAudience === "enterprise" ? "site-pricing-body--business" : "",
    ]
      .filter(Boolean)
      .join(" ");

    const cardsStage = (
      <>
        <div
          ref={mobilePayTodaySlotRef}
          className={`site-pricing-pay-today-mobile-slot lg:hidden${cardsBleed ? " mb-5" : " mb-6"}`}
        />
        <div
          ref={payTodayScrollSentinelRef}
          className="site-pricing-pay-today-sentinel"
          aria-hidden
        />
        <div
          className={pricingBodyClass}
          data-dock-enter={payTodayDockEnter || undefined}
        >
          <div className="site-pricing-pay-today-rail hidden min-w-0 lg:block">
            <div ref={payTodayRailRef} className="site-pricing-pay-today-rail__mount" />
          </div>
          {plansPanel}
        </div>
        {sectionRef ? (
          <PricingPayTodayDock
            sectionRef={sectionRef}
            plansTriggerRef={plansPanelRef}
            triggerRef={payTodayScrollSentinelRef}
            railRef={payTodayRailRef}
            mobileSlotRef={mobilePayTodaySlotRef}
            enabled
            relaxedDockOpen={beneathHero}
            onLayoutOpenChange={onPayTodayLayoutChange}
          />
        ) : null}
      </>
    );

    return {
      togglesOnly: toggles,
      cardsStage,
      inline: (
        <>
          {toggles}
          {cardsStage}
        </>
      ),
    };
  })();

  const afterCards = (
    <ComparePlansTable onSelect={handlePlanSelect} embedded audience="individual" billing={billing} />
  );

  const rootClass = `${id ? "scroll-mt-[var(--site-nav-clearance)] " : ""}${className}`.trim();

  if (cardsBleed) {
    return (
      <div {...(id ? { id } : {})} className={rootClass}>
        {headerBlock ? <div className="container-site relative z-10">{headerBlock}</div> : null}
        <div className="container-site relative z-10 mb-8 md:mb-10">{cardsAndToggles.togglesOnly}</div>
        {shownAudience === "enterprise" ? (
          <div className="container-site site-pricing-plans-stage--contained relative z-10">
            {cardsAndToggles.cardsStage}
          </div>
        ) : (
          <div className="site-pricing-cards-stage relative z-10">{cardsAndToggles.cardsStage}</div>
        )}
        <div className="site-pricing-compare-band container-site relative mt-8 md:mt-10">{afterCards}</div>
      </div>
    );
  }

  return (
    <div {...(id ? { id } : {})} className={rootClass}>
      {headerBlock}
      {cardsAndToggles.inline}
      {afterCards}
    </div>
  );
}