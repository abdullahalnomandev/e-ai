"use client";

import type { ReactNode } from "react";
import { SiteAccordionList, type SiteAccordionItem } from "@/features/site/components/SiteAccordionList";
import { SiteSplitIntro } from "@/features/site/components/SiteSplitIntro";

type SiteSplitAccordionProps = {
  label: string;
  lines: ReactNode[];
  description?: string;
  footer?: ReactNode;
  footerClassName?: string;
  items: SiteAccordionItem[];
  idPrefix: string;
  open: number | null;
  onOpen: (index: number | null) => void;
  scrollSpy?: boolean;
};

export function SiteSplitAccordion({
  label,
  lines,
  description,
  footer,
  footerClassName,
  items,
  idPrefix,
  open,
  onOpen,
  scrollSpy,
}: SiteSplitAccordionProps) {
  return (
    <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
      <SiteSplitIntro
        label={label}
        lines={lines}
        description={description}
        footer={footer}
        footerClassName={footerClassName}
      />
      <div className="lg:col-span-7">
        <SiteAccordionList
          items={items}
          idPrefix={idPrefix}
          open={open}
          onOpen={onOpen}
          scrollSpy={scrollSpy}
        />
      </div>
    </div>
  );
}
