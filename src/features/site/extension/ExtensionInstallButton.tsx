"use client";

import { ArrowRight } from "lucide-react";
import Button, { primaryCtaClassName } from "@/components/button";
import { useContent } from "@/shared/components/LocaleProvider";
import { getVscodeMarketplaceUrl } from "@/shared/lib/vscode-marketplace-url";

/** Primary hero CTA — matches Eury Code download button weight. */
export function ExtensionInstallButton({ className = primaryCtaClassName() }: { className?: string }) {
  const { vscodeExtensionPage } = useContent();
  const marketplaceUrl = getVscodeMarketplaceUrl();

  return (
    <Button href={marketplaceUrl} variant="primary" external className={className}>
      {vscodeExtensionPage.hero.primaryCta}
      <ArrowRight size={16} aria-hidden />
    </Button>
  );
}
