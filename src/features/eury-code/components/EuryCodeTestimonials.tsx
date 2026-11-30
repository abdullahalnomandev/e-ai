"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useContent } from "@/shared/components/LocaleProvider";
import { FadeIn } from "@/shared/components/ui/FadeIn";
import { FloatingOrbs } from "@/shared/components/ui/FloatingOrbs";
import { SectionHeaderSplit } from "@/shared/components/ui/SectionHeaderSplit";
import { EuryCodeMarketingHeader } from "@/features/site/eury-code/EuryCodeMarketingHeader";

export function EuryCodeTestimonials({ siteHeaders = false }: { siteHeaders?: boolean }) {
  const { euryCode } = useContent();
  const { testimonials } = euryCode;
  const [current, setCurrent] = useState(0);

  const next = useCallback(
    () => setCurrent((c) => (c === testimonials.items.length - 1 ? 0 : c + 1)),
    [testimonials.items.length],
  );

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.items.length - 1 : c - 1));

  return (
    <section
      id="testimonials"
      className={`relative overflow-hidden ${siteHeaders ? "py-8 md:py-11" : "py-10 md:py-24"}`}
    >
      <FloatingOrbs />
      <div className="relative mx-auto max-w-7xl px-6">
        {siteHeaders ? (
          <EuryCodeMarketingHeader
            className="eury-testimonials-header"
            label={testimonials.label}
            lines={[
              testimonials.title,
              <span key="accent" className="gradient-text-purple">{testimonials.titleAccent}</span>,
            ]}
            subtitle={testimonials.subtitle}
            illustration="testimonials"
            imageOn="right"
          />
        ) : (
          <SectionHeaderSplit
            label={testimonials.label}
            title={
              <>
                {testimonials.title}{" "}
                <span className="gradient-text-purple">{testimonials.titleAccent}</span>
              </>
            }
            subtitle={testimonials.subtitle}
            illustration="testimonials"
            imageOn="right"
          />
        )}

        <FadeIn
          delay={0.15}
          className={siteHeaders ? "eury-testimonials-body mt-6 md:mt-8" : "mt-16"}
        >
          <div className="relative mx-auto max-w-3xl">
            <div className="card rounded-2xl p-10 md:p-14 -mt-12 bg-red-600">
              <Quote size={32} className="mb-6 text-accent/50" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                >
                  <blockquote className="mb-8 text-xl font-medium leading-relaxed md:text-2xl">
                    &ldquo;{testimonials.items[current].quote}&rdquo;
                  </blockquote>
                  <div>
                    <div className="font-semibold">{testimonials.items[current].name}</div>
                    <div className="text-sm text-muted">{testimonials.items[current].role}</div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prev}
                className="rounded-full border border-theme p-2 transition-all hover:border-accent/30 hover:bg-surface"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="flex gap-2">
                {testimonials.items.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-accent" : "w-2 bg-foreground/20"
                      }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={next}
                className="rounded-full border border-theme p-2 transition-all hover:border-accent/30 hover:bg-surface"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
