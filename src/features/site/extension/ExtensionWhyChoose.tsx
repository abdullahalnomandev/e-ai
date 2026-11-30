"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers, MessageSquare, Plug, Sparkles, Users } from "lucide-react";
import { useContent } from "@/shared/components/LocaleProvider";
import { SectionHeaderSplit } from "@/shared/components/ui/SectionHeaderSplit";
import { EuryBentoCard } from "@/features/site/components/ui/EuryBentoCard";
import { motionStore } from "@/features/site/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const icons = [Users, MessageSquare, Sparkles, Layers, Plug];

const EXT_SNIPPETS: [string, string][] = [
  ["eury.signIn()", "credits · history · hub.eury.ai"],
  ["sidebar.chat({ model: \"Claude\" })", "multi-model in your editor"],
  ["context.openFile(\"auth.service.ts\")", "no browser tab juggling"],
  ["/* your theme & extensions */", "setup stays exactly yours"],
];

export function ExtensionWhyChoose() {
  const { vscodeExtensionPage } = useContent();
  const { whyChoose } = vscodeExtensionPage;
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid || motionStore.reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(grid.querySelectorAll("[data-bento]"), {
        y: 40,
        opacity: 0,
        scale: 0.98,
        duration: 0.75,
        ease: "expo.out",
        stagger: 0.09,
        scrollTrigger: {
          trigger: grid,
          start: "top 88%",
          once: true,
        },
        clearProps: "transform,opacity",
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why"
      data-nav-theme="light"
      className="relative scroll-mt-[var(--site-nav-clearance)] overflow-x-clip bg-paper pb-24 pt-10 md:pb-36 md:pt-14 lg:pt-16"
    >
      <div
        className="site-ambient pointer-events-none absolute inset-0 opacity-50"
        aria-hidden
        style={{
          background:
            "radial-gradient(50% 40% at 15% 20%, rgba(49,91,255,0.1), transparent 65%), radial-gradient(45% 35% at 85% 75%, rgba(45,106,79,0.08), transparent 60%)",
        }}
      />
      <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-35" aria-hidden />

      <div className="container-site relative">
        <SectionHeaderSplit
          label={whyChoose.label}
          title={
            <>
              {whyChoose.title}
              <span className="gradient-text-purple mt-1 block leading-[1.35]">{whyChoose.titleAccent}</span>
            </>
          }
          subtitle={whyChoose.subtitle}
          illustration="whyChoose"
          imageOn="left"
        />

        <div ref={gridRef} className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {whyChoose.items.map((item, i) => {
            const Icon = icons[i % icons.length];
            const wide = "wide" in item && item.wide;
            const span = wide ? "lg:col-span-3" : "lg:col-span-2";
            const snippet = EXT_SNIPPETS[i % EXT_SNIPPETS.length];

            return (
              <div key={item.title} data-bento className={span}>
                <EuryBentoCard as="div" className="h-full p-7">
                  <div className="relative mb-5 inline-flex w-fit rounded-xl border border-light-border bg-paper-2/90 p-3 text-accent transition-transform duration-300 group-hover:scale-110 group-hover:border-accent/30">
                    <Icon size={22} strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3 className="relative mb-2 text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="relative text-sm leading-relaxed text-ink-muted">{item.description}</p>

                  {wide ? (
                    <div className="relative mt-6 rounded-xl border border-light-border bg-ink/[0.04] p-4 font-mono text-[11px] leading-relaxed text-ink-muted">
                      <p className="text-accent/90">{snippet[0]}</p>
                      <p className="mt-2 text-[10px] text-accent">{snippet[1]}</p>
                    </div>
                  ) : null}
                </EuryBentoCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
