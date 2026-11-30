"use client";

import type { AppSurfaceSlug } from "@/features/site/apps/app-surface-slug";
import { appSurfacePageKey } from "@/features/site/apps/app-surface-slug";
import { SiteFaqSplit } from "@/features/site/components/SiteFaqSplit";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";

export function AppSurfaceFAQ({ slug }: { slug: AppSurfaceSlug }) {
  const m = useContent();
  const { faq } = m[appSurfacePageKey(slug)];
  const localizedPath = useLocalizedPath();
  const contactHref = localizedPath("/contact");

  return (
    <section
      id="faq"
      data-nav-theme="light"
      className="relative scroll-mt-20 overflow-hidden bg-paper-2 pb-24 pt-20 md:pb-36 md:pt-28"
    >
      <div className="container-site">
        <SiteFaqSplit
          idPrefix={`${slug}-faq`}
          label={faq.label}
          title={faq.title}
          description={faq.description}
          contactPrefix={faq.contact}
          contactLink={faq.contactLink}
          contactHref={contactHref}
          items={faq.items}
        />
      </div>
    </section>
  );
}