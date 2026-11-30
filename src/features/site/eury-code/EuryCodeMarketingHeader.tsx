"use client";

import type { ReactNode } from "react";
import {
  IllustrationPanel,
} from "@/shared/components/ui/SectionHeaderSplit";
import {
  SECTION_ILLUSTRATIONS,
  type SectionIllustrationKey,
} from "@/shared/lib/section-illustrations";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";

type EuryCodeMarketingHeaderProps = {
  label: string;
  lines: ReactNode[];
  subtitle?: string;
  illustration?: SectionIllustrationKey;
  imageOn?: "left" | "right";
  /** Centered stack (no illustration column). */
  centered?: boolean;
  className?: string;
};

const HEADING =
  "heading text-[32px] leading-[1.08] tracking-[-0.04em] text-ink sm:text-[40px] md:text-[48px]";

export function EuryCodeMarketingHeader({
  label,
  lines,
  subtitle,
  illustration,
  imageOn = "right",
  centered,
  className = "",
}: EuryCodeMarketingHeaderProps) {
  const isCentered = centered ?? !illustration;

  const labelRow = (
    <Reveal kind="drift">
      <p
        className={`label-mono mb-4 flex items-center gap-3 text-accent ${isCentered ? "justify-center" : ""
          }`}
      >
        <span className="h-px w-8 shrink-0 bg-accent" aria-hidden />
        {label}
        {isCentered ? <span className="h-px w-8 shrink-0 bg-accent" aria-hidden /> : null}
      </p>
    </Reveal>
  );

  const titleBlock = (
    <MaskLines as="h2" className={`${HEADING} ${isCentered ? "" : "lg:max-w-lg"}`} lines={lines} />
  );

  const subtitleBlock = subtitle ? (
    <Reveal kind="blur" delay={0.1}>
      <p
        className={`mt-4 text-lg text-ink-muted ${isCentered ? "mx-auto max-w-2xl" : "max-w-lg"}`}
      >
        {subtitle}
      </p>
    </Reveal>
  ) : null;

  const text = (
    <div className={isCentered ? "mx-auto min-w-0 max-w-3xl text-center" : "flex min-w-0 max-w-full flex-col justify-center"}>
      {labelRow}
      {titleBlock}
      {subtitleBlock}
    </div>
  );

  if (!illustration) {
    return <div className={className}>{text}</div>;
  }

  const image = (
    <IllustrationPanel src={SECTION_ILLUSTRATIONS[illustration]} fromLeft={imageOn === "left"} />
  );

  return (
    <div
      className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${className}`}
    >
      {imageOn === "left" ? (
        <>
          {image}
          {text}
        </>
      ) : (
        <>
          {text}
          {image}
        </>
      )}
    </div>
  );
}
