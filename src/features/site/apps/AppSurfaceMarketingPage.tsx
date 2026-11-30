"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { AppSurfaceSlug } from "@/features/site/apps/app-surface-slug";
import { AppSurfaceCTA } from "@/features/site/apps/AppSurfaceCTA";
import { AppSurfaceFAQ } from "@/features/site/apps/AppSurfaceFAQ";
import { AppSurfaceFeaturesSection } from "@/features/site/apps/AppSurfaceFeaturesSection";
import { AppSurfaceHowItWorks } from "@/features/site/apps/AppSurfaceHowItWorks";
import { AppSurfaceMarketingHero } from "@/features/site/apps/AppSurfaceMarketingHero";
import { AppSurfaceWhyChoose } from "@/features/site/apps/AppSurfaceWhyChoose";
import { Footer } from "@/features/site/components/Footer";
import { SiteExtensionSurface } from "@/features/site/components/SiteExtensionSurface";
import { LiquidEdge } from "@/features/site/components/ui/LiquidEdge";
import { clamp, motionStore, PHONE_QUERY } from "@/features/site/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const LEAD = 0.38;

type Props = { slug: AppSurfaceSlug };

/** Marketing pages at `/workflows` and `/collab` — layout mirrors Extension. */
export default function AppSurfaceMarketingPage({ slug }: Props) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const curtainProgress = useRef(0);

  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway) return;

    const mqPhone = window.matchMedia(PHONE_QUERY);
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const immersiveActive = () => !mqReduced.matches && !mqPhone.matches;

    let ctx: gsap.Context | null = null;
    let refreshRaf = 0;

    const bind = () => {
      ctx?.revert();
      ctx = null;
      window.cancelAnimationFrame(refreshRaf);
      if (!immersiveActive()) {
        motionStore.heroProgress = 0;
        return;
      }

      const hero = runway.querySelector<HTMLElement>("#hero");
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: runway,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.55,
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

        tl.to("[data-hero-title]", { y: -28, opacity: 0, duration: 0.45 }, 0.12)
          .to("[data-hero-copy]", { y: -20, opacity: 0, duration: 0.35 }, 0.1)
          .to("[data-hero-handoff]", { opacity: 1, y: 0, duration: 0.35 }, 0.2)
          .to("[data-hero-visual]", { y: -32, opacity: 0.5, duration: 0.55 }, 0.35)
          .to("[data-hero-veil]", { opacity: 0.12, duration: 0.4 }, 0.45);
      }, runway);

      ScrollTrigger.sort();
      refreshRaf = requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    bind();
    mqPhone.addEventListener("change", bind);
    mqReduced.addEventListener("change", bind);
    return () => {
      mqPhone.removeEventListener("change", bind);
      mqReduced.removeEventListener("change", bind);
      window.cancelAnimationFrame(refreshRaf);
      ctx?.revert();
      motionStore.heroProgress = 0;
    };
  }, []);

  return (
    <main className="site-main relative w-full min-w-0 overflow-x-clip">
      <div ref={runwayRef} className="site-extension-runway relative">
        <div className="site-sticky-hero-shell z-0 w-full">
          <AppSurfaceMarketingHero slug={slug} />
        </div>
      </div>

      <div className="site-extension-runway-follow relative z-10 bg-paper">
        <div className="site-extension-runway-curtain pointer-events-none relative" aria-hidden>
          <div
            ref={bandRef}
            className="absolute inset-x-0 bottom-full h-[36vh] opacity-0"
            style={{ background: "linear-gradient(to top, rgba(5,7,11,0.7), transparent)" }}
          />
          <LiquidEdge color="var(--paper)" progressRef={curtainProgress} className="h-[16vh]" seed={0.62} />
        </div>
        <SiteExtensionSurface>
          <AppSurfaceWhyChoose slug={slug} />
          <AppSurfaceFeaturesSection slug={slug} />
          <AppSurfaceHowItWorks slug={slug} />
          <AppSurfaceFAQ slug={slug} />
          <AppSurfaceCTA slug={slug} />
        </SiteExtensionSurface>
        <Footer />
      </div>
    </main>
  );
}