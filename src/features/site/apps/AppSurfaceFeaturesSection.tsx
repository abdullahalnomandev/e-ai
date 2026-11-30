"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Check } from "lucide-react";
import type { AppSurfaceSlug } from "@/features/site/apps/app-surface-slug";
import { appSurfacePageKey } from "@/features/site/apps/app-surface-slug";
import { appSurfaceMacWindow } from "@/features/site/apps/app-surface-mac-window";
import { AppSurfaceMarketingPreviewChrome } from "@/features/site/apps/AppSurfaceMarketingPreviewChrome";
import { AppSurfaceScenePreview } from "@/features/site/apps/AppSurfaceScenePreview";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { PillButton } from "@/features/site/components/ui/Button";
import { motionStore } from "@/features/site/lib/motion";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";

gsap.registerPlugin(ScrollTrigger);

export function AppSurfaceFeaturesSection({ slug }: { slug: AppSurfaceSlug }) {
  const mac = appSurfaceMacWindow(slug);
  const m = useContent();
  const page = m[appSurfacePageKey(slug)];
  const { featuresSection, features, companionCta, companionHref, hero } = page;
  const localizedPath = useLocalizedPath();
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previewColRef = useRef<HTMLDivElement>(null);
  const labelLineRef = useRef<HTMLSpanElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    const previewCol = previewColRef.current;
    const labelLine = labelLineRef.current;
    const cta = ctaRef.current;
    if (!section || motionStore.reduced) return;

    const ctx = gsap.context(() => {
      if (labelLine) {
        gsap.from(labelLine, {
          scaleX: 0,
          duration: 0.9,
          ease: "expo.out",
          transformOrigin: "left center",
          scrollTrigger: { trigger: section, start: "top 82%", once: true },
          clearProps: "transform",
        });
      }

      if (list) {
        const rows = list.querySelectorAll("[data-feature-row]");
        gsap.from(rows, {
          x: -28,
          y: 18,
          z: -48,
          rotateX: 8,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.1,
          transformPerspective: 900,
          scrollTrigger: { trigger: list, start: "top 86%", once: true },
          clearProps: "transform,opacity",
        });
      }

      if (cta) {
        gsap.from(cta, {
          y: 20,
          opacity: 0,
          scale: 0.98,
          duration: 0.75,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: cta, start: "top 92%", once: true },
          clearProps: "transform,opacity",
        });
      }

      if (previewCol) {
        gsap.from(previewCol, {
          x: 56,
          opacity: 0,
          rotateY: -14,
          rotateX: 6,
          z: -80,
          duration: 1.25,
          ease: "power3.out",
          transformPerspective: 1400,
          scrollTrigger: { trigger: previewCol, start: "top 84%", once: true },
          clearProps: "transform,opacity",
        });

        gsap.to(previewCol, {
          y: -22,
          rotateX: 4,
          ease: "none",
          transformPerspective: 1400,
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.35,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features"
      data-nav-theme="light"
      className="relative scroll-mt-20 overflow-x-clip bg-paper-2 pb-20 pt-12 md:pb-28 md:pt-16"
    >
      <div
        className="site-ambient pointer-events-none absolute inset-0 opacity-45"
        aria-hidden
        style={{
          background:
            "radial-gradient(45% 38% at 88% 18%, rgba(49,91,255,0.1), transparent 62%), radial-gradient(40% 35% at 8% 80%, rgba(45,106,79,0.07), transparent 58%)",
        }}
      />
      <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-28" aria-hidden />

      <div className="container-site relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-14">
          <div className="flex flex-col">
            <Reveal kind="drift">
              <p className="label-mono mb-4 flex items-center gap-3 text-accent">
                <span ref={labelLineRef} className="h-px w-8 origin-left bg-accent" aria-hidden />
                {featuresSection.label}
              </p>
            </Reveal>
            <MaskLines
              className="heading text-[32px] leading-[1.08] tracking-[-0.04em] text-ink sm:text-[40px] md:text-[44px]"
              lines={[
                featuresSection.title,
                <span key="accent" className="text-ink-muted">
                  {featuresSection.titleAccent}
                </span>,
              ]}
            />
            <Reveal kind="blur" delay={0.06} className="mt-4 max-w-lg">
              <p className="text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{featuresSection.subtitle}</p>
            </Reveal>

            <div ref={listRef} className="mt-8 space-y-3">
              {features.map((item) => (
                <div
                  key={item}
                  data-feature-row
                  className="group flex gap-3 rounded-xl border border-light-border bg-paper px-4 py-3.5 text-[15px] text-ink hover:border-accent/30 hover:shadow-[0_16px_36px_-18px_rgba(49,91,255,0.4)]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:scale-125 group-hover:rotate-3"
                    aria-hidden
                  />
                  {item}
                </div>
              ))}
            </div>

            <div ref={ctaRef} className="mt-8">
              <PillButton href={localizedPath("/login")} label={hero.primaryCta} tone="solid" size="md" />
            </div>
          </div>

          <div
            ref={previewColRef}
            className="extension-features-preview-col flex h-full min-h-0 flex-col justify-start lg:justify-end"
          >
            <AppSurfaceMarketingPreviewChrome tone="section" windowTitle={mac.title} windowUrl={mac.url}>
              <AppSurfaceScenePreview slug={slug} where="feature" className="h-full min-h-0" />
            </AppSurfaceMarketingPreviewChrome>
          </div>
        </div>

        <Reveal kind="clip" delay={0.04} className="mt-12 lg:mt-14">
          <div className="flex flex-col gap-3 rounded-2xl border border-light-border bg-paper px-6 py-5 transition-[box-shadow,border-color] duration-300 hover:border-accent/20 hover:shadow-[0_16px_40px_-28px_rgba(49,91,255,0.28)] md:flex-row md:items-center md:justify-between md:gap-6 md:px-8 md:py-6">
            <p className="text-[15px] leading-relaxed text-ink md:text-[16px]">{featuresSection.callout}</p>
            <Link
              href={localizedPath(companionHref)}
              className="shrink-0 text-[14px] font-semibold text-accent underline-offset-4 transition-[transform,opacity] duration-300 hover:translate-x-0.5 hover:underline"
            >
              {companionCta} →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}