"use client";

import { useState } from "react";
import { SiteSplitAccordion } from "@/features/site/components/SiteSplitAccordion";
import { PillButton } from "@/features/site/components/ui/Button";

export type SiteFaqItem = { question: string; answer: string };

type SiteFaqSplitProps = {
  label: string;
  title: string;
  description: string;
  contactPrefix: string;
  contactLink: string;
  contactHref: string;
  items: SiteFaqItem[];
  idPrefix?: string;
};

export function SiteFaqSplit({
  label,
  title,
  description,
  contactPrefix,
  contactLink,
  contactHref,
  items,
  idPrefix = "faq",
}: SiteFaqSplitProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <SiteSplitAccordion
      label={label}
      lines={[title]}
      description={description}
      footerClassName="mt-4 md:mt-5"
      footer={
        <div className="site-faq-contact-cta inline-flex w-fit max-w-full flex-wrap items-center gap-1 border-y border-light-border py-2.5 md:py-3">
          <p className="min-w-0 text-[13px] leading-tight text-ink-muted md:text-[14px]">{contactPrefix}</p>
          <PillButton
            href={contactHref}
            label={contactLink}
            tone="outline"
            size="sm"
            className="shrink-0"
            magnetic={false}
            track={{ location: "faq", type: "contact" }}
          />
        </div>
      }
      idPrefix={idPrefix}
      open={open}
      onOpen={setOpen}
      scrollSpy
      items={items.map((faq) => ({
        key: faq.question,
        title: faq.question,
        content: (
          <p className="text-[15px] leading-[1.75] text-ink-muted md:text-[16px]">{faq.answer}</p>
        ),
      }))}
    />
  );
}
