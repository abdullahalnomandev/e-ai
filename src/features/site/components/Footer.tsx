"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PillButton } from "@/features/site/components/ui/Button";
import { BRAND_NAME } from "@/features/site/lib/brand";
import { useSiteRoutes } from "@/features/site/hooks/useSiteCopy";
import { EuryLogo } from "@/shared/components/EuryLogo";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import { getPublicSiteContact } from "@/shared/lib/public-site-contact";
import { openConsentSettings } from "@/shared/components/tracking/CookieBanner";
import { siteSocialLinks } from "@/shared/lib/site-social-icons";
import {
  hasProviderDetailPage,
  providerDetailPageSlug,
  providerSlug,
} from "@/features/site/lib/providerSlugs";
import {
  scrollSiteToSection,
  scrollSiteToTop,
  splitSiteHashHref,
} from "@/features/site/lib/sectionSpy";

const footerSectionTitleClass =
  "mb-4 text-[13px] font-semibold tracking-tight text-dark-muted";
const footerItemLinkClass =
  "text-[14px] text-dark-text transition-colors hover:text-dark-muted";

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className={footerSectionTitleClass}>{title}</h4>
      {children}
    </div>
  );
}

function isExternalFooterHref(href: string) {
  return href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
}

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

function FooterNavLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const hashParts = splitSiteHashHref(href);
  const samePath =
    href !== "#" &&
    !isExternalFooterHref(href) &&
    !hashParts &&
    normalizePath(pathname) === normalizePath(href);

  const onNavigate = (e: React.MouseEvent) => {
    if (hashParts) {
      const targetPath = normalizePath(hashParts.path || pathname);
      if (normalizePath(pathname) === targetPath) {
        e.preventDefault();
        scrollSiteToSection(hashParts.sectionId);
        window.history.pushState(null, "", `${pathname}#${hashParts.sectionId}`);
        return;
      }
    }
    if (samePath) {
      e.preventDefault();
      scrollSiteToTop();
    }
  };

  if (href === "#" || isExternalFooterHref(href)) {
    return (
      <a
        href={href}
        className={className}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        target={href.startsWith("http") ? "_blank" : undefined}
      >
        {children}
      </a>
    );
  }
  const hasHash = href.includes("#");

  return (
    <Link href={href} className={className} scroll={!hasHash} onClick={onNavigate}>
      {children}
    </Link>
  );
}

