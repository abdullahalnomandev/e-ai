"use client";

import { useEffect, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import Image from "next/image";
import {
  ArrowDownRight,
  Brain,
  Building2,
  Check,
  Code,
  Columns3,
  Cpu,
  FileText,
  FolderKanban,
  MessagesSquare,
  Monitor,
  Plug,
  Puzzle,
  ShieldCheck,
  SlidersHorizontal,
  TerminalSquare,
  UserRound,
  UsersRound,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { SiteDarkCtaSection } from "@/features/site/components/SiteDarkCtaSection";
import { Footer } from "@/features/site/components/Footer";
import { PillButton } from "@/features/site/components/ui/Button";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { SiteIconMark, type SiteIconMarkColor } from "@/features/site/components/ui/SiteIconMark";
import { useSiteRoutes } from "@/features/site/hooks/useSiteCopy";
import { bindSiteScrollSpy, scrollSiteToSection } from "@/features/site/lib/sectionSpy";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import type { Messages } from "@/locales/types";

type FeaturesSection = Messages["legalPages"]["features"]["sections"][number];
type FeatureGroup = FeaturesSection["groups"][number];

const GROUP_ICONS: Record<string, LucideIcon> = {
  chat: MessagesSquare,
  compare: Columns3,
  avatars: UserRound,
  projects: FolderKanban,
  memory: Brain,
  docs: FileText,
  org: Building2,
  security: ShieldCheck,
  inference: Cpu,
  code: Code,
  desktop: Monitor,
  customize: SlidersHorizontal,
  extension: Puzzle,
  workflow: Workflow,
  integrations: Plug,
};

const ICON_COLORS: SiteIconMarkColor[] = [0, 1, 2, 3, 4, 5, 6];

const SECTION_ICONS: Record<string, LucideIcon> = {
  product: UsersRound,
  technical: TerminalSquare,
};

function sectionIcon(section: FeaturesSection) {
  return SECTION_ICONS[section.id] ?? UsersRound;
}

/* Presentation-only styles. All classes are prefixed with "fx-" to avoid clashes with global CSS. */
const FX_CSS = `
.fx-progress { display: none; }
@supports (animation-timeline: scroll()) {
  .fx-progress {
    display: block; position: fixed; inset: 0 0 auto 0; height: 2px; z-index: 60;
    background: currentColor; transform-origin: left; pointer-events: none;
    animation: fx-progress linear both; animation-timeline: scroll(root);
  }
}
.fx-grid {
  background-image:
    linear-gradient(to right, rgba(17,19,24,0.06) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(17,19,24,0.06) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(ellipse 75% 65% at 50% 25%, #000 20%, transparent 75%);
  mask-image: radial-gradient(ellipse 75% 65% at 50% 25%, #000 20%, transparent 75%);
  animation: fx-grid 18s linear infinite;
}
.fx-orb {
  position: absolute; border-radius: 9999px; filter: blur(80px); pointer-events: none;
  background: currentColor; animation: fx-orb 14s ease-in-out infinite alternate;
}
.fx-float { animation: fx-float 7s ease-in-out infinite; }
.fx-tilt {
  transform: perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform .35s cubic-bezier(.2,.8,.2,1);
}
.fx-stat { transition: transform .35s ease, box-shadow .35s ease; }
.fx-marquee {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
  mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
}
.fx-marquee__track { display: flex; width: max-content; animation: fx-marquee 40s linear infinite; }
.fx-marquee:hover .fx-marquee__track { animation-play-state: paused; }
.fx-lift { transition: transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s ease; }
.fx-spot, .fx-ring {
  position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 4;
  opacity: 0; transition: opacity .35s ease;
}
.fx-spot {
  background: radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%),
    color-mix(in srgb, currentColor 12%, transparent), transparent 65%);
}
.fx-ring {
  padding: 1.5px;
  background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), currentColor, transparent 70%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
}
.fx-shine {
  position: absolute; top: 0; bottom: 0; left: -60%; width: 40%; z-index: 2; pointer-events: none;
  background: linear-gradient(105deg, transparent, rgba(255,255,255,0.45), transparent);
  transform: skewX(-18deg);
}
.fx-beam { position: relative; overflow: hidden; border-radius: 26px; padding: 1.5px; }
.fx-beam::before {
  content: ""; position: absolute; left: 50%; top: 50%; width: 160%; aspect-ratio: 1;
  background: conic-gradient(from 0deg, transparent 0 70%, currentColor 86%, transparent 100%);
  translate: -50% -50%; animation: fx-spin 6s linear infinite;
}
.fx-chip { animation: fx-float 6s ease-in-out infinite; }
.fx-scroll { scrollbar-width: none; }
.fx-scroll::-webkit-scrollbar { display: none; }
@media (hover: hover) {
  .fx-stat:hover { transform: translateY(-4px); box-shadow: 0 18px 36px -24px rgba(17,19,24,0.35); }
  .fx-lift:hover { transform: translateY(-6px); box-shadow: 0 30px 60px -34px rgba(17,19,24,0.32); }
  .fx-lift:hover .fx-spot, .fx-lift:hover .fx-ring { opacity: 1; }
  .fx-lift:hover .fx-shine { left: 130%; transition: left .9s ease; }
}
@keyframes fx-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes fx-grid { to { background-position: 56px 56px; } }
@keyframes fx-orb { to { transform: translate3d(60px, 40px, 0) scale(1.18); } }
@keyframes fx-float { 50% { transform: translateY(-10px); } }
@keyframes fx-spin { to { rotate: 1turn; } }
@keyframes fx-marquee { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) {
  .fx-grid, .fx-orb, .fx-float, .fx-chip, .fx-beam::before, .fx-marquee__track { animation: none; }
  .fx-tilt, .fx-stat, .fx-lift { transform: none !important; transition: none; }
  .fx-shine { display: none; }
}
`;

/* Cursor position for the spotlight / border glow (mouse only). */
function trackSpotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  el.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

/* Subtle 3D tilt for the hero preview (mouse only). */
function trackTilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  el.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`);
}

function resetTilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--rx", "0deg");
  event.currentTarget.style.setProperty("--ry", "0deg");
}

function scrollToFeatureGroup(groupId: string) {
  const ok = scrollSiteToSection(groupId, { duration: 0.95 });
  if (ok) {
    window.history.pushState(null, "", `#${groupId}`);
  }
}

