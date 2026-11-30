"use client";

import { PillButton } from "@/features/site/components/ui/Button";
import { SiteDarkCtaSection } from "@/features/site/components/SiteDarkCtaSection";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { useLocalizedPath } from "@/shared/components/LocaleProvider";
import { getPublicSiteContact } from "@/shared/lib/public-site-contact";

export function CtaBand() {
  const { hero, sections, product } = useSiteCopy();
  const localizedPath = useLocalizedPath();
  const contact = getPublicSiteContact();

  return (
    <SiteDarkCtaSection
      id="contact"
      kicker={sections.contact.label}
      headlineLines={[
        product.headlines.contact.primary,
        <span key="w" className="text-dark-muted">{product.headlines.contact.accent}</span>,
      ]}
      description={sections.contact.description}
      footer={
        <a
          href={`mailto:${contact.email}`}
          className="link-draw font-mono text-[14px] text-dark-muted transition-colors hover:text-dark-text"
        >
          {contact.email}
        </a>
      }
    >
      <PillButton href={localizedPath("/register")} label={hero.primaryCta} tone="glass" size="lg" track={{ location: "contact", type: "signup" }} />
    </SiteDarkCtaSection>
  );
}
