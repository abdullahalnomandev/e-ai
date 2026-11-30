"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroSection } from "@/features/site/components/HeroSection";
import { SystemsStrip } from "@/features/site/components/SystemsStrip";
import { LiquidEdge } from "@/features/site/components/ui/LiquidEdge";
import { preloadHeroLogoBundle } from "@/features/site/components/3d/preloadHeroLogo";
import { scheduleIdleWork } from "@/features/site/lib/scheduleIdleWork";
import { clamp, isPhone, motionStore, PHONE_QUERY } from "@/features/site/lib/motion";

const FeaturesGridSection = dynamic(() =>
  import("@/features/site/components/FeaturesGridSection").then((m) => ({ default: m.FeaturesGridSection }))
);
const ServicesSection = dynamic(() =>
  import("@/features/site/components/ServicesSection").then((m) => ({ default: m.ServicesSection }))
);
const WhyEurySection = dynamic(() =>
  import("@/features/site/components/WhyEurySection").then((m) => ({ default: m.WhyEurySection }))
);
const EuryDesktopSection = dynamic(() =>
  import("@/features/site/components/EuryDesktopSection").then((m) => ({
    default: m.EuryDesktopSection,
  }))
);
const VscodeExtensionSection = dynamic(() =>
  import("@/features/site/components/VscodeExtensionSection").then((m) => ({
    default: m.VscodeExtensionSection,
  }))
);
const ModelsGallerySection = dynamic(() =>
  import("@/features/site/components/ModelsGallerySection").then((m) => ({
    default: m.ModelsGallerySection,
  }))
);
const PricingSection = dynamic(() =>
  import("@/features/site/components/PricingSection").then((m) => ({ default: m.PricingSection }))
);
const WorkSection = dynamic(() =>
  import("@/features/site/components/WorkSection").then((m) => ({ default: m.WorkSection }))
);
const ProcessSection = dynamic(() =>
  import("@/features/site/components/ProcessSection").then((m) => ({ default: m.ProcessSection }))
);
const CompareSection = dynamic(() =>
  import("@/features/site/components/CompareSection").then((m) => ({ default: m.CompareSection }))
);
const FaqSection = dynamic(() =>
  import("@/features/site/components/FaqSection").then((m) => ({ default: m.FaqSection }))
);
const AboutSection = dynamic(() =>
  import("@/features/site/components/AboutSection").then((m) => ({ default: m.AboutSection }))
);
const CtaBand = dynamic(() =>
  import("@/features/site/components/CtaBand").then((m) => ({ default: m.CtaBand }))
);
const Footer = dynamic(() =>
  import("@/features/site/components/Footer").then((m) => ({ default: m.Footer }))
);

gsap.registerPlugin(ScrollTrigger);

/** Share of the runway spent transforming the hero before the surface appears. */
const LEAD = 0.29;

export default function MarketingHome() {
  /** Pinned hero + scrub fade — desktop only; on phones the hero scrolls away normally. */
  const [immersiveHero, setImmersiveHero] = useState(
    () => typeof window !== "undefined" && !motionStore.reduced && !isPhone(),
  );
  const runwayRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const curtainProgress = useRef(0);

  useEffect(() => {
    const sync = () => setImmersiveHero(!motionStore.reduced && !isPhone());
    sync();
    const mq = window.matchMedia(PHONE_QUERY);
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (motionStore.reduced || isPhone()) return;
    scheduleIdleWork(() => {
      void preloadHeroLogoBundle();
    });
  }, []);

  useEffect(() => {
    const runway = runwayRef.current;
    if (!immersiveHero || !runway) return;
    const hero = runway.querySelector<HTMLElement>("#hero");

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress;
            motionStore.heroProgress = p;
            const c = clamp((p - LEAD) / (1 - LEAD), 0, 1);
            curtainProgress.current = c;
            hero?.style.setProperty("--hp", clamp(p / LEAD, 0, 1).toFixed(3));
            if (bandRef.current) bandRef.current.style.opacity = String(Math.sin(c * Math.PI));
          },
        },
      });

      tl.to("[data-hero-title]", { scale: 0.86, y: -70, duration: 0.55 }, 0)
        .to("[data-hero-title]", { opacity: 0.15, duration: 0.4 }, 0.35)
        .to("[data-hero-copy]", { y: -36, opacity: 0, duration: 0.3 }, 0)
        .to("[data-hero-visual]", { scale: 0.78, y: 90, duration: 1 }, 0)
        .to(
          "[data-hero-scene]",
          { filter: "blur(8px) brightness(0.55)", scale: 0.94, duration: 0.75 },
          0.25
        )
        .to("[data-hero-veil]", { opacity: 0.55, duration: 0.6 }, 0.4);
    }, runway);

    ScrollTrigger.sort();
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      window.clearTimeout(t);
      ctx.revert();
      motionStore.heroProgress = 0;
    };
  }, [immersiveHero]);

  return (
    <main className="site-main relative w-full min-w-0 overflow-x-clip">
      <div ref={runwayRef} className={immersiveHero ? "relative h-[240vh]" : "relative"}>
        <div
          className={
            immersiveHero
              ? "site-sticky-hero-shell sticky top-0 z-0 w-full"
              : "site-sticky-hero-shell relative w-full min-h-[100dvh]"
          }
        >
          <HeroSection />
        </div>
      </div>

      <div className={`relative z-10 bg-paper ${immersiveHero ? "-mt-[100vh]" : ""}`}>
        {immersiveHero && (
          <>
            {/* Band where the old scene smears as the new surface pushes through it. */}
            <div
              ref={bandRef}
              className="pointer-events-none absolute inset-x-0 bottom-full h-[36vh] opacity-0"
              style={{ background: "linear-gradient(to top, rgba(5,7,11,0.7), transparent)" }}
              aria-hidden
            />
            <LiquidEdge color="var(--paper)" progressRef={curtainProgress} className="h-[16vh]" seed={0.6} />
          </>
        )}
        <FeaturesGridSection />
        <ServicesSection />
        <SystemsStrip />
        <WhyEurySection />
        <EuryDesktopSection />
        <VscodeExtensionSection />
        <ModelsGallerySection />
        <PricingSection />
        <WorkSection />
        <ProcessSection />
        <CompareSection />
        <FaqSection />
        <AboutSection />
        <CtaBand />
        <Footer />
      </div>
    </main>
  );
}
