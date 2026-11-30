"use client";

import Link from "next/link";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import { EuryCodeHeroIDEStage } from "@/features/site/components/EuryCodeHeroIDEStage";
import { PillButton } from "@/features/site/components/ui/Button";
import { SiteProductBand } from "@/features/site/components/SiteProductBand";

/** Marketing home — scroll-reveal band linking to the Eury Code / Desktop page. */
export function EuryDesktopSection() {
  const { euryCode } = useContent();
  const { homeSection: section } = euryCode;
  const localizedPath = useLocalizedPath();
  const desktopHref = localizedPath("/eury-code");
  const downloadHref = `${desktopHref}#download`;
  const extensionHref = localizedPath("/extension");

  return (
    <SiteProductBand
      id="eury-desktop"
      sectionClassName="site-eury-desktop-section"
      label={section.label}
      title={section.title}
      titleAccent={section.titleAccent}
      description={section.description}
      bullets={section.bullets}
      actions={
        <>
          <PillButton href={desktopHref} label={section.exploreCta} tone="solid" size="md" />
          <PillButton href={downloadHref} label={section.downloadCta} tone="outline" size="md" magnetic={false} />
        </>
      }
      footnote={
        <>
          {section.extensionNote}{" "}
          <Link href={extensionHref} className="font-medium text-accent underline-offset-4 hover:underline">
            {section.extensionLink}
          </Link>
        </>
      }
      visual={<EuryCodeHeroIDEStage layout="band" />}
    />
  );
}