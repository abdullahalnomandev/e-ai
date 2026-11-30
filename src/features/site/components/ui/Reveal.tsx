"use client";

import { createElement, type ElementType, type ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionStore } from "@/features/site/lib/motion";
import { useLocale } from "@/shared/components/LocaleProvider";

gsap.registerPlugin(ScrollTrigger);

const MASK_WRAP_EN = "mask-line-wrap block overflow-hidden pb-[0.1em] -mb-[0.1em]";
const MASK_WRAP_BN = "mask-line-wrap mask-line-wrap--bn block overflow-hidden";

type MaskLinesProps = {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  /** Outer line clip wrapper — Lunox section titles use tight pb/mb, not `.mask-line` matra padding. */
  lineWrapClassName?: string;
  delay?: number;
  /** "scroll" waits for the viewport, "mount" plays immediately. */
  trigger?: "scroll" | "mount";
};

/** Lines rise out of their own masks — the heading appears to be cut from the page. */
export function MaskLines({
  lines,
  as: Tag = "h2",
  className = "",
  lineClassName = "",
  lineWrapClassName = MASK_WRAP_EN,
  delay = 0,
  trigger = "scroll",
}: MaskLinesProps) {
  const ref = useRef<HTMLElement>(null);
  const locale = useLocale();
  const wrapClass =
    locale === "bn"
      ? lineWrapClassName.includes("mask-line-wrap--bn")
        ? lineWrapClassName
        : lineWrapClassName === MASK_WRAP_EN || lineWrapClassName.includes("-mb-[0.1em]")
          ? MASK_WRAP_BN
          : `${lineWrapClassName} mask-line-wrap--bn`.replace(/\s*-mb-\[[^\]]+\]/g, "")
      : lineWrapClassName;

  useEffect(() => {
    const el = ref.current;
    if (!el || motionStore.reduced) return;
    const inner = el.querySelectorAll("[data-line]");
    const bengali = locale === "bn";
    const ctx = gsap.context(() => {
      gsap.from(inner, {
        yPercent: bengali ? 110 : 112,
        rotate: bengali ? 0 : 2,
        duration: 1.05,
        ease: "expo.out",
        stagger: 0.09,
        delay,
        clearProps: "transform",
        transformOrigin: "0% 100%",
        scrollTrigger:
          trigger === "scroll" ? { trigger: el, start: "top 88%", once: true } : undefined,
      });
    }, el);
    return () => ctx.revert();
  }, [delay, trigger, locale]);

  return createElement(
    Tag,
    { ref, className },
    lines.map((line, i) => (
      <span key={i} className={wrapClass}>
        <span data-line className={`block origin-left ${lineClassName}`}>
          {line}
        </span>
      </span>
    )),
  );
}

type RevealKind = "rise" | "blur" | "clip" | "drift" | "depth";

const FROM: Record<RevealKind, gsap.TweenVars> = {
  rise: { y: 36, opacity: 0 },
  blur: { filter: "blur(16px)", opacity: 0, scale: 1.04 },
  clip: { clipPath: "inset(0% 0% 100% 0%)" },
  drift: { x: -56, opacity: 0 },
  depth: { scale: 0.9, opacity: 0, rotateX: 10, transformPerspective: 900 },
};

type RevealProps = {
  children: ReactNode;
  kind?: RevealKind;
  className?: string;
  delay?: number;
  /** Animate direct children one after another instead of the wrapper. */
  stagger?: number;
  start?: string;
  /** When true, plays on mount instead of waiting for scroll. */
  mount?: boolean;
};

export function Reveal({
  children,
  kind = "rise",
  className = "",
  delay = 0,
  stagger,
  start = "top 88%",
  mount = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || motionStore.reduced) return;
    const targets = stagger !== undefined ? Array.from(el.children) : el;
    const ctx = gsap.context(() => {
      gsap.from(targets, {
        ...FROM[kind],
        duration: kind === "clip" ? 1.2 : 0.95,
        ease: "expo.out",
        delay,
        stagger: stagger ?? 0,
        clearProps: "filter,clipPath,transform,opacity",
        scrollTrigger: mount ? undefined : { trigger: el, start, once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [delay, kind, mount, stagger, start]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
