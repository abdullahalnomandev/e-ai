"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotion } from "@/shared/hooks/useReducedMotion";
import { useThemedIllustration } from "@/shared/hooks/useThemedIllustration";
import { SectionReveal } from "./SectionReveal";
import type { SectionIllustrationKey } from "@/shared/lib/section-illustrations";
import { SECTION_ILLUSTRATIONS } from "@/shared/lib/section-illustrations";

type SectionHeaderSplitProps = {
  label: string;
  title: ReactNode;
  subtitle?: string;
  illustration: SectionIllustrationKey;
  imageOn?: "left" | "right";
  className?: string;
};

export function IllustrationPanel({
  src,
  fromLeft,
  size = "default",
}: {
  src: string;
  fromLeft?: boolean;
  size?: "default" | "medium" | "large";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  const reduced = useReducedMotion();
  const svgMarkup = useThemedIllustration(src);
  const xOffset = fromLeft ? -48 : 48;

  const sizeClass =
    size === "large"
      ? "max-w-[360px] sm:max-w-[440px] lg:max-w-none"
      : size === "medium"
        ? "max-w-[240px] sm:max-w-[280px] lg:max-w-[300px]"
        : "max-w-[280px] sm:max-w-[300px] lg:max-w-[340px]";

  return (
    <div
      ref={ref}
      className={`relative w-full ${sizeClass} ${
        fromLeft ? "mx-auto lg:mr-auto lg:ml-0" : "mx-auto lg:ml-auto lg:mr-0"
      }`}
    >
      <div className="pointer-events-none absolute inset-8 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute right-4 top-6 h-20 w-20 rounded-full bg-accent-orange/10 blur-2xl" />
      <motion.div
        className="relative w-full"
        initial={
          reduced
            ? { opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }
            : { opacity: 0, x: xOffset, scale: 0.94, filter: "blur(12px)" }
        }
        animate={
          inView
            ? { opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }
            : { opacity: 0, x: xOffset, scale: 0.94, filter: "blur(12px)" }
        }
        transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        >
          {svgMarkup ? (
            <div
              className="themed-illustration [&>svg]:h-auto [&>svg]:w-full"
              dangerouslySetInnerHTML={{ __html: svgMarkup }}
            />
          ) : (
            <div className="aspect-square w-full" aria-hidden />
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}

export function SectionHeaderSplit({
  label,
  title,
  subtitle,
  illustration,
  imageOn = "right",
  className = "",
}: SectionHeaderSplitProps) {
  const src = SECTION_ILLUSTRATIONS[illustration];

  const text = (
    <SectionReveal className="flex flex-col justify-center">
      <p className="label-accent label-accent-shimmer mb-4">{label}</p>
      <h2 className="text-4xl font-bold tracking-tight md:text-5xl lg:max-w-lg">{title}</h2>
      {subtitle ? <p className="mt-4 text-lg text-muted lg:max-w-lg">{subtitle}</p> : null}
    </SectionReveal>
  );

  const image = <IllustrationPanel src={src} fromLeft={imageOn === "left"} />;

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
