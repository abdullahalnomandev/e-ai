"use client";

import Link from "next/link";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import { VscodeExtensionMarketingPreview } from "@/features/site/components/vscode/VscodeExtensionHeroPreview";
import { PillButton } from "@/features/site/components/ui/Button";
import { SiteProductBand } from "@/features/site/components/SiteProductBand";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { getVscodeMarketplaceUrl } from "@/shared/lib/vscode-marketplace-url";

/** BD lunox home only — rendered from `MarketingHome`. */
export function VscodeExtensionSection() {
  const { vscodeExtension } = useContent();
  const { section } = vscodeExtension;
  const localizedPath = useLocalizedPath();
  const { routes } = useSiteCopy();
  const marketplaceUrl = getVscodeMarketplaceUrl();

  return (
    <SiteProductBand
      id="vscode-extension"
      sectionClassName="site-vscode-extension-section"
      label={section.label}
      title={section.title}
      titleAccent={section.titleAccent}
      description={section.description}
      bullets={section.bullets}
      tagline={"tagline" in section ? section.tagline : undefined}
      actions={
        <>
          <PillButton
            href={localizedPath("/extension")}
            label={section.learnCta}
            tone="solid"
            size="md"
            magnetic={false}
          />
          <PillButton href={marketplaceUrl} label={section.installCta} tone="outline" size="md" external />
        </>
      }
      footnote={
        <>
          {section.desktopNote}{" "}
          <Link
            href={`${routes.home}#eury-desktop`}
            className="font-medium text-accent underline-offset-4 hover:underline"
          >
            {section.desktopLink}
          </Link>
        </>
      }
      visual={<VscodeExtensionMarketingPreview clip={false} />}
    />
  );
}