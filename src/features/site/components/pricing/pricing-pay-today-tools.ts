import type { ComponentType } from "react";
import {
  Claude,
  Cohere,
  Copilot,
  DeepSeek,
  Gemini,
  Grok,
  Kimi,
  Meta,
  Midjourney,
  Mistral,
  Muse,
  OpenAI,
  Perplexity,
  Poe,
  Qwen,
} from "@lobehub/icons";

export type PayTodayToolId =
  | "openai"
  | "claude"
  | "gemini"
  | "perplexity"
  | "meta"
  | "grok"
  | "deepseek"
  | "mistral"
  | "kimi"
  | "qwen"
  | "copilot"
  | "midjourney"
  | "poe"
  | "cohere"
  | "muse";

export type PayTodayTool = {
  id: PayTodayToolId;
  /** Scroll list — short name like the reference mock */
  listLabel: string;
  label: string;
  monthlyUsd: number;
  monthlyBdt: number;
  Icon: ComponentType<{ size?: number }>;
};

function brand(icon: unknown): ComponentType<{ size?: number }> {
  return ((icon as { Color?: unknown }).Color ?? icon) as ComponentType<{ size?: number }>;
}

/** USD subscription list prices (checked 2025–26). BDT = USD × 100 for marketing display. */
function usdBdt(usd: number): Pick<PayTodayTool, "monthlyUsd" | "monthlyBdt"> {
  return { monthlyUsd: usd, monthlyBdt: Math.round(usd * 100) };
}

export const PAY_TODAY_TOOLS: PayTodayTool[] = [
  { id: "openai", listLabel: "ChatGPT", label: "ChatGPT Plus", ...usdBdt(20), Icon: brand(OpenAI) },
  { id: "claude", listLabel: "Claude", label: "Claude Pro", ...usdBdt(20), Icon: brand(Claude) },
  { id: "gemini", listLabel: "Gemini", label: "Google AI Pro", ...usdBdt(20), Icon: brand(Gemini) },
  { id: "perplexity", listLabel: "Perplexity", label: "Perplexity Pro", ...usdBdt(20), Icon: brand(Perplexity) },
  { id: "meta", listLabel: "Meta", label: "Meta One Core", ...usdBdt(8), Icon: brand(Meta) },
  { id: "grok", listLabel: "Grok", label: "X Premium+", ...usdBdt(40), Icon: brand(Grok) },
  { id: "deepseek", listLabel: "DeepSeek", label: "DeepSeek API", ...usdBdt(15), Icon: brand(DeepSeek) },
  { id: "mistral", listLabel: "Mistral", label: "Le Chat Pro", ...usdBdt(15), Icon: brand(Mistral) },
  { id: "kimi", listLabel: "Kimi", label: "Kimi Moderato", ...usdBdt(19), Icon: brand(Kimi) },
  { id: "qwen", listLabel: "Qwen", label: "Qwen Cloud", ...usdBdt(10), Icon: brand(Qwen) },
  { id: "copilot", listLabel: "Copilot", label: "Copilot Pro", ...usdBdt(20), Icon: brand(Copilot) },
  { id: "midjourney", listLabel: "Midjourney", label: "Midjourney Basic", ...usdBdt(10), Icon: brand(Midjourney) },
  { id: "poe", listLabel: "Poe", label: "Poe Pro", ...usdBdt(20), Icon: brand(Poe) },
  { id: "cohere", listLabel: "Cohere", label: "Cohere API", ...usdBdt(25), Icon: brand(Cohere) },
  { id: "muse", listLabel: "Muse", label: "Muse Power", ...usdBdt(20), Icon: brand(Muse) },
];

/** Sensible starter trio — user can add more from the full grid (min. 3 selected). */
export const PAY_TODAY_DEFAULT_SELECTION: PayTodayToolId[] = ["openai", "claude", "gemini"];

/** Pricing hero savings card — provider marks only (not pay-today panel). */
export const PRICING_HERO_PROVIDER_IDS: PayTodayToolId[] = ["openai", "claude", "gemini", "deepseek", "grok"];

export function pricingHeroProviderIcons(): PayTodayTool[] {
  return PRICING_HERO_PROVIDER_IDS.map((id) => PAY_TODAY_TOOLS.find((t) => t.id === id)!);
}