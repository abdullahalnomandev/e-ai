"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import {
  displayMarketingMoneyAmount,
  formatDisplayNumber,
} from "@/shared/lib/format-display-number";

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
}: {
  value: string;
  suffix?: string;
  prefix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!isInView) return;

    const numericMatch = value.match(/[\d.]+/);
    if (!numericMatch) {
      setDisplay(value);
      return;
    }

    const target = parseFloat(numericMatch[0]);
    const prefixPart = value.slice(0, value.indexOf(numericMatch[0]));
    const suffixPart = value.slice(
      value.indexOf(numericMatch[0]) + numericMatch[0].length
    );

    const duration = 2000;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      if (Number.isInteger(target)) {
        setDisplay(`${prefixPart}${Math.round(current)}${suffixPart}`);
      } else {
        setDisplay(`${prefixPart}${current.toFixed(1)}${suffixPart}`);
      }

      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function AnimatedPrice({
  price,
  currency = "$",
  locale = "en",
}: {
  price: number;
  currency?: string;
  locale?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const amount = displayMarketingMoneyAmount(price, currency);
  const [display, setDisplay] = useState(amount);

  useEffect(() => {
    if (!isInView) {
      setDisplay(amount);
      return;
    }

    const duration = 1500;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(amount * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [isInView, amount]);

  return (
    <span ref={ref} className="tabular-nums">
      {currency}
      {formatDisplayNumber(display, locale)}
    </span>
  );
}

/** Counts up/down when `price` changes (seat totals, steppers). */
export function SmoothPrice({
  price,
  currency = "$",
  locale = "en",
}: {
  price: number;
  currency?: string;
  locale?: string;
}) {
  const amount = displayMarketingMoneyAmount(price, currency);
  const [display, setDisplay] = useState(amount);
  const fromRef = useRef(amount);

  useEffect(() => {
    const from = fromRef.current;
    const to = amount;
    if (from === to) return;

    const duration = 420;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(from + (to - from) * eased);
      setDisplay(next);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        fromRef.current = to;
      }
    };

    requestAnimationFrame(tick);
  }, [amount]);

  return (
    <span className="tabular-nums">
      {currency}
      {formatDisplayNumber(display, locale)}
    </span>
  );
}
