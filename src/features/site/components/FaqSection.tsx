"use client";

import { LiquidEdge } from "@/features/site/components/ui/LiquidEdge";
import { SiteFaqSplit } from "@/features/site/components/SiteFaqSplit";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";

export function FaqSection() {
  const { faqs, sections, product, routes } = useSiteCopy();

  return (
    <section id="faq" data-nav-theme="light" className="relative scroll-mt-20 bg-paper pb-24 pt-20 md:pb-36 md:pt-28">
      <LiquidEdge color="var(--paper)" seed={4.4} />
      <div className="container-site">
        <SiteFaqSplit
          label={sections.faq.label}
          title={sections.faq.title}
          description={sections.faq.description}
          contactPrefix={product.faqContact.prefix}
          contactLink={product.faqContact.link}
          contactHref={routes.contact}
          items={faqs}
        />
      </div>
    </section>
  );
}
