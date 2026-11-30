"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFaqSplit } from "@/features/site/components/SiteFaqSplit";
import { Footer } from "@/features/site/components/Footer";
import { Reveal } from "@/features/site/components/ui/Reveal";
import { useSiteRoutes } from "@/features/site/hooks/useSiteCopy";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import { getPublicDocsUrl } from "@/shared/lib/site-url";

function resolveHelpHref(
  href: string,
  localizedPath: (path: string) => string,
  siteHome: string,
): { url: string; external: boolean } {
  if (href === "__docs__") {
    const url = getPublicDocsUrl();
    return { url, external: url.startsWith("http") };
  }
  if (href.startsWith("http://") || href.startsWith("https://")) {
    return { url: href, external: true };
  }
  const hashIndex = href.indexOf("#");
  const pathPart = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex + 1) : "";
  const base =
    pathPart === "/" || pathPart === "" ? siteHome : localizedPath(pathPart.length > 0 ? pathPart : "/");
  const url = hash ? `${base}#${hash}` : base;
  return { url, external: false };
}

export function HelpCenterPage() {
  const { legalPages, faqs, sections } = useContent();
  const page = legalPages.help;
  const routes = useSiteRoutes();
  const localizedPath = useLocalizedPath();
  const contactPath = localizedPath("/contact");

  return (
    <main data-legal-page className="bg-paper">
      <section data-nav-theme="light" className="relative scroll-mt-24 bg-paper pb-12 pt-24 md:pb-16 md:pt-32">
        <div className="container-site">
          <Reveal kind="drift">
            <p className="label-mono mb-4 flex items-center gap-3 text-ink-muted">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {page.label}
            </p>
            <h1 className="heading max-w-2xl text-[40px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[48px] md:text-[56px]">
              {page.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-muted md:text-[17px]">{page.intro}</p>
          </Reveal>

          <Reveal kind="drift">
            <h2 className="heading mt-12 text-[20px] tracking-[-0.03em] text-ink md:mt-14 md:text-[22px]">
              {page.quickLinksTitle}
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {page.quickLinks.map((item) => {
                const { url, external } = resolveHelpHref(item.href, localizedPath, routes.home);
                const linkClass =
                  "group flex h-full flex-col rounded-2xl border border-light-border bg-paper-2 p-5 transition-colors hover:border-accent/35 md:p-6";
                const inner = (
                  <>
                    <span className="flex items-start justify-between gap-3">
                      <span className="text-[15px] font-medium text-ink">{item.title}</span>
                      <ArrowUpRight
                        size={16}
                        className="mt-0.5 shrink-0 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden
                      />
                    </span>
                    <span className="mt-2 text-[13px] leading-relaxed text-ink-muted">{item.description}</span>
                  </>
                );
                return (
                  <li key={item.href + item.title}>
                    {external ? (
                      <a
                        href={url}
                        className={linkClass}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {inner}
                      </a>
                    ) : (
                      <Link href={url} className={linkClass} scroll={!url.includes("#")}>
                        {inner}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <div className="mt-16 md:mt-20">
            <Reveal kind="drift">
              <SiteFaqSplit
                label={sections.faq.label}
                title={page.faqTitle}
                description={page.faqDescription}
                contactPrefix={page.contactPrefix}
                contactLink={page.contactLink}
                contactHref={contactPath}
                items={faqs}
                idPrefix="help-faq"
              />
            </Reveal>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
