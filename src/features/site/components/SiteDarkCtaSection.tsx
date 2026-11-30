"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LiquidEdge } from "@/features/site/components/ui/LiquidEdge";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { hasFinePointer, isPhone, motionStore } from "@/features/site/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const Hero3D = dynamic(() => import("@/features/site/components/3d/Hero3D").then((m) => m.Hero3D), {
  ssr: false,
  loading: () => null,
});

export type SiteDarkCtaSectionProps = {
  id: string;
  kicker: string;
  headlineLines: ReactNode[];
  description: string;
  children: ReactNode;
  footer?: ReactNode;
  /** Top organic edge into the dark band (e.g. after a light FAQ). */
  showLiquidEdge?: boolean;
  trackCtaProgress?: boolean;
};

export function SiteDarkCtaSection({
  id,
  kicker,
  headlineLines,
  description,
  children,
  footer,
  showLiquidEdge = true,
  trackCtaProgress = true,
}: SiteDarkCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(motionStore.reduced);
    const section = sectionRef.current;
    if (!section) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting && !isPhone() && !motionStore.reduced) setNear(true);
      },
      { rootMargin: "300px" }
    );
    io.observe(section);

    const ctx = gsap.context(() => {
      if (trackCtaProgress) {
        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "center center",
          onUpdate: (self) => {
            motionStore.ctaProgress = self.progress;
          },
        });
      }
      if (motionStore.reduced) return;
      gsap.fromTo(
        "[data-cta-glow]",
        { opacity: 0.2, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "center center", scrub: 0.6 },
        }
      );
      gsap.fromTo(
        "[data-cta-sphere]",
        { yPercent: 18, scale: 0.85 },
        {
          yPercent: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "center center", scrub: 0.8 },
        }
      );
    }, section);

    return () => {
      io.disconnect();
      ctx.revert();
      if (trackCtaProgress) motionStore.ctaProgress = 0;
    };
  }, [trackCtaProgress]);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!hasFinePointer() || motionStore.reduced) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      data-nav-theme="dark"
      data-scroll-inset="center"
      onPointerMove={onPointerMove}
      className="relative scroll-mt-20 bg-dark text-dark-text"
      style={{ ["--mx" as string]: "50%", ["--my" as string]: "50%" }}
    >
      {showLiquidEdge ? <LiquidEdge color="var(--dark)" seed={5.2} /> : null}
      <div className="relative flex min-h-[100svh] items-center overflow-hidden py-28 md:py-36">
        <div
          data-cta-glow
          className="site-ambient pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(50% 45% at 50% 55%, rgba(49,91,255,0.18), transparent 70%)" }}
          aria-hidden
        />
        <div
          className="site-ambient pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(480px circle at var(--mx) var(--my), rgba(120,145,255,0.09), transparent 65%)",
          }}
          aria-hidden
        />
        <div
          className="dot-grid pointer-events-none absolute inset-0 opacity-50"
          style={{
            WebkitMaskImage: "radial-gradient(ellipse 50% 45% at 50% 55%, #000 10%, transparent 72%)",
            maskImage: "radial-gradient(ellipse 50% 45% at 50% 55%, #000 10%, transparent 72%)",
          }}
          aria-hidden
        />

        <div
          className="hide-on-phone pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(110vw,720px)] -translate-x-1/2 -translate-y-1/2 opacity-60"
          aria-hidden
        >
          <div data-cta-sphere className="relative h-full w-full">
            {near && !reduced ? (
              <Hero3D source="cta" visible={visible} onSceneReady={() => undefined} />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Image src="/eury-logo.png" alt="" width={506} height={506} className="w-[50%] opacity-65" />
              </div>
            )}
          </div>
        </div>

        <div className="container-site relative z-10 text-center">
          <Reveal kind="blur">
            <p className="label-mono mb-8 inline-flex items-center gap-3 text-dark-muted">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden />
              {kicker}
            </p>
          </Reveal>
          <MaskLines
            className="heading mx-auto text-[48px] leading-[0.94] tracking-[-0.05em] sm:text-[72px] md:text-[104px] lg:text-[128px]"
            lines={headlineLines}
          />
          <Reveal kind="rise" delay={0.2}>
            <p className="mx-auto mt-8 max-w-md text-[17px] text-dark-muted md:text-[18px]">{description}</p>
          </Reveal>
          <Reveal kind="depth" delay={0.3} className="mt-12 flex flex-col items-center gap-6">
            {children}
            {footer}
          </Reveal>
        </div>
        <div className="grain" aria-hidden />
      </div>
    </section>
  );
}
