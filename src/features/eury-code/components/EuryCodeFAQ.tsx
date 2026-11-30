"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useContent } from "@/shared/components/LocaleProvider";
import { FadeIn } from "@/shared/components/ui/FadeIn";
import { FloatingOrbs } from "@/shared/components/ui/FloatingOrbs";
import { SectionReveal } from "@/shared/components/ui/SectionReveal";
import { SiteFaqSplit } from "@/features/site/components/SiteFaqSplit";
import { PillButton } from "@/features/site/components/ui/Button";

export function EuryCodeFAQ({ siteHeaders = false }: { siteHeaders?: boolean }) {
  const { euryCode } = useContent();
  const { faq } = euryCode;
  const [open, setOpen] = useState<number | null>(0);

  if (siteHeaders) {
    return (
      <section
        id="faq"
        data-nav-theme="light"
        className="relative scroll-mt-20 overflow-hidden bg-paper pb-24 pt-20 md:pb-36 md:pt-28"
      >
        <div className="container-site">
          <SiteFaqSplit
            idPrefix="eury-faq"
            label={faq.label}
            title={faq.title}
            description={faq.description}
            contactPrefix={faq.contact}
            contactLink={faq.contactLink}
            contactHref="#download"
            items={faq.items}
          />
        </div>
      </section>
    );
  }

  return (
    <section id="faq" className="relative overflow-hidden py-10 md:py-24">
      <FloatingOrbs />
      <div className="relative mx-auto max-w-3xl px-6">
        <SectionReveal className="text-center">
          <p className="label-accent label-accent-shimmer mb-4">{faq.label}</p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">{faq.title}</h2>
        </SectionReveal>

        <FadeIn delay={0.15} className="mt-12">
          <div className="flex flex-col gap-3">
            {faq.items.map((item, i) => (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${open === i ? "border-accent/40 bg-surface/60" : "border-theme"
                  }`}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                >
                  <span className="font-medium">{item.question}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-muted transition-transform duration-300 ${open === i ? "rotate-180" : ""
                      }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-muted">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <p className="text-sm text-muted">{faq.contact}</p>
            <PillButton href="#download" label={faq.contactLink} tone="outline" size="sm" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
