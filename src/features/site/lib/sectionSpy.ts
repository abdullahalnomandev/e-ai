/** Fixed glass nav + top padding — keep in sync with `--site-nav-clearance` (bar only, no hero gap). */
export const SITE_NAV_BAR_PX = 92;
export const SITE_LENIS_NAV_OFFSET = -SITE_NAV_BAR_PX;

/**
 * Desktop pin is width-only. Browser zoom shrinks CSS height (often below 560px)
 * while the nav stays desktop; gating pin on height disables the stuck scroll scene on zoom.
 */
export const SITE_PIN_MQ = "(min-width: 1024px)";
/** Optional stricter gate (avoid unless a scene truly needs tall viewport). */
export const SITE_PIN_TALL_MQ = "(min-width: 1024px) and (min-height: 700px)";
export const SITE_PIN_FLOW_MQ = "(max-width: 1023px), (max-height: 699px)";

type LenisLike = {
  scroll?: number;
  on?: (event: string, cb: () => void) => void;
  off?: (event: string, cb: () => void) => void;
};

export function getLenisInstance(): LenisLike | undefined {
  return (window as unknown as { __lenis?: LenisLike }).__lenis;
}

const SITE_RETURN_SCROLL_KEY = "site:return-scroll-y";

/** Remember scroll on the long home page before opening a work detail route. */
export function saveSiteReturnScroll() {
  if (typeof window === "undefined") return;
  const lenis = getLenisInstance();
  const y = Math.round(lenis?.scroll ?? window.scrollY ?? 0);
  sessionStorage.setItem(SITE_RETURN_SCROLL_KEY, String(y));
}

function readSiteReturnScroll(): number | null {
  const raw = sessionStorage.getItem(SITE_RETURN_SCROLL_KEY);
  if (raw == null) return null;
  const y = Number(raw);
  return Number.isFinite(y) && y >= 0 ? y : null;
}

function clearSiteReturnScroll() {
  sessionStorage.removeItem(SITE_RETURN_SCROLL_KEY);
}

/** Reset scroll after route changes (Lenis keeps position across Next.js navigations). */
export function scrollSiteToTop() {
  const lenis = getLenisInstance() as
    | { scrollTo?: (target: number, opts?: { immediate?: boolean }) => void }
    | undefined;
  if (lenis?.scrollTo) {
    lenis.scrollTo(0, { immediate: true });
  }
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

/** Lenis can restore stale Y after paint — repeat resets until the new page layout settles. */
export function scrollSiteToTopRepeatedly() {
  scrollSiteToTop();
  requestAnimationFrame(scrollSiteToTop);
  window.setTimeout(scrollSiteToTop, 0);
  window.setTimeout(scrollSiteToTop, 50);
  window.setTimeout(scrollSiteToTop, 120);
}

const SITE_HASH_SCROLL_DELAYS_MS = [120, 380] as const;

export const SITE_HASH_SCROLL_START = "site:hash-scroll-start";
export const SITE_HASH_SCROLL_END = "site:hash-scroll-end";

/** Nav / legacy hashes → `section` element ids on the marketing home page. */
const SITE_SECTION_ID_ALIASES: Record<string, string> = {
  models: "models-gallery",
  services: "eury-flow",
};

export function resolveSiteSectionId(sectionId: string): string {
  const aliased = SITE_SECTION_ID_ALIASES[sectionId] ?? sectionId;
  if (typeof document === "undefined") return aliased;
  if (document.getElementById(sectionId)) return sectionId;
  if (aliased !== sectionId && document.getElementById(aliased)) return aliased;
  return aliased;
}

/** Honor `location.hash` on home, eury-code, extension, and legal pages (clears stale Lenis Y first). */
export function applySiteLocationHash(): () => void {
  const hash = window.location.hash.replace("#", "").split("?")[0];
  const timers: number[] = [];

  if (!hash) {
    scrollSiteToTopRepeatedly();
    return () => timers.forEach((t) => window.clearTimeout(t));
  }

  const resolved = resolveSiteSectionId(hash);

  const attempt = () => {
    if (!document.getElementById(resolved)) return false;
    return scrollSiteToSection(resolved, { immediate: true });
  };

  window.dispatchEvent(new CustomEvent(SITE_HASH_SCROLL_START, { detail: { id: resolved } }));

  attempt();
  requestAnimationFrame(() => {
    attempt();
    requestAnimationFrame(attempt);
  });
  for (const delay of SITE_HASH_SCROLL_DELAYS_MS) {
    timers.push(window.setTimeout(attempt, delay));
  }

  timers.push(
    window.setTimeout(() => {
      attempt();
      window.dispatchEvent(new CustomEvent(SITE_HASH_SCROLL_END, { detail: { id: resolved } }));
    }, 520),
  );

  return () => {
    timers.forEach((t) => window.clearTimeout(t));
    window.dispatchEvent(new CustomEvent(SITE_HASH_SCROLL_END, { detail: { id: resolved } }));
  };
}

function scrollSiteToY(y: number, immediate = true) {
  const lenis = getLenisInstance() as
    | { scrollTo?: (target: number, opts?: { immediate?: boolean }) => void }
    | undefined;
  if (lenis?.scrollTo) {
    lenis.scrollTo(y, { immediate });
  }
  window.scrollTo(0, y);
  document.documentElement.scrollTop = y;
  document.body.scrollTop = y;
}

/** Restore home scroll after back from a work detail page (consumes stored value). */
export function applySiteReturnScroll(): boolean {
  const y = readSiteReturnScroll();
  if (y == null) return false;
  clearSiteReturnScroll();
  const apply = () => scrollSiteToY(y, true);
  apply();
  requestAnimationFrame(apply);
  window.setTimeout(apply, 120);
  window.setTimeout(apply, 350);
  return true;
}

type LenisScrollToTarget = {
  scrollTo: (
    target: HTMLElement | number,
    opts?: {
      offset?: number;
      duration?: number;
      immediate?: boolean;
      onComplete?: () => void;
    },
  ) => void;
};

export function splitSiteHashHref(href: string): { path: string; sectionId: string } | null {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return null;
  const sectionId = href.slice(hashIndex + 1).split("?")[0];
  if (!sectionId) return null;
  return { path: href.slice(0, hashIndex), sectionId };
}

/** Full-viewport dark CTA bands center copy — scroll past empty top padding. */
export function siteCenterBandScrollOffset(): number {
  if (typeof window === "undefined") return 100;
  return Math.round(Math.min(window.innerHeight * 0.16, 140));
}

/**
 * Light sections use `pt-[var(--site-nav-clearance)]` and scroll flush to the section top
 * so the band background covers the area under the fixed nav (no bleed from the previous block).
 * Dark hero / pinned scenes keep the negative offset.
 */
export function siteSectionLenisOffset(el: HTMLElement): number {
  if (el.dataset.scrollAlign === "flush") return 0;
  if (el.dataset.scrollInset === "center" || el.id === "cta") {
    return siteCenterBandScrollOffset();
  }
  return SITE_LENIS_NAV_OFFSET;
}

/** Scroll to a marketing in-page section (Lenis offset matches the fixed header). */
export function scrollSiteToSection(
  sectionId: string,
  opts?: { immediate?: boolean; duration?: number; onComplete?: () => void },
): boolean {
  const resolved = resolveSiteSectionId(sectionId);
  const el = document.getElementById(resolved);
  if (!el) return false;

  const offset = siteSectionLenisOffset(el);
  const lenis = getLenisInstance() as LenisScrollToTarget | undefined;
  if (lenis?.scrollTo) {
    lenis.scrollTo(el, {
      offset,
      duration: opts?.immediate ? 0 : (opts?.duration ?? 1.15),
      immediate: opts?.immediate,
      onComplete: opts?.onComplete,
    });
    return true;
  }

  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: opts?.immediate ? "auto" : "smooth",
  });
  opts?.onComplete?.();
  return true;
}

