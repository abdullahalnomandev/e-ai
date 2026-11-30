"use client";

import type { ReactNode } from "react";
import { Check, X } from "lucide-react";
import { Reveal } from "@/features/site/components/ui/Reveal";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";

type SiteCompareTableProps = {
  premium?: boolean;
};

export function SiteCompareTable({ premium = false }: SiteCompareTableProps) {
  const { comparison, site } = useSiteCopy();
  const rows = comparison.rows;
  const columns = comparison.columns;

  const shellClass = premium
    ? "site-compare-table--premium glow-border overflow-hidden rounded-[28px] border border-light-border bg-white/75 shadow-[0_32px_80px_-42px_rgba(17,19,24,0.38)] backdrop-blur-md"
    : "glow-border overflow-hidden rounded-2xl border border-light-border bg-white/65 shadow-[0_24px_60px_-40px_rgba(17,19,24,0.35)] backdrop-blur-sm";

  return (
    <Reveal kind="drift" delay={0.08}>
      <div data-glow className={shellClass}>
        <div
          className={`hidden border-b border-light-border px-5 py-4 sm:grid sm:grid-cols-3 sm:px-6 sm:py-5 ${
            premium ? "bg-paper-2/90" : "bg-paper-2/80"
          }`}
        >
          <div className="label-mono text-[12px] text-ink-muted">{columns.feature}</div>
          <div className="label-mono text-center text-[12px] text-ink-muted">{columns.them}</div>
          <div
            className={`label-mono text-center text-[12px] font-medium text-accent ${
              premium ? "site-compare-head-eury rounded-lg py-1" : ""
            }`}
          >
            {site.name}
          </div>
        </div>

        <ul className="divide-y divide-light-border">
          {rows.map((row, i) => (
            <li
              key={row.label}
              className="transition-colors duration-300 hover:bg-paper-2/40 sm:grid sm:grid-cols-3 sm:items-center sm:px-6 sm:py-5"
            >
              <div className="border-b border-light-border px-5 py-4 sm:border-0 sm:px-0 sm:py-0">
                <p className="flex items-start gap-3 text-[15px] font-medium leading-snug text-ink md:text-[16px]">
                  {premium ? (
                    <span className="label-mono mt-0.5 text-[10px] text-ink-muted/70">{String(i + 1).padStart(2, "0")}</span>
                  ) : null}
                  <span>{row.label}</span>
                </p>
              </div>
              <div className="flex items-center gap-2.5 px-5 py-3.5 text-[14px] text-ink-muted sm:justify-center sm:px-3 sm:py-0">
                <span className="label-mono shrink-0 text-[10px] uppercase tracking-wider text-ink-muted/80 sm:hidden">
                  {columns.themShort}
                </span>
                <X size={14} className="hidden shrink-0 opacity-45 sm:block" aria-hidden />
                <span className="sm:text-center">{row.them}</span>
              </div>
              <div
                className={`site-compare-col-eury flex items-center gap-2.5 px-5 py-3.5 text-[14px] sm:justify-center sm:px-3 sm:py-0 ${
                  i === rows.length - 1 ? "pb-5 sm:pb-0" : ""
                }`}
              >
                <span className="label-mono shrink-0 text-[10px] uppercase tracking-wider text-accent/80 sm:hidden">
                  {site.name}
                </span>
                <Check size={14} className="hidden shrink-0 text-accent sm:block" aria-hidden />
                <span className="font-medium text-ink sm:text-center">{row.us}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export function useCompareHeadlineParts() {
  const { comparison, sections } = useSiteCopy();
  return (() => {
    const title = sections.compare.title ?? comparison.title;
    const accent = sections.compare.titleAccent ?? comparison.titleAccent ?? "";
    const accentLine2 =
      sections.compare.titleAccentLine2 ?? comparison.titleAccentLine2 ?? "";
    if (accent || accentLine2) {
      return [title, accent, accentLine2] as const;
    }
    const parts = comparison.title.split(/\s+when\s+/i);
    if (parts.length >= 2) {
      return [parts[0], `when ${parts.slice(1).join(" when ")}`, ""] as const;
    }
    return [comparison.title, "", ""] as const;
  })();
}

/** Pricing hero — two ink lines, optional muted third line. */
export function pricingHeadlineMaskLines(
  title: string,
  accent: string,
  accentLine2?: string,
): (string | ReactNode)[] {
  const lines: (string | ReactNode)[] = [title, accent];
  if (accentLine2?.trim()) {
    lines.push(
      <span key="pricing-accent-2" className="text-ink-muted">
        {accentLine2}
      </span>,
    );
  }
  return lines;
}

export function compareHeadlineMaskLines(
  title: string,
  accent: string,
  accentLine2: string,
): (string | ReactNode)[] {
  const lines: (string | ReactNode)[] = [title];
  if (accent) {
    lines.push(
      <span key="accent-1" className="text-ink-muted">
        {accent}
      </span>,
    );
  }
  if (accentLine2) {
    lines.push(
      <span key="accent-2" className="text-ink-muted">
        {accentLine2}
      </span>,
    );
  }
  return lines;
}

export function CompareHeadlineShadowLine({ children }: { children: ReactNode }) {
  return (
    <span className="site-compare-headline-shadow block leading-[0.92] tracking-[-0.045em]">{children}</span>
  );
}
