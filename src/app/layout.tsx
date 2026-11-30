import type { Metadata } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import { Suspense } from "react";
import { marketingFontClassName } from "@/shared/fonts/marketing-fonts";
import { QueryProvider } from "@/shared/providers/QueryProvider";
import { ThemeProvider } from "@/shared/components/ThemeProvider";
import { LocaleProvider } from "@/shared/components/LocaleProvider";
import { ThemeInitScript } from "@/shared/components/ThemeInitScript";
import { defaultLocale, getLocaleMeta, getMessages, isLocale } from "@/shared/lib/i18n";
import { getPublicSiteUrl } from "@/shared/lib/site-url";
import "./globals.css";
import { AppErrorBoundary } from "@/shared/components/AppErrorBoundary";
import { CookieBanner } from "@/shared/components/tracking/CookieBanner";
import { RouteTracker } from "@/shared/components/tracking/RouteTracker";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";
const GTM_ENV_PARAMS = process.env.NEXT_PUBLIC_GTM_ENV_PARAMS ?? "";
const TRACKING_ENABLED = process.env.NEXT_PUBLIC_TRACKING_ENABLED === "true" && GTM_ID !== "";

const DATALAYER_INIT = `
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted',
  wait_for_update: 500,
  region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IS','IE','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','GB','CH']
});
gtag('consent', 'default', {
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted',
  analytics_storage: 'granted',
  functionality_storage: 'granted',
  security_storage: 'granted'
});
gtag('set', 'ads_data_redaction', true);
try {
  var c = JSON.parse(localStorage.getItem('eury_consent') || 'null');
  if (c && c.v === 1 && c.ts && (Date.now() - c.ts) < 183 * 24 * 60 * 60 * 1000) {
    gtag('consent', 'update', {
      analytics_storage: c.analytics ? 'granted' : 'denied',
      ad_storage: c.ads ? 'granted' : 'denied',
      ad_user_data: c.ads ? 'granted' : 'denied',
      ad_personalization: c.ads ? 'granted' : 'denied'
    });
  }
} catch (e) {}
`;

const GTM_LOADER = `
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl+'${GTM_ENV_PARAMS}';f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');
`;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromHeaders();
  const { site } = getMessages(locale);
  return {
    metadataBase: new URL(getPublicSiteUrl()),
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/site.webmanifest",
    openGraph: {
      title: `${site.name} — ${site.tagline}`,
      description: site.description,
      type: "website",
      images: [{ url: "/og/eury-og-1200x630.png", width: 1200, height: 630, alt: site.name }],
    },
  };
}

async function getLocaleFromHeaders() {
  const headersList = await headers();
  const locale = headersList.get("x-locale");
  return locale && isLocale(locale) ? locale : defaultLocale;
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocaleFromHeaders();
  const messages = getMessages(locale);

  return (
    <html
      lang={locale}
      dir={getLocaleMeta(locale).dir === "rtl" ? "rtl" : undefined}
      className={`${marketingFontClassName} ${getLocaleMeta(locale).fontClass ?? ""} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <ThemeInitScript />
      </head>
      <body
        className="min-h-screen bg-background text-foreground antialiased"
        suppressHydrationWarning
      >
        {TRACKING_ENABLED ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}${GTM_ENV_PARAMS}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        ) : null}
        <Script id="eury-datalayer-init" strategy="beforeInteractive">
          {DATALAYER_INIT}
        </Script>
        {TRACKING_ENABLED ? (
          <Script id="eury-gtm" strategy="afterInteractive">
            {GTM_LOADER}
          </Script>
        ) : null}
        <svg
          width="0"
          height="0"
          aria-hidden
          style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
        >
          <defs>
            <filter
              id="liquid-glass-refract"
              x="-10%"
              y="-10%"
              width="120%"
              height="120%"
              filterUnits="objectBoundingBox"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015 0.015"
                numOctaves="2"
                seed="5"
                result="noise"
              />
              <feGaussianBlur in="noise" stdDeviation="3" result="blurred" />
              <feDisplacementMap
                in="SourceGraphic"
                in2="blurred"
                scale="30"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
        <LocaleProvider locale={locale} messages={messages}>
          <ThemeProvider>
            <QueryProvider>
              <Suspense fallback={null}>
                <RouteTracker />
              </Suspense>
              <CookieBanner />
              <AppErrorBoundary>{children}</AppErrorBoundary>
            </QueryProvider>
          </ThemeProvider>
        </LocaleProvider>
      </body>
    </html >
  );
}
