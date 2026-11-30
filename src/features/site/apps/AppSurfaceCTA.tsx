"use client";

import type { AppSurfaceSlug } from "@/features/site/apps/app-surface-slug";
import { appSurfacePageKey } from "@/features/site/apps/app-surface-slug";
import { appSurfaceMacWindow } from "@/features/site/apps/app-surface-mac-window";
import { SiteDarkCtaSection } from "@/features/site/components/SiteDarkCtaSection";
import { PillButton } from "@/features/site/components/ui/Button";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";

export function AppSurfaceCTA({ slug }: { slug: AppSurfaceSlug }) {
  const m = useContent();
  const page = m[appSurfacePageKey(slug)];
  const { cta, hero, companionCta, companionHref } = page;
  const localizedPath = useLocalizedPath();

  const titleParts = cta.title.trim().split(/\s+/);
  const splitAt = Math.max(2, Math.ceil(titleParts.length / 2));
  const line1 = titleParts.slice(0, splitAt).join(" ");
  const line2 = titleParts.slice(splitAt).join(" ");

  return (
    <SiteDarkCtaSection
      id="cta"
      kicker={appSurfaceMacWindow(slug).title}
      headlineLines={[
        line1,
        line2 ? (
          <span key="accent" className="text-dark-muted">
            {line2}
          </span>
        ) : null,
      ].filter(Boolean)}
      description={cta.subtitle}
      showLiquidEdge
      footer={<p className="font-mono text-[13px] text-dark-muted">{cta.note}</p>}
    >
      <div className="flex flex-wrap items-center justify-center gap-3">
        <PillButton href={localizedPath("/login")} label={hero.primaryCta} tone="glass" size="lg" />
        <PillButton
          href={localizedPath(companionHref)}
          label={companionCta}
          tone="outline-dark"
          size="lg"
        />
      </div>
    </SiteDarkCtaSection>
  );
}