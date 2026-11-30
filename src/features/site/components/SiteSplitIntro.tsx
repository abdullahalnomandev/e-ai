"use client";

import type { ReactNode } from "react";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";

type SiteSplitIntroProps = {
  label: string;
  lines: ReactNode[];
  description?: string;
  footer?: ReactNode;
  footerClassName?: string;
  className?: string;
};

export function SiteSplitIntro({
  label,
  lines,
  description,
  footer,
  footerClassName = "mt-6 md:mt-7",
  className = "",
}: SiteSplitIntroProps) {
  return (
    <div className={`min-w-0 max-w-full lg:col-span-5 lg:self-start lg:sticky lg:top-28 ${className}`.trim()}>
      <Reveal kind="drift">
        <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
          <span className="h-px w-8 bg-accent" aria-hidden />
          {label}
        </p>
      </Reveal>
      <MaskLines
        className="heading text-[40px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[52px] sm:leading-[1.04] md:text-[64px] md:leading-[1.05]"
        lines={lines}
      />
      {description ? (
        <Reveal kind="blur" delay={0.1} className="mt-6 max-w-md">
          <p className="text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{description}</p>
        </Reveal>
      ) : null}
      {footer ? (
        <Reveal kind="rise" delay={0.16} className={footerClassName}>
          {footer}
        </Reveal>
      ) : null}
    </div>
  );
}
