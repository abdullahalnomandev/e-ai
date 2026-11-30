"use client";

import { useRef } from "react";
import { SitePricingPlans } from "@/features/site/components/SitePricingPlans";

type PricingSectionProps = {
  id?: string;
  showHeader?: boolean;
  /** Drop sticky nav offset when plans sit below a page hero (e.g. `/pricing`). */
  beneathHero?: boolean;
  sectionClassName?: string;
};

export function PricingSection({
  id = "pricing",
  showHeader = true,
  beneathHero = false,
  sectionClassName = "",
}: PricingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const plansPanelRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={sectionRef}
      id={id}
      data-nav-theme="light"
      data-scroll-align="flush"
      className={`site-pricing-section site-pricing-section--mono relative overflow-x-clip bg-paper-2 pb-24 md:pb-36 ${
        beneathHero ? "pt-8 md:pt-10" : "pt-[var(--site-nav-clearance)]"
      } ${sectionClassName}`.trim()}
    >
      <SitePricingPlans
        sectionRef={sectionRef}
        plansPanelRef={plansPanelRef}
        cardsBleed
        showHeader={showHeader}
        beneathHero={beneathHero}
      />
    </section>
  );
}
