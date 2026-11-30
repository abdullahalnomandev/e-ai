"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { GraduationCap, Play, SlidersHorizontal, Sparkles, TrendingUp } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa6";
import { PillButton } from "@/features/site/components/ui/Button";
import { Reveal, MaskLines } from "@/features/site/components/ui/Reveal";
import { useSiteCopy, useSiteRoutes } from "@/features/site/hooks/useSiteCopy";
import { useContent } from "@/shared/components/LocaleProvider";

type Card = {
  id: string;
  title: string;
  description: string;
  layout: "wide" | "compact";
  items?: string[];
};

type DemoChat = { model: string; color: string; prompt: string; response: string };

const SURFACE =
  "rounded-xl border border-black/[0.07] bg-white shadow-[0_8px_20px_-12px_rgba(17,19,24,0.22)]";

/** One workspace scenario so every feature card tells the same story. */
const WORKSPACE_DEMO = {
  userTask: "Draft a launch plan for our new mobile app",
} as const;

/** Tinted panel with soft accent grid and faded bottom edge. */
function Stage({ tall, children }: { tall?: boolean; children: ReactNode }) {
  return (
    <div className={`feature-stage ${tall ? "h-[236px]" : "h-[196px]"}`} aria-hidden>
      {children}
    </div>
  );
}

function ModelMark({ color, letter, size = 18 }: { color: string; letter: string; size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full font-bold text-white"
      style={{ background: color, width: size, height: size, fontSize: size * 0.5 }}
    >
      {letter}
    </span>
  );
}

function colorOf(chats: DemoChat[], model: string, fallback: string) {
  return chats.find((c) => c.model === model)?.color ?? fallback;
}

/* ─────────────── Smart model routing ─────────────── */

const ROUTING_PITCH = 44;
const ROUTING_H = 236;

