"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Footer } from "@/features/site/components/Footer";
import { Reveal } from "@/features/site/components/ui/Reveal";
import {
  bindSiteScrollSpy,
  detectLegalActiveSection,
} from "@/features/site/lib/sectionSpy";
import type { Messages } from "@/locales/types";
import { useContent } from "@/shared/components/LocaleProvider";

/** Policy pages rendered with the long-form legal layout (not contact / help / about / providers). */
export type LegalDocumentPageId = "privacy" | "terms" | "cookies" | "refund" | "acceptableUse";

type LegalSection = Messages["legalPages"][LegalDocumentPageId]["sections"][number];

/** Titles in copy include "1. …" for ordering; we show labels without numbers in the UI. */
function stripSectionNumber(title: string) {
  return title.replace(/^\d+\.\s*/, "");
}

function SectionNav({
  documentTitle,
  sections,
  activeId,
  onSectionClick,
  className,
}: {
  documentTitle: string;
  sections: LegalSection[];
  activeId: string;
  onSectionClick: (id: string) => void;
  className?: string;
}) {
  return (
    <nav className={className} aria-label={`${documentTitle} sections`}>
      <ul className="flex flex-col gap-2">
        {sections.map((section) => {
          const label = stripSectionNumber(section.title);
          const isActive = activeId === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => onSectionClick(section.id)}
                className="group block rounded-lg py-1.5 text-[14px] transition-colors hover:text-ink"
              >
                <span
                  className={
                    isActive ? "font-medium text-ink" : "text-ink-muted group-hover:text-ink"
                  }
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function useLegalSectionSpy(sectionIds: readonly string[]) {
  const idsKey = sectionIds.join("\0");
  const stableIds = useMemo(() => sectionIds, [idsKey]);

  const [activeId, setActiveId] = useState(() => stableIds[0] ?? "");

  const refreshActive = useCallback(() => {
    setActiveId(detectLegalActiveSection(stableIds));
  }, [stableIds]);

  const onSectionClick = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && stableIds.includes(hash)) setActiveId(hash);
    refreshActive();
    return bindSiteScrollSpy(refreshActive);
  }, [refreshActive, stableIds]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && stableIds.includes(hash)) setActiveId(hash);
      else refreshActive();
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [refreshActive, stableIds]);

  return { activeId, onSectionClick };
}

export function LegalDocumentPage({ pageId }: { pageId: LegalDocumentPageId }) {
  const { legalPages, site } = useContent();
  const doc = legalPages[pageId];
  const sectionIds = useMemo(() => doc.sections.map((s) => s.id), [doc.sections]);
  const { activeId, onSectionClick } = useLegalSectionSpy(sectionIds);

  return (
    <main data-legal-page className="bg-paper">
      <section data-nav-theme="light" className="relative scroll-mt-24 bg-paper pb-12 pt-24 md:pb-16 md:pt-32">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
            <div className="lg:col-span-8 xl:col-span-8">
              <Reveal kind="drift">
                <p className="label-mono mb-4 flex items-center gap-3 text-ink-muted">
                  <span className="h-px w-8 bg-accent" aria-hidden />
                  {doc.label}
                </p>
                <h1 className="heading max-w-2xl text-[40px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[48px] md:text-[56px]">
                  {doc.title}
                </h1>
                {doc.effectiveDate ? (
                  <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-muted">
                    {doc.effectiveDate}
                  </p>
                ) : null}
                <p className={`max-w-2xl text-[15px] leading-relaxed text-ink-muted md:text-[16px] ${doc.effectiveDate ? "mt-6" : "mt-4"}`}>
                  {doc.intro}
                </p>
              </Reveal>

              <SectionNav
                documentTitle={doc.title}
                sections={doc.sections}
                activeId={activeId}
                onSectionClick={onSectionClick}
                className="mt-10 border-t border-light-border pt-8 lg:hidden"
              />

              <div className="mt-12 max-w-3xl lg:mt-14">
                {doc.sections.map((section, index) => (
                  <article
                    key={section.id}
                    id={section.id}
                    className={`scroll-mt-32 md:scroll-mt-36 ${index > 0 ? "mt-10 border-t border-light-border pt-10" : ""}`}
                  >
                    <h2 className="heading text-[22px] tracking-[-0.03em] text-ink md:text-[26px]">
                      {stripSectionNumber(section.title)}
                    </h2>
                    <div className="mt-4 space-y-4 text-[15px] leading-[1.75] text-ink-muted md:text-[16px]">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    {"bullets" in section && section.bullets && section.bullets.length > 0 ? (
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink-muted md:text-[16px]">
                        {section.bullets.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                    {"trailingParagraphs" in section &&
                    section.trailingParagraphs &&
                    section.trailingParagraphs.length > 0 ? (
                      <div className="mt-4 space-y-4 text-[15px] leading-[1.75] text-ink-muted md:text-[16px]">
                        {section.trailingParagraphs.map((paragraph: string) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    ) : null}
                    {"links" in section && section.links && section.links.length > 0 ? (
                      <ul className="mt-4 space-y-2 text-[15px] md:text-[16px]">
                        {section.links.map((link) => (
                          <li key={link.href}>
                            <span className="font-medium text-ink">{link.label}: </span>
                            <a
                              href={link.href}
                              className="text-ink-muted underline decoration-light-border underline-offset-4 transition-colors hover:text-ink"
                              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                              target={link.href.startsWith("http") ? "_blank" : undefined}
                            >
                              {link.text}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                ))}
              </div>

              <p className="mt-12 text-[13px] text-ink-muted">
                © {new Date().getFullYear()} {site.name}
              </p>
            </div>

            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-32 flex w-full justify-end xl:top-36">
                <SectionNav
                  documentTitle={doc.title}
                  sections={doc.sections}
                  activeId={activeId}
                  onSectionClick={onSectionClick}
                  className="w-full max-w-[15.5rem] lg:w-[17rem]"
                />
              </div>
            </aside>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
