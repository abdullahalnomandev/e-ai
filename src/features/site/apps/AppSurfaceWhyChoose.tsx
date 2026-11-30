"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Brain,
  Columns2,
  FileText,
  FolderKanban,
  GitBranch,
  Layers,
  MessageSquare,
  Search,
  Sparkles,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { AppSurfaceSlug } from "@/features/site/apps/app-surface-slug";
import { appSurfacePageKey } from "@/features/site/apps/app-surface-slug";
import { useContent } from "@/shared/components/LocaleProvider";
import { SectionHeaderSplit } from "@/shared/components/ui/SectionHeaderSplit";
import { EuryBentoCard } from "@/features/site/components/ui/EuryBentoCard";
import { motionStore } from "@/features/site/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const ICONS: Record<AppSurfaceSlug, LucideIcon[]> = {
  workflows: [Workflow, Zap, GitBranch, Layers, Sparkles],
  collab: [Users, MessageSquare, Layers, Sparkles, Users],
  "eury-ai": [MessageSquare, Sparkles, FileText, Layers, Zap],
  "model-compare": [Columns2, Zap, Sparkles, Layers, Columns2],
  "projects-memory": [FolderKanban, Brain, Search, Layers, Sparkles],
};

const SNIPPETS: Record<AppSurfaceSlug, [string, string][]> = {
  workflows: [
    ["+ Create agentic system", "All agentic systems · hub Apps"],
    ["Data structures", "Templates · Folders · Trash"],
    ["Deploy checklist — Running", "same credits as chat"],
  ],
  collab: [
    ["+ New project", "Projects sidebar · Collab app"],
    ["Release notes.md", "edit with your team"],
    ["Org knowledge", "Teams · per-seat billing"],
  ],
  "eury-ai": [
    ["Switched to GPT-4o · same thread", "history stays in one chat"],
    ["Contract_v3.pdf → Claude Sonnet", "files read in-thread"],
    ["Auto → best model per message", "one subscription · 50+ models"],
  ],
  "model-compare": [
    ["GPT · Claude · Gemini", "one prompt, parallel columns"],
    ["High agreement · tone differs", "see where models align"],
    ["Keep winner → Chat", "same credits as chat"],
  ],
  "projects-memory": [
    ["Instructions: formal tone, cite sources", "applied to every chat"],
    ["Memory on · 4 memories", "carried into new conversations"],
    ["Search this project's chats", "pins · folders · export"],
  ],
};

export function AppSurfaceWhyChoose({ slug }: { slug: AppSurfaceSlug }) {
  const m = useContent();
  const { whyChoose } = m[appSurfacePageKey(slug)];
  const icons = ICONS[slug];
  const snippets = SNIPPETS[slug];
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
            const snippet = snippets[i % snippets.length];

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