function FooterLinkList({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {links.map((link) => (
        <li key={`${link.label}-${link.href}`}>
          <FooterNavLink
            href={link.href}
            className={footerItemLinkClass}
          >
            {link.label}
          </FooterNavLink>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  const { site, ui, models, stats, comparison, hero } = useContent();
  const { footer } = ui;
  const routes = useSiteRoutes();
  const localizedPath = useLocalizedPath();
  const contact = getPublicSiteContact();
  const socialLinks = siteSocialLinks(contact.social);
  const year = new Date().getFullYear();
  const home = routes.home;
  const registerPath = localizedPath("/register");

  const featuredModels = useMemo(
    () => models.filter((model) => model.provider !== "Future models" && model.provider !== "ভবিষ্যৎ মডেল"),
    [models],
  );

  const privacyPath = localizedPath("/privacy");
  const termsPath = localizedPath("/terms");
  const cookiesPath = localizedPath("/cookies");
  const refundPath = localizedPath("/refund");
  const acceptableUsePath = localizedPath("/acceptable-use");
  const contactPagePath = localizedPath("/contact");
  const helpCenterPath = localizedPath("/help");
  const docsPath = localizedPath("/docs");
  const aboutPath = routes.about;
  const providersPath = localizedPath("/providers");

  /** Placeholder `#` until dedicated pages ship. */
  const placeholder = "#";

  const extensionPath = localizedPath("/extension");
  const desktopDownloadHref = `${routes.euryCode}#download`;

  const companyLinks = [
    { label: footer.aboutUs, href: aboutPath },
    { label: footer.euryCode, href: routes.euryCode },
    { label: footer.euryExtension, href: extensionPath },
    { label: footer.downloadEuryDesktop, href: desktopDownloadHref },
    { label: footer.viewPricing, href: routes.viewPricing },
    { label: footer.compare, href: routes.compare },
    { label: footer.blog, href: routes.blog },
  ];

  const contactLinks = [
    { label: footer.contactUs, href: contactPagePath },
    { label: footer.helpCenter, href: helpCenterPath },
    { label: footer.documentation, href: docsPath },
    { label: footer.support, href: contactPagePath },
  ];

  const providerLinks = useMemo(() => {
    const seen = new Set<string>();
    const links: { label: string; href: string }[] = [];
    for (const model of featuredModels) {
      if (seen.has(model.provider)) continue;
      seen.add(model.provider);
      const detailSlug = hasProviderDetailPage(model.provider)
        ? providerDetailPageSlug(model.provider)
        : null;
      links.push({
        label: model.provider,
        href: detailSlug ? `${providersPath}/${detailSlug}` : `${providersPath}#${providerSlug(model.provider)}`,
      });
    }
    links.push({ label: footer.allModels, href: providersPath });
    return links;
  }, [featuredModels, footer.allModels, providersPath]);

  const legalLinks = [
    { label: footer.privacy, href: privacyPath },
    { label: footer.terms, href: termsPath },
    { label: footer.cookies, href: cookiesPath },
    { label: footer.refund, href: refundPath },
    { label: footer.billing, href: routes.viewPricing },
    { label: footer.acceptableUse, href: acceptableUsePath },
  ];

  return (
    <footer id="footer" data-nav-theme="dark" className="site-footer relative overflow-hidden border-t border-dark-border bg-dark text-dark-text">
      <div className="site-footer__glow pointer-events-none absolute inset-0 z-0" aria-hidden />
      <p className="site-footer__wordmark" aria-hidden>{site.name}</p>
      <div className="container-site relative z-10 py-14 md:py-16">
        <div className="site-footer__cta flex flex-col gap-6 border-b border-dark-border pb-10 md:pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-lg">
            <p className="label-mono mb-3 text-[11px] uppercase tracking-[0.12em] text-dark-muted">{hero.badge}</p>
            <p className="heading text-[26px] leading-[1.1] tracking-[-0.03em] text-dark-text sm:text-[32px]">
              {site.tagline}
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-dark-muted">{footer.taglineSuffix}</p>
            <p className="mt-3 max-w-md text-[14px] leading-relaxed text-dark-muted/90">{hero.subtext}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PillButton href={registerPath} label={hero.primaryCta} tone="glass" size="lg" track={{ location: "footer", type: "signup" }} />
            <PillButton href={routes.viewPricing} label={hero.secondaryCta} tone="outline-dark" size="lg" track={{ location: "footer", type: "pricing" }} />
          </div>
        </div>

        <div className="mt-10 grid gap-10 md:mt-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href={home} className="inline-flex items-center gap-2.5" aria-label={`${BRAND_NAME} home`}>
              <EuryLogo size={36} className="h-9 w-9" />
              <span className="text-[28px] font-semibold tracking-tight lg:text-[36px]">{site.name}</span>

            </Link>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-dark-muted">{footer.taglineSuffix}</p>
            <p className="mt-2 text-[12px] leading-relaxed text-dark-muted/80">{comparison.subtitle}</p>
            <ul className="mt-6 grid grid-cols-3 gap-2">
              {stats.map((stat) => (
                <li
                  key={stat.label}
                  className="site-footer__stat rounded-lg border border-dark-border bg-dark-surface/60 px-2.5 py-3 text-center sm:text-left"
                >
                  <p className="text-[17px] font-semibold leading-none text-dark-text">{stat.value}</p>
                  <p className="mt-1 text-[10px] leading-snug text-dark-muted">{stat.label}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <FooterColumn title={footer.company}>
              <FooterLinkList links={companyLinks} />
            </FooterColumn>

            <FooterColumn title={footer.contact}>
              <FooterLinkList links={contactLinks} />
            </FooterColumn>

            <FooterColumn title={footer.providers}>
              <FooterLinkList links={providerLinks} />
            </FooterColumn>

            <FooterColumn title={footer.legal}>
              <FooterLinkList links={legalLinks} />
              <button type="button" onClick={openConsentSettings} className={`${footerItemLinkClass} mt-2 text-left`}>
                {footer.cookieSettings}
              </button>
            </FooterColumn>
          </div>
        </div>

        <div className="site-footer__bar relative z-10 mt-10 flex flex-col gap-4 border-t border-dark-border pt-8 text-[13px] text-dark-muted sm:flex-row sm:items-center sm:justify-between md:mt-12">
          <p>© {year} {site.name}. {footer.rights}</p>
          <div className="flex flex-wrap items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="site-footer__social inline-flex h-9 w-9 items-center justify-center rounded-full border border-dark-border text-dark-muted"
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                target={social.href.startsWith("http") ? "_blank" : undefined}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
