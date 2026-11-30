import localFont from "next/font/local";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/features/site/components/Header";
import { SiteRouteScrollReset } from "@/features/site/components/providers/SiteRouteScrollReset";
import { SmoothScroll } from "@/features/site/components/providers/SmoothScroll";
import "@/features/site/styles/site.css";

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

export default function AcceptableUseLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${geistSans.variable} ${geistMono.variable} ${adorshoLipi.variable} site-page font-sans antialiased`}
    >
      <SmoothScroll>
        <SiteRouteScrollReset />
        <Header />
        {children}
      </SmoothScroll>
    </div>
  );
}
