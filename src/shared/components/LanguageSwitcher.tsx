"use client";

import { startTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getLocaleMeta, localeCookie, locales, withLocalePath, type Locale } from "@/shared/lib/i18n";
import { track } from "@/shared/lib/tracking";
import { useLocale } from "./LocaleProvider";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (next: Locale) => {
    if (next === locale) return;
    document.cookie = `${localeCookie}=${next};path=/;max-age=31536000;SameSite=Lax`;
    track("language_switch", { from_language: locale, to_language: next });
    const nextPath = withLocalePath(next, pathname);
    const search = typeof window === "undefined" ? "" : window.location.search;
    router.push(`${nextPath}${search}`);
    startTransition(() => router.refresh());
  };

  return (
    <div
      className={`flex items-center rounded-full border border-theme bg-surface/60 p-0.5 text-xs font-medium ${className}`}
      role="group"
      aria-label="Language"
    >
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => switchLocale(code)}
          className={`rounded-full px-2.5 py-1 cursor-pointer transition-colors ${locale === code
            ? "bg-accent text-white shadow-sm"
            : "text-muted hover:bg-popover-hover hover:text-foreground"
            }`}
          aria-pressed={locale === code}
          lang={getLocaleMeta(code).htmlLang}
          title={getLocaleMeta(code).nativeName}
        >
          {getLocaleMeta(code).label}
        </button>
      ))}
    </div>
  );
}
