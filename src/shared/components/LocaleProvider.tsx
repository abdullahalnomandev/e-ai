"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import type { Messages } from "@/locales/types";
import { defaultLocale, getLocaleMeta, isLocale, locales, type Locale } from "@/shared/lib/i18n";
import { loadClientMessages } from "@/shared/lib/i18n-client";
import { appHref } from "@/shared/lib/endpoints";
import { applyPublicPlansToMessages, fetchPublicPlans } from "@/features/pricing/api/public-plans";

/** Routes that belong to the product app (sign-in, dashboard), not this landing site. */
const PANEL_ONLY_PREFIXES = ["/login", "/register", "/forgot-password", "/reset-password", "/verify-email", "/check-email", "/dashboard", "/admin"];

function isPanelOnlyPath(path: string): boolean {
  return PANEL_ONLY_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`) || path.startsWith(`${p}?`));
}

type LocaleContextValue = {
  locale: Locale;
  messages: Messages;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function localeFromPathname(pathname: string, fallback: Locale): Locale {
  const segment = pathname.split("/").filter(Boolean)[0];
  return segment && isLocale(segment) ? segment : fallback;
}

export function LocaleProvider({
  locale: initialLocale,
  messages: _initialMessages,
  children,
}: {
  locale: Locale;
  messages: Messages;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname, initialLocale);
  const [messages, setMessages] = useState<Messages>(_initialMessages);

  useEffect(() => {
    const meta = getLocaleMeta(locale);
    document.documentElement.lang = locale;
    if (meta.dir === "rtl") document.documentElement.dir = "rtl";
    else document.documentElement.removeAttribute("dir");
    for (const code of locales) {
      const fontClass = getLocaleMeta(code).fontClass;
      if (fontClass) document.documentElement.classList.toggle(fontClass, code === locale);
    }
  }, [locale]);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const base =
        locale === initialLocale ? _initialMessages : await loadClientMessages(locale);
      if (cancelled) return;
      const plans = await fetchPublicPlans();
      if (cancelled) return;
      setMessages(plans ? applyPublicPlansToMessages(base, plans, locale) : base);
    })();
    return () => {
      cancelled = true;
    };
  }, [locale, initialLocale, _initialMessages]);

  const value = useMemo(() => ({ locale, messages }), [locale, messages]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx.locale;
}

export function useContent() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useContent must be used within LocaleProvider");
  return ctx.messages;
}

export function useLocalizedPath() {
  const locale = useLocale();
  return (path: string) => {
    if (path.startsWith("#") || path.startsWith("http")) return path;
    const normalized = path.startsWith("/") ? path : `/${path}`;
    if (normalized === "/") return `/${locale}`;
    if (isPanelOnlyPath(normalized)) {
      // Sign-up and sign-in share one entry point in the app: its login page.
      const target = normalized === "/register" || normalized.startsWith("/register?") ? "/login" : normalized;
      return appHref(`/${locale}${target}`);
    }
    if (locales.some((l) => normalized.startsWith(`/${l}/`) || normalized === `/${l}`)) {
      return normalized;
    }
    return `/${locale}${normalized}`;
  };
}