/**
 * Section under the glass bar.
 * Probe sits just below the pill so pinned blocks (AI Models at top: 92px) still count.
 * Last match wins so overlapping sticky-hero + paper uses the later (on-top) layer.
 */
export const SITE_NAV_PROBE_Y = SITE_NAV_BAR_PX + 8;

export function detectSiteActiveSection(): { id: string; themeDark: boolean } {
  const probeY = SITE_NAV_PROBE_Y;
  const nodes = document.querySelectorAll<HTMLElement>("section, footer");
  let currentId = "hero";
  let themeDark = true;
  let matched = false;

  const apply = (el: HTMLElement) => {
    if (el.id) currentId = el.id;
    themeDark = el.dataset.navTheme !== "light";
    matched = true;
  };

  nodes.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= probeY && rect.bottom > probeY) apply(el);
  });

  if (!matched) {
    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > 0) apply(el);
    });
  }

  return { id: currentId, themeDark };
}

export function themeForSectionId(sectionId: string): boolean {
  const el = document.getElementById(sectionId);
  if (!el) return true;
  return el.dataset.navTheme !== "light";
}

/** Matches privacy policy `scroll-mt-32` / `md:scroll-mt-36` on section articles. */
export function getLegalSectionAlignTop(): number {
  return window.matchMedia("(min-width: 768px)").matches ? 144 : 128;
}

/** Active item in legal-page TOC — closest section heading to the scroll-align line. */
export function detectLegalActiveSection(sectionIds: readonly string[]): string {
  if (sectionIds.length === 0) return "";

  const alignTop = getLegalSectionAlignTop();
  const maxVisibleTop = window.innerHeight * 0.55;

  let bestId = sectionIds[0];
  let bestDistance = Infinity;

  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.bottom < alignTop) continue;
    if (rect.top > maxVisibleTop) continue;

    const distance = Math.abs(rect.top - alignTop);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestId = id;
    }
  }

  if (bestDistance === Infinity) {
    const scrollY = getLenisInstance()?.scroll ?? window.scrollY ?? 0;
    if (scrollY < 80) return sectionIds[0];

    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const el = document.getElementById(sectionIds[i]);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= alignTop + 48) return sectionIds[i];
    }
  }

  return bestId;
}

export function bindSiteScrollSpy(onScroll: () => void): () => void {
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  let lenis = getLenisInstance();
  let boundLenis = false;

  const tryBindLenis = () => {
    lenis = getLenisInstance();
    if (lenis?.on && !boundLenis) {
      lenis.on("scroll", onScroll);
      boundLenis = true;
    }
  };

  tryBindLenis();
  const poll = window.setInterval(() => {
    if (!boundLenis) tryBindLenis();
    else window.clearInterval(poll);
  }, 50);

  return () => {
    window.clearInterval(poll);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    if (boundLenis && lenis?.off) lenis.off("scroll", onScroll);
  };
}
