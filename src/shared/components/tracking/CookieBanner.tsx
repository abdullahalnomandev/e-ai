"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/shared/components/LocaleProvider";
import { consentIsCurrent, saveConsent } from "@/shared/lib/consent";

const OPEN_EVENT = "eury:open-consent";

const COPY = {
  en: {
    title: "Cookies",
    body: "We use cookies to measure the site and, if you allow it, to make ads more relevant. You can change this any time.",
    accept: "Accept all",
    reject: "Reject all",
    settings: "Settings",
    analytics: "Analytics",
    ads: "Advertising",
    save: "Save choices",
  },
  bn: {
    title: "কুকি",
    body: "সাইট মাপতে আমরা কুকি ব্যবহার করি। অনুমতি দিলে বিজ্ঞাপন আরও প্রাসঙ্গিক হয়। যেকোনো সময় বদলাতে পারবেন।",
    accept: "সব গ্রহণ",
    reject: "সব প্রত্যাখ্যান",
    settings: "সেটিংস",
    analytics: "অ্যানালিটিক্স",
    ads: "বিজ্ঞাপন",
    save: "পছন্দ সেভ করুন",
  },
} as const;

export function CookieBanner() {
  const locale = useLocale();
  const copy = (COPY as Record<string, (typeof COPY)[keyof typeof COPY]>)[locale] ?? COPY.en;
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [ads, setAds] = useState(true);

  useEffect(() => {
    setOpen(!consentIsCurrent());
    const reopen = () => {
      setSettings(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (nextAnalytics: boolean, nextAds: boolean) => {
    saveConsent(nextAnalytics, nextAds);
    setOpen(false);
    setSettings(false);
  };

  return (
    <div className="cookie-banner fixed inset-x-0 bottom-0 z-[80] p-3 sm:p-4">
      <div className="mx-auto max-w-3xl rounded-2xl border border-theme bg-background/95 p-4 shadow-2xl backdrop-blur-md sm:p-5">
        <p className="text-sm font-semibold text-foreground">{copy.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">{copy.body}</p>
        {settings ? (
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <label className="flex items-center justify-between gap-4 rounded-xl border border-theme px-3 py-2">
              <span>{copy.analytics}</span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(event) => setAnalytics(event.target.checked)}
              />
            </label>
            <label className="flex items-center justify-between gap-4 rounded-xl border border-theme px-3 py-2">
              <span>{copy.ads}</span>
              <input type="checkbox" checked={ads} onChange={(event) => setAds(event.target.checked)} />
            </label>
          </div>
        ) : null}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            className="inline-flex flex-1 items-center justify-center rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-white"
            onClick={() => choose(true, true)}
          >
            {copy.accept}
          </button>
          <button
            type="button"
            className="inline-flex flex-1 items-center justify-center rounded-full border border-theme px-4 py-2.5 text-sm font-medium text-foreground"
            onClick={() => choose(false, false)}
          >
            {copy.reject}
          </button>
          {settings ? (
            <button
              type="button"
              className="inline-flex flex-1 items-center justify-center rounded-full border border-theme px-4 py-2.5 text-sm font-medium text-foreground"
              onClick={() => choose(analytics, ads)}
            >
              {copy.save}
            </button>
          ) : (
            <button
              type="button"
              className="inline-flex flex-1 items-center justify-center rounded-full border border-theme px-4 py-2.5 text-sm font-medium text-foreground"
              onClick={() => setSettings(true)}
            >
              {copy.settings}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function openConsentSettings() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_EVENT));
}