function onFeatureGroupLinkClick(event: MouseEvent<HTMLAnchorElement>, groupId: string) {
  event.preventDefault();
  scrollToFeatureGroup(groupId);
}

/* Intersection ratios + Lenis/window scroll — smoother active pill / sidebar sync while scrolling. */
function useActiveFeature(sections: FeaturesSection[]) {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  useEffect(() => {
    const ratios = new Map<string, number>();
    let frame = 0;
    const readLine = () => window.innerHeight * 0.34;

    const pickActive = () => {
      frame = 0;
      const line = readLine();
      let bestId: string | null = null;
      let bestScore = -Infinity;

      for (const section of sections) {
        for (const { id } of section.groups) {
          const ratio = ratios.get(id) ?? 0;
          const el = document.getElementById(id);
          if (!el) continue;
          const { top, height } = el.getBoundingClientRect();
          if (height <= 0) continue;
          const lineFactor = 1 - Math.min(1, Math.abs(top - line) / Math.max(height, 320));
          const score = ratio * 1.35 + lineFactor * 0.65;
          if (score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        }
      }

      if (bestId) setActiveGroup((prev) => (prev === bestId ? prev : bestId));
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(pickActive);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => ratios.set(entry.target.id, entry.intersectionRatio));
        schedule();
      },
      {
        root: null,
        rootMargin: "-26% 0px -50% 0px",
        threshold: [0, 0.05, 0.12, 0.25, 0.4, 0.6, 0.8, 1],
      },
    );

    sections.forEach((section) => {
      section.groups.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el) {
          ratios.set(id, 0);
          observer.observe(el);
        }
      });
    });

    pickActive();
    const unbindSpy = bindSiteScrollSpy(schedule);
    window.addEventListener("resize", schedule);

    return () => {
      unbindSpy();
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [sections]);

  const activeSection =
    sections.find((section) => section.groups.some((group) => group.id === activeGroup))?.id ??
    sections[0]?.id ??
    null;

  return { section: activeSection, group: activeGroup };
}

