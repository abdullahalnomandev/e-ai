import localFont from "next/font/local";
import { Instrument_Sans, JetBrains_Mono, Noto_Sans_Bengali } from "next/font/google";

const anthropicSans = localFont({
  src: [{ path: "../../fonts/AnthropicSans-Display-Medium-Static.otf", weight: "400", style: "normal" }],
  variable: "--font-anthropic-sans",
  display: "swap",
  preload: false,
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Fonts needed on marketing landings (not the full workspace picker set). */
export const marketingFontClassName = [
  anthropicSans.variable,
  instrumentSans.variable,
  jetbrainsMono.variable,
  notoSansBengali.variable,
].join(" ");
