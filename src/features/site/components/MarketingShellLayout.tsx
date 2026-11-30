import localFont from "next/font/local";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/features/site/components/Header";
import { SitePageChrome } from "@/features/site/components/SitePageChrome";
import { SiteHashScroll } from "@/features/site/components/providers/SiteHashScroll";
import { SiteRouteScrollReset } from "@/features/site/components/providers/SiteRouteScrollReset";
import { SiteScrollRevealRefresh } from "@/features/site/components/providers/SiteScrollRevealRefresh";
import { SmoothScroll } from "@/features/site/components/providers/SmoothScroll";

const adorshoLipi = localFont({
  src: "../../../fonts/adorsho-lipi-regular.woff2",
  variable: "--font-adorsho-lipi",
  display: "swap",
  weight: "400",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fontVars = `${geistSans.variable} ${geistMono.variable} ${adorshoLipi.variable}`;

export function MarketingShellLayout({ children }: { children: React.ReactNode }) {
  return (
    <SitePageChrome className={`${fontVars} site-page font-sans antialiased`}>
      <SmoothScroll>
        <SiteRouteScrollReset />
        <SiteScrollRevealRefresh />
        <SiteHashScroll />
        <Header />
        {children}
      </SmoothScroll>
    </SitePageChrome>
  );
}