function FeatureGroupCard({
  group,
  index,
  colorOffset,
  featured,
}: {
  group: FeatureGroup;
  index: number;
  colorOffset: number;
  featured: boolean;
}) {
  const Icon = GROUP_ICONS[group.icon] ?? MessagesSquare;
  const sparseList = !featured && group.features.length <= 5;
  return (
    <article
      onPointerMove={trackSpotlight}
      className={`feature-grid-card fx-lift group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-light-border bg-white p-2.5 shadow-[0_16px_40px_-36px_rgba(17,19,24,0.18)] ${featured ? "md:!flex-row" : ""
        }`}
    >
      <span className="fx-spot text-accent" aria-hidden />
      <span className="fx-ring text-accent" aria-hidden />
      <div
        className={`feature-stage h-[148px] ${
          featured
            ? "md:!h-auto md:min-h-[260px] md:w-[48%] md:shrink-0"
            : sparseList
              ? "md:h-[228px]"
              : "md:h-[156px]"
        }`}
        aria-hidden
      >
        <Image
          src={`/features/page/${group.id}.jpg`}
          alt=""
          fill
          sizes={featured ? "(min-width: 768px) 560px, 100vw" : "(min-width: 1024px) 420px, 100vw"}
          className="relative z-[1] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] motion-reduce:transform-none"
        />
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/25 via-black/5 to-transparent" />
        <span className="fx-shine" />
        <span className="label-mono absolute left-2.5 top-2.5 z-[3] rounded-full border border-white/50 bg-white/90 px-2 py-0.5 text-[9px] tracking-[0.1em] text-ink-muted backdrop-blur-sm">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div
        className={`flex min-w-0 flex-1 flex-col px-3 pb-3 pt-5 md:px-4 md:pb-4 ${featured ? "md:justify-center md:px-6" : "md:min-h-[220px]"
          }`}
      >
        <div className="mb-3 flex items-start gap-2.5">
          <span className="shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none">
            <SiteIconMark
              icon={Icon}
              tone="color"
              colorVariant={ICON_COLORS[(index + colorOffset) % ICON_COLORS.length]}
            />
          </span>
          <h3 className="feature-grid-card-title heading min-w-0 flex-1 text-[18px] tracking-[-0.03em] text-ink transition-colors group-hover:text-accent md:text-[19px]">
            {group.title}
          </h3>
        </div>
        <ul className="space-y-2 border-t border-light-border pt-3">
          {group.features.map((feature, featureIndex) => (
            <li
              key={feature}
              style={{ transitionDelay: `${featureIndex * 35}ms` } as CSSProperties}
              className="flex gap-2 text-[13px] leading-[1.55] text-ink-muted transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none md:text-[14px]"
            >
              <Check size={13} strokeWidth={2.25} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              <span className="min-w-0">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function FeatureGroupJumpNav({
  section,
  activeSection,
  activeGroup,
}: {
  section: FeaturesSection;
  activeSection: string | null;
  activeGroup: string | null;
}) {
  return (
    <nav
      aria-label={section.title}
      className="features-group-jump mb-5 flex snap-x snap-proximity gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] md:mb-6 md:flex-wrap md:overflow-visible md:pb-0 md:snap-none [&::-webkit-scrollbar]:hidden"
    >
      {section.groups.map((group) => {
        const isActive = activeSection === section.id && activeGroup === group.id;
        const Icon = GROUP_ICONS[group.icon] ?? MessagesSquare;
        return (
          <a
            key={group.id}
            href={`#${group.id}`}
            onClick={(event) => onFeatureGroupLinkClick(event, group.id)}
            aria-current={isActive ? "true" : undefined}
            className={`inline-flex max-w-full shrink-0 snap-start items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] font-medium leading-snug transition-[transform,box-shadow,border-color,background-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:px-3.5 md:py-2 md:text-[13px] ${
              isActive
                ? "border-accent/45 bg-accent/12 text-ink shadow-[0_10px_28px_-14px_rgba(45,106,79,0.45)]"
                : "border-light-border bg-white text-ink-muted hover:-translate-y-px hover:border-accent/35 hover:text-accent hover:shadow-[0_8px_22px_-16px_rgba(17,19,24,0.2)]"
            }`}
          >
            <Icon
              size={14}
              strokeWidth={2}
              className={`shrink-0 transition-colors duration-300 ${isActive ? "text-accent" : "text-accent/85"}`}
              aria-hidden
            />
            <span className="min-w-0">{group.title}</span>
          </a>
        );
      })}
    </nav>
  );
}

export function FeaturesPage() {
  const { legalPages, hero, site } = useContent();
  const page = legalPages.features;
  const routes = useSiteRoutes();
  const localizedPath = useLocalizedPath();
  const registerPath = localizedPath("/register");
  const allGroups = page.sections.flatMap((section) => section.groups);
  const active = useActiveFeature(page.sections);

  return (
    <main data-legal-page className="bg-paper">
      <style dangerouslySetInnerHTML={{ __html: FX_CSS }} />
      <div className="fx-progress text-accent" aria-hidden />

      <section
        data-nav-theme="light"
        className="site-provider-hero relative overflow-hidden bg-paper pb-12 pt-24 md:pb-14 md:pt-32"
      >
        <div className="fx-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="fx-orb -left-24 top-10 h-72 w-72 text-accent opacity-[0.14]" aria-hidden />
        <div
          className="fx-orb -right-20 top-40 h-80 w-80 text-accent opacity-10"
          style={{ animationDelay: "-7s" }}
          aria-hidden
        />

        <div className="container-site relative z-[1]">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal kind="drift" mount>
                <p className="label-mono mb-5 inline-flex items-center gap-2.5 rounded-full border border-light-border bg-white/70 px-3.5 py-1.5 text-ink-muted backdrop-blur-sm">
                  <span className="relative flex h-2 w-2 text-accent" aria-hidden>
                    <span className="absolute inset-0 animate-ping rounded-full bg-current opacity-60 motion-reduce:animate-none" />
                    <span className="relative h-2 w-2 rounded-full bg-current" />
                  </span>
                  {page.label}
                </p>
                <MaskLines
                  trigger="mount"
                  className="heading max-w-3xl text-[44px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[52px] md:text-[64px]"
                  lines={[page.title, <span key="accent" className="text-ink-muted">{page.titleAccent}</span>]}
                />
                <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{page.intro}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PillButton href={registerPath} label={page.primaryCta} tone="solid" size="md" />
                  <PillButton href={routes.viewPricing} label={page.secondaryCta} tone="outline" size="md" />
                </div>
              </Reveal>

              <Reveal kind="drift" mount delay={0.08}>
                <ul className="mt-10 grid grid-cols-3 gap-2 sm:gap-3 md:mt-12">
                  {page.stats.map((stat) => (
                    <li
                      key={stat.label}
                      className="fx-stat relative overflow-hidden rounded-2xl border border-light-border bg-white/70 px-3 py-4 text-center backdrop-blur-sm sm:px-4 sm:text-left"
                    >
                      <span
                        className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-current to-transparent text-accent"
                        aria-hidden
                      />
                      <p className="text-[20px] font-semibold leading-none tracking-tight text-ink sm:text-[26px]">
                        {stat.value}
                      </p>
                      <p className="mt-1.5 text-[11px] leading-snug text-ink-muted sm:text-[12px]">{stat.label}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal kind="drift" mount delay={0.12} className="lg:col-span-5">
              <div className="relative">
                <div
                  className="site-provider-hero__preview-glow pointer-events-none absolute -inset-4 rounded-[28px] opacity-70 blur-3xl"
                  aria-hidden
                />
                <div className="fx-float relative">
                  {allGroups.slice(0, 3).map((group, i) => {
                    const Icon = GROUP_ICONS[group.icon] ?? MessagesSquare;
                    const position = ["-left-3 -top-5 lg:-left-8", "-right-2 top-1/3 lg:-right-5", "-bottom-4 left-6"][i];
                    return (
                      <span
                        key={group.id}
                        style={{ animationDelay: `${i * -2}s` }}
                        className={`fx-chip absolute z-10 hidden items-center gap-2 rounded-full border border-light-border bg-white/90 px-3 py-2 text-[12px] font-medium text-ink shadow-lg backdrop-blur-md sm:flex ${position}`}
                        aria-hidden
                      >
                        <Icon size={14} className="text-accent" />
                        {group.title}
                      </span>
                    );
                  })}
                  <div className="fx-beam text-accent">
                    <div
                      onPointerMove={trackTilt}
                      onPointerLeave={resetTilt}
                      className="fx-tilt relative overflow-hidden rounded-[24px] border border-light-border bg-paper-2 p-2 shadow-[0_32px_80px_-40px_rgba(17,19,24,0.35)]"
                    >
                      <div className="feature-stage h-[220px] md:h-[280px]">
                        <Image
                          src="/features/page/hero-male.jpg"
                          alt=""
                          fill
                          priority
                          sizes="(min-width: 1024px) 480px, 100vw"
                          className="relative z-[1] object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative mt-8 overflow-hidden rounded-2xl border border-light-border bg-white/80 p-5 shadow-sm backdrop-blur-md md:ml-6 md:p-6">
                  <span className="absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-current text-accent" aria-hidden />
                  <p className="label-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">{site.name}</p>
                  <p className="heading mt-2 text-[17px] tracking-[-0.02em] text-ink md:text-[18px]">{page.sections[0].label}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">{page.sections[0].description}</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Decorative ticker built from the existing group titles */}
          <div className="fx-marquee mt-14 overflow-hidden md:mt-16" aria-hidden>
            <div className="fx-marquee__track">
              {[0, 1].map((copy) => (
                <ul key={copy} className="flex shrink-0 gap-3 pr-3">
                  {allGroups.map((group) => {
                    const Icon = GROUP_ICONS[group.icon] ?? MessagesSquare;
                    return (
                      <li
                        key={group.id}
                        className="flex items-center gap-2 whitespace-nowrap rounded-full border border-light-border bg-white px-4 py-2 text-[13px] font-medium text-ink-muted"
                      >
                        <Icon size={14} className="text-accent" />
                        {group.title}
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-nav-theme="light" className="border-t border-light-border bg-paper-2 py-12 md:py-16">
        <div className="container-site">
          <Reveal kind="drift">
            <p className="label-mono mb-4 flex items-center gap-3 text-ink-muted">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {page.jumpLabel}
            </p>
          </Reveal>
          <nav aria-label={page.jumpLabel} className="mt-2 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {page.sections.map((section, i) => {
              const SectionGlyph = sectionIcon(section);
              const total = section.groups.reduce((n, g) => n + g.features.length, 0);
              return (
                <Reveal key={section.id} kind="rise" delay={i * 0.05} className="h-full">
                  <a
                    href={`#${section.id}`}
                    className="group flex h-full min-h-[108px] items-start justify-between gap-4 rounded-2xl border border-light-border bg-paper p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-[0_20px_50px_-36px_rgba(17,19,24,0.28)] md:p-6"
                  >
                    <span className="flex min-w-0 items-start gap-3.5">
                      <SiteIconMark icon={SectionGlyph} tone="color" colorVariant={i === 0 ? 0 : 3} />
                      <span className="min-w-0">
                        <span className="block text-[16px] font-medium text-ink">{section.title}</span>
                        <span className="mt-2 block text-[13px] leading-relaxed text-ink-muted">{section.description}</span>
                        <span className="label-mono mt-3 block text-[11px] text-ink-muted">
                          {section.groups.length} groups · {page.featureCount.replace("{count}", String(total))}
                        </span>
                      </span>
                    </span>
                    <ArrowDownRight
                      size={18}
                      className="mt-0.5 shrink-0 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden
                    />
                  </a>
                </Reveal>
              );
            })}
          </nav>
        </div>
      </section>

      {page.sections.map((section, sectionIndex) => {
        const colorOffset = sectionIndex * 3;
        return (
          <section
            key={section.id}
            id={section.id}
            data-nav-theme="light"
            className={`scroll-mt-24 border-t border-light-border py-16 md:py-24 ${
              sectionIndex % 2 === 0 ? "bg-paper" : "bg-paper-2"
            }`}
          >
            <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <Reveal kind="drift">
                    <p className="label-mono mb-4 flex items-center gap-3 text-ink-muted">
                      <span className="h-px w-8 bg-accent" aria-hidden />
                      {section.label}
                    </p>
                    <MaskLines
                      className="heading text-[36px] leading-[1.08] tracking-[-0.04em] text-ink sm:text-[44px] lg:text-[40px]"
                      lines={[section.title]}
                    />
                    <p className="mt-4 text-[16px] leading-relaxed text-ink-muted">{section.description}</p>
                  </Reveal>

                  <ul className="mt-7 hidden space-y-1 border-l border-light-border lg:block">
                    {section.groups.map((group) => {
                      const isActive = active.section === section.id && active.group === group.id;
                      return (
                        <li key={group.id}>
                          <a
                            href={`#${group.id}`}
                            onClick={(event) => onFeatureGroupLinkClick(event, group.id)}
                            aria-current={isActive ? "location" : undefined}
                            className={`relative block py-1.5 pl-4 text-[14px] transition-[transform,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-accent ${isActive ? "translate-x-1 font-semibold text-ink" : "text-ink-muted"
                              }`}
                          >
                            <span
                              className={`absolute -left-px top-1 bottom-1 w-[2px] origin-center rounded-full bg-current text-accent transition-transform duration-300 ${isActive ? "scale-y-100" : "scale-y-0"
                                }`}
                              aria-hidden
                            />
                            {group.title}
                          </a>
                        </li>
                      );
                    })}
                  </ul>

                  {sectionIndex < page.sections.length - 1 ? (
                    <Reveal kind="drift" delay={0.06} className="mt-6">
                      <a
                        href={`#${page.sections[sectionIndex + 1].id}`}
                        className="group/next inline-flex items-center gap-1.5 rounded-full border border-light-border bg-white px-4 py-2 text-[14px] font-medium text-ink-muted transition-colors hover:border-accent/35 hover:text-accent"
                      >
                        {page.sections[sectionIndex + 1].label}
                        <ArrowDownRight
                          size={16}
                          className="transition-transform duration-300 group-hover/next:translate-x-0.5 group-hover/next:translate-y-0.5"
                          aria-hidden
                        />
                      </a>
                    </Reveal>
                  ) : null}
                </div>
              </div>

              <div className="content-start lg:col-span-8">
                <FeatureGroupJumpNav
                  section={section}
                  activeSection={active.section}
                  activeGroup={active.group}
                />
                <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
                  {section.groups.map((group, i) => {
                    /* First card is featured; a lone card in the last row also spans the full width. */
                    const featured = i === 0 || (i === section.groups.length - 1 && i % 2 === 1);
                    return (
                      <li key={group.id} id={group.id} className={`scroll-mt-28 ${featured ? "md:col-span-2" : ""}`}>
                        <Reveal kind="rise" delay={(i % 2) * 0.08} className="feature-grid-card-wrap h-full">
                          <FeatureGroupCard
                            group={group}
                            index={i}
                            colorOffset={colorOffset}
                            featured={featured}
                          />
                        </Reveal>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </section>
        );
      })}

      <SiteDarkCtaSection
        id="features-cta"
        kicker={page.ctaKicker}
        headlineLines={[page.ctaHeadline, <span key="accent" className="text-dark-muted">{page.ctaHeadlineAccent}</span>]}
        description={page.ctaDescription}
        trackCtaProgress={false}
        showLiquidEdge={false}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <PillButton href={registerPath} label={hero.primaryCta} tone="glass" size="lg" />
          <PillButton href={routes.viewPricing} label={hero.secondaryCta} tone="outline-dark" size="lg" />
        </div>
      </SiteDarkCtaSection>

      <Footer />
    </main>
  );
}