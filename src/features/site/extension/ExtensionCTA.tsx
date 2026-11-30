"use client";

import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import { SiteDarkCtaSection } from "@/features/site/components/SiteDarkCtaSection";
import { PillButton } from "@/features/site/components/ui/Button";
import { getVscodeMarketplaceUrl } from "@/shared/lib/vscode-marketplace-url";

export function ExtensionCTA() {
  const { vscodeExtensionPage } = useContent();
  const { cta, desktopCta, hero } = vscodeExtensionPage;
  const localizedPath = useLocalizedPath();
  const marketplaceUrl = getVscodeMarketplaceUrl();

  const titleParts = cta.title.trim().split(/\s+/);
  const splitAt = Math.max(2, Math.ceil(titleParts.length / 2));
  const line1 = titleParts.slice(0, splitAt).join(" ");
  const line2 = titleParts.slice(splitAt).join(" ");

  return (
    <SiteDarkCtaSection
      id="cta"
      kicker="Extension"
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
        <PillButton href={marketplaceUrl} label={hero.primaryCta} tone="glass" size="lg" external />
        <PillButton href={localizedPath("/eury-code")} label={desktopCta} tone="outline-dark" size="lg" />
      </div>
    </SiteDarkCtaSection>
  );
}