function RoutingVisual({ chats, moreModelsLabel }: { chats: DemoChat[]; moreModelsLabel: string }) {
  const rows = [
    { name: "DeepSeek V3", color: colorOf(chats, "DeepSeek", "#a78bfa"), letter: "D" },
    { name: "GPT-4o", color: colorOf(chats, "GPT", "#a34054"), letter: "G" },
    { name: "Claude Sonnet", color: colorOf(chats, "Claude", "#ff7247"), letter: "C", best: true },
    { name: "Gemini Pro", color: colorOf(chats, "Gemini", "#38bdf8"), letter: "G" },
    { name: "Grok 3", color: colorOf(chats, "Grok", "#f472b6"), letter: "X" },
  ];
  const mid = ROUTING_H / 2;
  const bestIndex = rows.findIndex((r) => r.best);

  return (
    <Stage tall>
      <div className="relative z-[1] flex h-full items-center pl-4 pr-0">
        <div className={`${SURFACE} w-[34%] shrink-0 px-3 py-2.5`}>
          <p className="flex items-center gap-1.5 text-[9px] font-medium text-ink-muted">
            <span className="h-3 w-3 rounded-full bg-accent/70" />
            You
          </p>
          <p className="mt-1.5 text-[11px] font-medium leading-snug text-ink">{WORKSPACE_DEMO.userTask}</p>
        </div>

        <span className="h-px w-4 shrink-0 bg-accent/60" />
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-ink px-2.5 py-1.5 text-[10px] font-semibold text-white shadow-md">
          <Sparkles size={10} className="text-accent" />
          Auto
        </span>

        <svg
          className="h-full w-8 shrink-0"
          viewBox={`0 0 32 ${ROUTING_H}`}
          preserveAspectRatio="none"
          fill="none"
          aria-hidden
        >
          {rows.map((r, i) => {
            const y = mid + (i - bestIndex) * ROUTING_PITCH;
            return (
              <path
                key={r.name}
                d={`M0 ${mid} C 16 ${mid}, 16 ${y}, 32 ${y}`}
                stroke={r.best ? "var(--accent)" : "rgba(17,19,24,0.14)"}
                strokeWidth={r.best ? 1.5 : 1}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        <div className="feature-stage-fade-y flex h-full min-w-0 flex-1 flex-col justify-center gap-2 pr-3">
          {rows.map((r) => (
            <div
              key={r.name}
              className={`flex h-9 items-center gap-2 rounded-lg border bg-white px-2.5 ${r.best
                ? "border-accent shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_14%,transparent)]"
                : "border-black/[0.08]"
                }`}
            >
              <ModelMark color={r.color} letter={r.letter} />
              <span className="min-w-0">
                <span className={`block truncate text-[10.5px] leading-tight ${r.best ? "font-semibold text-ink" : "text-ink-muted"}`}>
                  {r.name}
                </span>
                {r.best ? <span className="block text-[8.5px] font-semibold leading-tight text-accent">Best for writing</span> : null}
              </span>
            </div>
          ))}
          <div className="flex h-8 items-center justify-center rounded-lg border border-dashed border-black/[0.14] bg-paper px-2.5">
            <span className="truncate text-[9.5px] font-semibold text-ink-muted">{moreModelsLabel}</span>
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* ─────────────── Model Compare ─────────────── */

function CompareVisual({ chats, compareModelsNote }: { chats: DemoChat[]; compareModelsNote: string }) {
  const back: { model: string; text: string; style: CSSProperties }[] = [
    {
      model: "GPT",
      text: "Week 1: TestFlight beta. Week 2: press + creators. Week 3: App Store launch with day-one push.",
      style: { left: "3%", top: 22, transform: "rotate(-4deg)" },
    },
    {
      model: "Claude",
      text: "Phased launch: soft beta, collect reviews, then broad release with in-app onboarding for retention.",
      style: { left: "34.5%", top: 12, transform: "rotate(-1deg)" },
    },
    {
      model: "Gemini",
      text: "Lead with App Store assets + localized copy. Pair launch with a waitlist email the day before go-live.",
      style: { left: "66%", top: 20, transform: "rotate(4deg)" },
    },
  ];
  const dots = (["GPT", "Claude", "Gemini"] as const).map((m) => colorOf(chats, m, "#999"));

  return (
    <Stage tall>
      <div className="relative z-[1] h-full">
        {back.map((b) => (
          <div
            key={b.model}
            className={`${SURFACE} absolute w-[31%] p-2.5`}
            style={b.style}
          >
            <p className="flex items-center gap-1.5 text-[9.5px] font-semibold text-ink">
              <ModelMark color={colorOf(chats, b.model, "#999")} letter={b.model[0]} size={13} />
              {b.model}
            </p>
            <p className="mt-1.5 line-clamp-3 text-[8.5px] leading-snug text-ink-muted">{b.text}</p>
          </div>
        ))}

        <div className={`${SURFACE} absolute inset-x-[7%] top-[102px] z-[2] shadow-[0_14px_30px_-14px_rgba(17,19,24,0.3)]`}>
          <div className="flex items-center gap-2 border-b border-black/[0.06] px-3 py-2">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-accent text-white">
              <Sparkles size={9} />
            </span>
            <span className="text-[10.5px] font-semibold text-ink">Compare</span>
            <span className="text-[9px] text-ink-muted">· {compareModelsNote}</span>
            <span className="ml-auto rounded-full bg-accent/12 px-2 py-0.5 text-[8.5px] font-semibold text-accent">
              High agreement
            </span>
          </div>
          <ul className="space-y-1.5 px-3 py-2.5 text-[10px]">
            {[
              { t: "Three-phase timeline before App Store", differs: false },
              { t: "Beta + reviews before broad launch", differs: false },
              { t: "Budget split: paid vs organic", differs: true },
            ].map((r) => (
              <li
                key={r.t}
                className={`flex items-center gap-2 border-l-2 pl-2 ${r.differs ? "border-amber-400" : "border-accent"}`}
              >
                <span className="min-w-0 flex-1 truncate text-ink">{r.t}</span>
                {r.differs ? <span className="text-[8.5px] font-semibold text-amber-600">differs</span> : null}
                <span className="flex shrink-0 -space-x-1">
                  {dots.map((c, i) => (
                    <span key={i} className="h-2.5 w-2.5 rounded-full ring-1 ring-white" style={{ background: c }} />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Stage>
  );
}

/* ─────────────── Eury AI Study ─────────────── */

function StudyVisual() {
  const options = [
    { k: "A", t: "x = 2" },
    { k: "B", t: "x = 4", right: true },
    { k: "C", t: "x = 6" },
  ];

  return (
    <Stage>
      <Image src="/features/study-desk.jpg" alt="" fill sizes="(min-width: 1024px) 360px, 100vw" className="z-0 object-cover" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/0 via-black/10 to-black/30" />
      <div className="relative z-[1] flex h-full flex-col justify-end gap-2 px-3.5 pb-6">
        <div className={`${SURFACE} px-3 py-2.5`}>
          <div className="flex items-center justify-between">
            <p className="text-[9px] font-semibold uppercase tracking-wider text-ink-muted">Quiz · Algebra</p>
            <span className="rounded-full bg-accent/12 px-1.5 py-0.5 text-[8px] font-semibold text-accent">3 / 10</span>
          </div>
          <p className="mt-1 text-[11px] font-medium text-ink">Solve for x: 2x + 6 = 14</p>
          <ul className="mt-2 grid grid-cols-3 gap-1.5">
            {options.map((o) => (
              <li
                key={o.k}
                className={`flex items-center gap-1.5 rounded-md border px-1.5 py-1 text-[9.5px] ${
                  o.right
                    ? "border-accent bg-accent/[0.07] font-semibold text-ink"
                    : "border-black/[0.08] bg-paper text-ink-muted"
                }`}
              >
                <span
                  className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[8px] font-bold ${
                    o.right ? "bg-accent text-white" : "bg-black/[0.06] text-ink-muted"
                  }`}
                >
                  {o.k}
                </span>
                {o.t}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-start gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-white">
            <GraduationCap size={12} />
          </span>
          <div className={`${SURFACE} min-w-0 flex-1 px-2.5 py-2`}>
            <p className="text-[8.5px] font-semibold uppercase tracking-wide text-accent">Tutor</p>
            <p className="mt-0.5 text-[9.5px] leading-snug text-ink">Subtract 6 from both sides, then divide by 2.</p>
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* ─────────────── Eury AI Creative Studio ─────────────── */

function CreativeStudioVisual() {
  const tiles: { name: string; src: string; badge?: string; video?: boolean; edit?: boolean }[] = [
    { name: "Image", src: "/features/creative-image.jpg", badge: "Gen" },
    { name: "Video", src: "/features/creative-video.jpg", video: true },
    { name: "Edit", src: "/features/creative-edit.jpg", edit: true },
  ];

  return (
    <Stage>
      <div className="relative z-[1] h-full px-3.5 pt-3.5">
        <div className={`${SURFACE} flex items-center gap-2 px-2.5 py-2`}>
          <Sparkles size={11} className="shrink-0 text-accent" />
          <span className="min-w-0 flex-1 truncate text-[10px] text-ink">A calm mountain lake at sunrise</span>
          <span className="shrink-0 rounded-full bg-ink px-2 py-0.5 text-[8.5px] font-semibold text-white">Generate</span>
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {tiles.map((t) => (
            <div
              key={t.name}
              className="relative h-[118px] overflow-hidden rounded-lg border border-black/[0.07] bg-white shadow-[0_8px_20px_-12px_rgba(17,19,24,0.35)]"
            >
              <Image src={t.src} alt="" fill sizes="160px" className="object-cover" />
              <span className="absolute left-1.5 top-1.5 rounded-full bg-white/90 px-1.5 py-0.5 text-[8px] font-semibold text-ink shadow-sm backdrop-blur-sm">
                {t.name}
              </span>
              {t.badge ? (
                <span className="absolute right-1.5 top-1.5 rounded bg-accent px-1 py-0.5 text-[7px] font-semibold uppercase tracking-wide text-white">
                  {t.badge}
                </span>
              ) : null}
              {t.video ? (
                <>
                  <span className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/25 text-white ring-1 ring-white/60 backdrop-blur-sm">
                    <Play size={11} fill="currentColor" />
                  </span>
                  <span className="absolute bottom-1.5 right-1.5 rounded bg-black/60 px-1 text-[7.5px] font-medium text-white">
                    0:10
                  </span>
                </>
              ) : null}
              {t.edit ? (
                <span className="absolute bottom-1.5 left-1.5 right-1.5 flex items-center gap-1 rounded bg-white/90 px-1 py-0.5 shadow-sm backdrop-blur-sm">
                  <SlidersHorizontal size={8} className="shrink-0 text-ink-muted" />
                  <span className="h-[3px] flex-1 rounded-full bg-black/[0.1]">
                    <span className="block h-full w-2/3 rounded-full bg-accent" />
                  </span>
                </span>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* ─────────────── Eury AI Social Media Manager ─────────────── */

type SocialPlatform = "facebook" | "instagram" | "youtube";

const SOCIAL_PLATFORMS: SocialPlatform[] = ["facebook", "instagram", "youtube"];

function PlatformLogo({ platform, size = 16 }: { platform: SocialPlatform; size?: number }) {
  const glyph = Math.round(size * 0.58);
  const ring = "ring-[1.5px] ring-white";
  if (platform === "facebook") {
    return (
      <span className={`flex shrink-0 items-center justify-center rounded-full bg-[#1877F2] text-white ${ring}`} style={{ width: size, height: size }}>
        <FaFacebookF size={glyph} />
      </span>
    );
  }
  if (platform === "instagram") {
    return (
      <span
        className={`flex shrink-0 items-center justify-center rounded-[30%] text-white ${ring}`}
        style={{
          width: size,
          height: size,
          background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
        }}
      >
        <FaInstagram size={glyph} />
      </span>
    );
  }
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full bg-white text-[#FF0000] ${ring}`} style={{ width: size, height: size }}>
      <FaYoutube size={Math.round(size * 0.68)} />
    </span>
  );
}

function SocialMediaVisual() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const posts: ({ t: string; src: string; platform: SocialPlatform } | null)[] = [
    { t: "Launch teaser", src: "/features/social-launch.jpg", platform: "instagram" },
    null,
    { t: "Product demo", src: "/features/creative-edit.jpg", platform: "youtube" },
    { t: "Customer story", src: "/features/social-team.jpg", platform: "facebook" },
    null,
    null,
    { t: "Tips thread", src: "/features/study-desk.jpg", platform: "facebook" },
    null,
    { t: "Weekly recap", src: "/features/creative-image.jpg", platform: "youtube" },
    { t: "Giveaway", src: "/features/social-giveaway.jpg", platform: "instagram" },
  ];

  return (
    <Stage>
      <div className="relative z-[1] h-full px-3.5 pt-3.5">
        <div className="mb-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2 rounded-full border border-black/[0.07] bg-white py-1 pl-1 pr-2.5 shadow-sm">
            <div className="flex -space-x-1.5">
              {SOCIAL_PLATFORMS.map((pl) => (
                <PlatformLogo key={pl} platform={pl} size={18} />
              ))}
            </div>
            <span className="text-[9px] font-medium text-ink">3 channels connected</span>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[9px] font-semibold text-accent shadow-sm">
            <TrendingUp size={10} />
            +24%
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {days.map((d) => (
            <p key={d} className="text-center text-[8px] font-semibold uppercase tracking-wider text-ink-muted">
              {d}
            </p>
          ))}
          {posts.map((p, i) =>
            p ? (
              <div
                key={i}
                className="overflow-hidden rounded-md border border-black/[0.07] bg-white shadow-sm"
              >
                <div className="relative h-[34px]">
                  <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
                  <span className="absolute right-0.5 top-0.5">
                    <PlatformLogo platform={p.platform} size={13} />
                  </span>
                </div>
                <p className="truncate px-1 py-[3px] text-[7.5px] font-medium text-ink">{p.t}</p>
              </div>
            ) : (
              <div key={i} className="h-[52px] rounded-md border border-dashed border-black/[0.12] bg-white/50" />
            ),
          )}
        </div>
      </div>
    </Stage>
  );
}

function FeatureCardVisual({
  id,
  moreModelsLabel,
  compareModelsNote,
}: {
  id: string;
  moreModelsLabel: string;
  compareModelsNote: string;
}) {
  const { demoChats } = useContent();
  const chats = demoChats as DemoChat[];

  if (id === "routing") return <RoutingVisual chats={chats} moreModelsLabel={moreModelsLabel} />;
  if (id === "compare") return <CompareVisual chats={chats} compareModelsNote={compareModelsNote} />;
  if (id === "study") return <StudyVisual />;
  if (id === "creative-studio") return <CreativeStudioVisual />;
  return <SocialMediaVisual />;
}

export function FeaturesGridSection() {
  const { sections } = useSiteCopy();
  const routes = useSiteRoutes();
  const copy = sections.features;
  const cards = copy.cards as Card[];
  const wide = cards.filter((c) => c.layout === "wide");
  const compact = cards.filter((c) => c.layout === "compact");

  return (
    <section
      id="features"
      data-nav-theme="light"
      data-scroll-align="flush"
      className="relative scroll-mt-[var(--site-nav-clearance)] bg-paper pb-8 pt-[var(--site-nav-clearance)] md:pb-10 md:pt-[calc(var(--site-nav-clearance)+2rem)]"
    >
      <div className="container-site">
        <div className="mb-10 max-w-2xl md:mb-14">
          <Reveal kind="drift">
            <p className="label-mono mb-4 flex items-center gap-3 text-ink-muted">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {copy.label}
            </p>
          </Reveal>
          <MaskLines
            className="heading text-[36px] leading-[1.05] tracking-[-0.04em] text-ink sm:text-[44px] md:text-[52px]"
            lines={[copy.title, <span key="a" className="text-ink-muted">{copy.titleAccent}</span>]}
          />
          <Reveal kind="blur" delay={0.1}>
            <p className="mt-5 text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{copy.subtitle}</p>
          </Reveal>
        </div>

        <div className="grid gap-4 md:gap-5 lg:grid-cols-2">
          {wide.map((card, i) => (
            <Reveal key={card.id} kind="rise" delay={i * 0.06} className="feature-grid-card-wrap h-full">
              <article className="feature-grid-card group flex h-full flex-col rounded-[22px] border border-light-border bg-white p-2.5 shadow-[0_20px_50px_-40px_rgba(17,19,24,0.2)]">
                <FeatureCardVisual
                  id={card.id}
                  moreModelsLabel={copy.routingMoreModels}
                  compareModelsNote={copy.compareModelsNote}
                />
                <div className="flex flex-1 flex-col px-3 pb-3 pt-5 md:px-4 md:pb-4">
                  <h3 className="feature-grid-card-title heading text-[20px] tracking-[-0.03em] text-ink md:text-[22px]">
                    {card.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-muted md:text-[15px]">{card.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:mt-5 md:grid-cols-3 md:gap-5">
          {compact.map((card, i) => (
            <Reveal key={card.id} kind="rise" delay={0.08 + i * 0.05} className="feature-grid-card-wrap h-full">
              <article className="feature-grid-card group flex h-full flex-col rounded-[22px] border border-light-border bg-white p-2.5 shadow-[0_16px_40px_-36px_rgba(17,19,24,0.18)]">
                <FeatureCardVisual
                  id={card.id}
                  moreModelsLabel={copy.routingMoreModels}
                  compareModelsNote={copy.compareModelsNote}
                />
                <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                  <h3 className="feature-grid-card-title heading text-[18px] tracking-[-0.03em] text-ink md:text-[19px]">
                    {card.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ink-muted md:text-[14px]">{card.description}</p>
                  {card.items?.length ? (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {card.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-light-border bg-paper px-2.5 py-1 text-[11px] font-medium leading-none text-ink-muted"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal kind="rise" delay={0.12} className="mt-6 flex justify-end md:mt-7">
          <PillButton href={routes.features} label={copy.seeAllCta} tone="solid" size="md" />
        </Reveal>
      </div>
    </section>
  );
}
