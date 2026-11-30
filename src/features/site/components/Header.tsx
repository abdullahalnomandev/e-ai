"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import { Code2, Download } from "lucide-react";
import { PillButton } from "@/features/site/components/ui/Button";
import { isSiteEuryCode, isSiteExtension, isSiteHome, isSiteInPageNav } from "@/features/site/lib/routes";
import { BRAND_NAME } from "@/features/site/lib/brand";
import { EuryLogo } from "@/shared/components/EuryLogo";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import { LanguageSwitcher } from "@/shared/components/LanguageSwitcher";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { appHref } from "@/shared/lib/endpoints";
import {
  bindSiteScrollSpy,
  detectSiteActiveSection,
  getLenisInstance,
  resolveSiteSectionId,
  scrollSiteToSection,
  SITE_HASH_SCROLL_END,
} from "@/features/site/lib/sectionSpy";

const LENIS_SCROLL_DURATION = 1.15;

export function Header() {
  const { ui, euryCode } = useContent();
  const pathname = usePathname();
  const onSiteEuryCode = isSiteEuryCode(pathname);
  const { nav, routes } = useSiteCopy();
  const localizedPath = useLocalizedPath();
  const registerPath = localizedPath("/login");
  const onInPageNav = isSiteInPageNav(pathname);

  const [activeSection, setActiveSection] = useState("hero");
  const [isDark, setIsDark] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  /** Keeps nav dot on clicked item until Lenis finishes (spy would lag behind scroll-mt). */
  const navLockRef = useRef<string | null>(null);
  const programmaticScrollRef = useRef(false);

  /** Nav pill active dot only — bar light/dark follows scroll spy (`data-nav-theme`). */
  const applyActiveSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
  }, []);

  const updateNavTheme = useCallback(() => {
    const { id, themeDark } = detectSiteActiveSection();
    setIsDark(themeDark);
    if (navLockRef.current) {
      setActiveSection(navLockRef.current);
    } else {
      setActiveSection(id);
    }
  }, []);

  const onScrollSpy = useCallback(() => {
    if (navLockRef.current && !programmaticScrollRef.current) {
      navLockRef.current = null;
    }
    updateNavTheme();
  }, [updateNavTheme]);

  useEffect(() => {
    onScrollSpy();
    return bindSiteScrollSpy(onScrollSpy);
  }, [onScrollSpy]);

  const finishProgrammaticScroll = useCallback(
    (targetId: string) => {
      let attempts = 0;
      const step = () => {
        if (navLockRef.current !== targetId) {
          programmaticScrollRef.current = false;
          return;
        }
        applyActiveSection(targetId);
        const detected = detectSiteActiveSection().id;
        if (detected === targetId || attempts >= 45) {
          if (detected === targetId) navLockRef.current = null;
          programmaticScrollRef.current = false;
          updateNavTheme();
          return;
        }
        attempts += 1;
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    [applyActiveSection, updateNavTheme],
  );

  useEffect(() => {
    if (!onInPageNav) return;
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;

    const resolved = resolveSiteSectionId(hash);
    const targetId = nav.find(
      (item) =>
        item.id === resolved ||
        item.id === hash ||
        item.href.endsWith(`#${hash}`) ||
        item.href.endsWith(`#${resolved}`),
    )?.id ?? (document.getElementById(resolved) ? resolved : null);

    if (!targetId) return;

    applyActiveSection(targetId);
    updateNavTheme();

    const onHashScrollEnd = () => updateNavTheme();
    window.addEventListener(SITE_HASH_SCROLL_END, onHashScrollEnd);
    const fallback = window.setTimeout(() => updateNavTheme(), 600);

    return () => {
      window.removeEventListener(SITE_HASH_SCROLL_END, onHashScrollEnd);
      window.clearTimeout(fallback);
    };
  }, [pathname, onInPageNav, nav, applyActiveSection, updateNavTheme]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const onExtensionPage = isSiteExtension(pathname);

  const navHref = useCallback(
    (item: (typeof nav)[number]) =>
      item.inPage && onInPageNav ? `#${item.id}` : item.href,
    [onInPageNav],
  );

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    inPage: boolean,
  ) => {
    const hash = href.startsWith("#")
      ? href
      : href.includes("#")
        ? `#${href.split("#")[1]}`
        : "";

    if (!inPage) {
      setIsMobileMenuOpen(false);
      return;
    }

    if (!onInPageNav) {
      setIsMobileMenuOpen(false);
      return;
    }

    e.preventDefault();
    e.stopPropagation();
    setIsMobileMenuOpen(false);

    type LenisScrollTo = {
      scrollTo: (
        target: HTMLElement | number,
        opts?: { offset?: number; duration?: number; onComplete?: () => void },
      ) => void;
    };
    const lenis = getLenisInstance() as LenisScrollTo | undefined;

    if (hash === "#hero" || hash === "#" || href === routes.home || href.split("#")[0] === routes.home) {
      if (!hash || hash === "#" || hash === "#hero") {
        if (onInPageNav) {
          window.history.replaceState(null, "", `${pathname}${window.location.search}`);
        }
        navLockRef.current = "hero";
        applyActiveSection("hero");
        programmaticScrollRef.current = true;
        if (lenis && !reduceMotion) {
          lenis.scrollTo(0, { duration: 1.1, onComplete: () => finishProgrammaticScroll("hero") });
        } else {
          window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
          window.setTimeout(() => finishProgrammaticScroll("hero"), 50);
        }
        return;
      }
    }

    const hashId = hash.replace("#", "");
    const targetId = resolveSiteSectionId(hashId);
    const el = document.getElementById(targetId);
    if (!el) return;

    if (onInPageNav) {
      window.history.replaceState(null, "", `${pathname}#${targetId}`);
    }

    navLockRef.current = targetId;
    applyActiveSection(targetId);
    programmaticScrollRef.current = true;

    if (lenis && !reduceMotion) {
      const safety = window.setTimeout(() => finishProgrammaticScroll(targetId), 3000);
      const scrolled = scrollSiteToSection(targetId, {
        duration: LENIS_SCROLL_DURATION,
        onComplete: () => {
          window.clearTimeout(safety);
          finishProgrammaticScroll(targetId);
        },
      });
      if (!scrolled) {
        window.clearTimeout(safety);
        finishProgrammaticScroll(targetId);
      }
    } else {
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      window.setTimeout(() => finishProgrammaticScroll(targetId), 500);
    }
  };

  const shell = isDark ? "glass-nav--dark text-dark-text" : "glass-nav--on-light text-ink";

  const linkIdle = isDark ? "text-dark-muted hover:text-dark-text" : "text-ink-muted hover:text-ink";

  const primaryCtaClass = isDark
    ? "border border-white/[0.08] bg-white/[0.04] text-dark-text hover:bg-white/[0.06]"
    : "border border-ink/[0.08] bg-ink/[0.04] text-ink hover:bg-ink/[0.06]";

  const downloadCta = (
    <Link
      href="#download"
      onClick={(e) => handleNavClick(e, "#download", true)}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-medium glass-nav__cta sm:px-5 sm:py-2.5 sm:text-[14px] ${primaryCtaClass}`}
    >
      <Download size={16} aria-hidden />
      {euryCode.download.navCta}
    </Link>
  );

  const logoHref = routes.home;
  /** Scroll-to-top only on marketing home; subpages (e.g. `/extension`) navigate home via Link. */
  const logoInPage = isSiteHome(pathname);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] bg-transparent pt-[max(0.75rem,env(safe-area-inset-top,0px))] sm:pt-[max(1rem,env(safe-area-inset-top,0px))]">
        <div className="container-site pointer-events-none">
          <div
            className={`glass-nav pointer-events-auto flex h-[60px] w-full min-w-0 items-center justify-between gap-2 rounded-full pl-4 pr-2 transition-[color,background-color,border-color,box-shadow] duration-300 sm:h-16 sm:gap-3 sm:pl-6 sm:pr-2 ${shell}`}
          >
            <Link
              href={logoHref}
              onClick={(e) => {
                if (logoInPage) handleNavClick(e, logoHref, true);
                else setIsMobileMenuOpen(false);
              }}
              className="flex shrink-0 items-center gap-2 max-md:min-w-0"
              aria-label={`${BRAND_NAME} home`}
            >
              <EuryLogo size={32} className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" priority />
              <span className="hidden text-[15px] font-semibold tracking-tight min-[420px]:inline sm:text-[16px]">{BRAND_NAME}</span>
            </Link>

            <nav
              className="hidden min-h-0 min-w-0 flex-1 items-center justify-center gap-0.5 overflow-x-auto px-0.5 [-ms-overflow-style:none] [scrollbar-width:none] md:flex lg:gap-1 [&::-webkit-scrollbar]:hidden"
              aria-label="Primary"
            >
              {nav.map((item) => {
                const active =
                  (item.inPage && activeSection === item.id) ||
                  (item.id === "extension" && onExtensionPage);
                const href = navHref(item);
                const linkClass = `glass-nav__link relative inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[12px] font-medium whitespace-nowrap lg:gap-1.5 lg:px-4 lg:py-2 lg:text-[14px] ${active ? (isDark ? "text-dark-text" : "text-ink") : linkIdle}`;
                const onClick = (e: React.MouseEvent<HTMLAnchorElement>) =>
                  handleNavClick(e, href, item.inPage);
                const content = (
                  <>
                    {item.id === "site-eury-code" ? <Code2 size={14} strokeWidth={2} aria-hidden /> : null}
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                    )}
                  </>
                );
                return item.inPage && onInPageNav ? (
                  <a
                    key={item.id}
                    href={href}
                    onClick={onClick}
                    aria-current={active ? "true" : undefined}
                    className={linkClass}
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    key={item.id}
                    href={item.href}
                    scroll={false}
                    onClick={onClick}
                    aria-current={active ? "true" : undefined}
                    className={linkClass}
                  >
                    {content}
                  </Link>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <LanguageSwitcher className="hidden border-transparent bg-transparent min-[480px]:flex" />
              <div className="hidden shrink-0 items-center gap-1.5 min-[400px]:flex sm:ml-1 sm:gap-2">
                {onSiteEuryCode ? (
                  downloadCta
                ) : (
                  <Link
                    href={registerPath}
                    data-track="cta"
                    data-cta-location="header"
                    data-cta-type="signup"
                    className={`inline-flex items-center rounded-full px-5 py-2.5 text-[14px] font-medium glass-nav__cta ${primaryCtaClass}`}
                  >
                    {ui.getStart}
                  </Link>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((v) => !v)}
                className={`glass-nav__icon-btn inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border min-[400px]:h-11 min-[400px]:w-11 md:hidden ${isDark ? "border-white/15 text-dark-text" : "border-ink/15 text-ink"
                  }`}
                aria-label={ui.toggleMenu}
                aria-expanded={isMobileMenuOpen}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 8h16M4 16h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-dark text-dark-text md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex h-[76px] shrink-0 items-center justify-between px-5 sm:px-8">
              <span className="flex items-center gap-2">
                <EuryLogo size={32} className="h-8 w-8" />
                <span className="text-[16px] font-semibold tracking-tight">{BRAND_NAME}</span>
              </span>
              <div className="flex items-center gap-2">
                <LanguageSwitcher />
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15"
                  aria-label="Close menu"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-1 px-5 py-8 sm:px-8">
              {nav.map((item) => {
                const mobileActive =
                  (item.inPage && activeSection === item.id) ||
                  (item.id === "extension" && onExtensionPage);
                const href = navHref(item);
                const mobileClass = `flex items-center gap-3 rounded-2xl px-2 py-2.5 font-heading text-[34px] font-semibold leading-[0.98] tracking-[-0.03em] sm:text-[40px] ${mobileActive ? "text-dark-text" : "text-dark-muted hover:text-dark-text"}`;
                const onClick = (e: React.MouseEvent<HTMLAnchorElement>) =>
                  handleNavClick(e, href, item.inPage);
                const content = (
                  <>
                    {item.id === "site-eury-code" ? <Code2 size={28} strokeWidth={1.75} aria-hidden /> : null}
                    {item.label}
                  </>
                );
                return item.inPage && onInPageNav ? (
                  <a
                    key={item.id}
                    href={href}
                    onClick={onClick}
                    aria-current={mobileActive ? "true" : undefined}
                    className={mobileClass}
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    key={item.id}
                    href={item.href}
                    scroll={false}
                    onClick={onClick}
                    aria-current={mobileActive ? "true" : undefined}
                    className={mobileClass}
                  >
                    {content}
                  </Link>
                );
              })}
              <div className="mt-8 flex flex-col gap-3">
                {onSiteEuryCode ? (
                  <PillButton
                    href="#download"
                    label={euryCode.download.navCta}
                    tone="glass"
                    size="md"
                    magnetic={false}
                    onClick={(e) => handleNavClick(e, "#download", true)}
                  />
                ) : (
                  <PillButton href={registerPath} label={ui.getStart} tone="glass" size="md" magnetic={false} track={{ location: "header", type: "signup" }} />
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
