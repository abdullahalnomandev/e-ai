"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ComponentType } from "react";
import gsap from "gsap";
import { PillButton } from "@/features/site/components/ui/Button";
import { HeroDesktopDownloadButton } from "@/features/site/components/hero/HeroDesktopDownloadButton";
import { HeroExtensionDownloadIcon } from "@/features/site/components/hero/HeroCtaIcons";
import { MaskLines } from "@/features/site/components/ui/Reveal";
import { SITE_STUDIO_KICKER } from "@/features/site/lib/brand";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { preloadHeroLogoBundle } from "@/features/site/components/3d/preloadHeroLogo";
import { scheduleIdleWork } from "@/features/site/lib/scheduleIdleWork";
import { PHONE_QUERY, hasFinePointer, motionStore } from "@/features/site/lib/motion";
import { useLocalizedPath } from "@/shared/components/LocaleProvider";
import { EuryLogo } from "@/shared/components/EuryLogo";
import { getVscodeMarketplaceUrl } from "@/shared/lib/vscode-marketplace-url";
import {
  Claude,
  Copilot,
  DeepSeek,
  Gemini,
  Grok,
  Meta,
  Mistral,
  Muse,
  OpenAI,
  Kimi,
  Qwen,
} from "@lobehub/icons";

const Hero3D = dynamic(
  () => import("@/features/site/components/3d/Hero3D").then((m) => m.Hero3D),
  { ssr: false, loading: () => null }
);

/* -------------------------------------------------------------------------- */
/* AI models — mirrored left/right around the logo, floating forever.        */
/* Icons: `npm i @lobehub/icons`.                                              */
/* To add a model: add one line to MODELS — spacing is computed for you.       */
/*  - brand colors: uses each icon's `.Color` variant when the package has one */
/*  - 3D: each icon is extruded (solid dark sides behind the front face)       */
/*  - same size for every icon, no background                                  */
/*  - parallax: icons shift AND tilt with the mouse via --px / --py            */
/*  - name: kept as aria-label / tooltip only                                  */
/* -------------------------------------------------------------------------- */

type IconComponent = ComponentType<{ size?: number }>;

// Use the colored variant if the package ships one, else the mono icon (white).
function brand(icon: unknown): IconComponent {
  return ((icon as { Color?: unknown }).Color ?? icon) as IconComponent;
}

const MODELS = [
  { id: "gpt", label: "GPT-6.2-Astra", Icon: brand(OpenAI) },
  { id: "claude", label: "Claude-Fable-5.2", Icon: brand(Claude) },
  { id: "gemini", label: "Gemini-4-Carbon", Icon: brand(Gemini) },
  { id: "deepseek", label: "DeepSeek-V4.1 Flash", Icon: brand(DeepSeek) },
  { id: "grok", label: "Grok-4.7", Icon: brand(Grok) },
  { id: "muse-spark", label: "Muse Spark 1.1", Icon: brand(Muse) },
  { id: "mistral", label: "Mistral-Large-4", Icon: brand(Mistral) },
  { id: "meta", label: "Llama-4-Scout", Icon: brand(Meta) },
  { id: "kimi", label: "Kimi-K3.1-Pro", Icon: brand(Kimi) },
  { id: "qwen", label: "Qwen4-Max", Icon: brand(Qwen) },
];

// Same size for every icon.
const ICON = 42; // icon size, px
const DEPTH = 10; // thickness: number of stacked layers (fewer layers = cleaner, sharper edges)
const GAP = 1; // px between layers (keep at or below 1 so the sides stay solid)
const HALF = (DEPTH * GAP) / 2; // thickness is centered so icons rotate around their middle
const LAYERS = Array.from({ length: DEPTH }, (_, k) => k + 1);

// Side shading: a short fade right behind the front face, then ONE flat dark tone for the
// rest. A flat tone reads as a solid edge — a long light→dark gradient reads as a blurry trail.
const SIDE_TONE = 0.58; // darkest side tone (kept light enough to stay visible on the dark background)
const sideBrightness = (k: number) => Math.max(SIDE_TONE, 0.92 - (k - 1) * 0.06);

// Mirror-symmetric ring: one icon on the vertical axis at the top, one at the bottom,
// and the rest split evenly down the left and right sides. A left icon and its mirror
// on the right share the same height and distance from the logo, so both sides
// line up. Keep the number of models EVEN so the two sides stay balanced.
const N = MODELS.length;
const SIDE = Math.floor((N - 2) / 2); // icons per side
const STEP = 180 / (SIDE + 1); // degrees between neighbours
const angleOf = (i: number) =>
  i === 0 ? -90 : i <= SIDE ? -90 + STEP * i : i === SIDE + 1 ? 90 : 90 + STEP * (i - (SIDE + 1));

const FLOATERS = MODELS.map((m, i) => {
  const row = i <= SIDE + 1 ? i : N - i; // 0 = top … bottom; mirrored icons share a row
  const near = row % 2 === 0; // alternate near / far ring by row (position only)
  const a = (angleOf(i) * Math.PI) / 180;
  const rx = near ? 47 : 41; // % of the logo stage width
  const ry = near ? 52 : 46; // % of the logo stage height
  const onRight = i >= 1 && i <= SIDE;
  return {
    ...m,
    x: +(50 + rx * Math.cos(a)).toFixed(2),
    y: +(50 + ry * Math.sin(a)).toFixed(2),
    par: near ? 16 : 7, // mouse parallax, px
    dur: +(6.5 + row * 0.5).toFixed(2),
    delay: -+(i * 1.9).toFixed(2),
    dx: (onRight ? 1 : -1) * (6 + row), // mirrored drift on the two sides
    dy: (row % 2 ? -1 : 1) * (8 + row),
  };
});

const FLOAT_CSS = `
@keyframes ai-float {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(var(--dx), var(--dy), 0); }
}
@keyframes ai-sway {
  0%, 100% { transform: rotateX(14deg) rotateY(-36deg); }
  25% { transform: rotateX(-7deg) rotateY(-10deg); }
  50% { transform: rotateX(-14deg) rotateY(36deg); }
  75% { transform: rotateX(7deg) rotateY(10deg); }
}
.ai-float { animation: ai-float var(--dur) ease-in-out var(--delay) infinite; }
.ai-sway { animation: ai-sway calc(var(--dur) * 1.8) ease-in-out var(--delay) infinite; }
@media (prefers-reduced-motion: reduce) {
  .ai-float, .ai-sway { animation: none; }
}
`;

function AiFloaters({ running }: { running: boolean }) {
  const playState = running ? "running" : "paused";

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      <style>{FLOAT_CSS}</style>
      {FLOATERS.map(({ id, label, Icon, x, y, par, dur, delay, dx, dy }) => (
        <div
          key={id}
          className="pointer-events-auto absolute"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            // Centered on the point, then shifted by mouse parallax (--px / --py: -1..1,
            // set by the hero section's pointer handler).
            transform: `translate3d(calc(-50% + var(--px, 0) * ${par}px), calc(-50% + var(--py, 0) * ${par}px), 0)`,
            transition: "transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
        >
          {/* float (drift) */}
          <div
            role="img"
            aria-label={label}
            title={label}
            className="ai-float relative text-white"
            style={{
              width: ICON,
              height: ICON,
              perspective: 300,
              ["--dx" as string]: `${dx}px`,
              ["--dy" as string]: `${dy}px`,
              ["--dur" as string]: `${dur}s`,
              ["--delay" as string]: `${delay}s`,
              animationPlayState: playState,
            }}
          >
            {/* idle sway */}
            <div
              className="ai-sway absolute inset-0"
              style={{ transformStyle: "preserve-3d", animationPlayState: playState }}
            >
              {/* mouse tilt */}
              <div
                className="absolute inset-0"
                style={{
                  transformStyle: "preserve-3d",
                  transform: "rotateX(calc(var(--py, 0) * -10deg)) rotateY(calc(var(--px, 0) * 14deg))",
                  transition: "transform 400ms cubic-bezier(0.2, 0.8, 0.2, 1)",
                }}
              >
                {/* extrusion: solid dark sides */}
                {LAYERS.map((k) => (
                  <span
                    key={k}
                    aria-hidden
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      transform: `translateZ(${(HALF - k * GAP).toFixed(2)}px)`,
                      filter: `brightness(${sideBrightness(k)})`,
                    }}
                  >
                    <Icon size={ICON} />
                  </span>
                ))}

                {/* front face — original colors, crisp bevel edge */}
                <span
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    transform: `translateZ(${HALF + 1}px)`,
                    filter:
                      "drop-shadow(0.6px 0.6px 0 rgba(255,255,255,0.5)) drop-shadow(-0.5px -0.5px 0 rgba(0,0,0,0.22))",
                  }}
                >
                  <Icon size={ICON} />
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */

/** Holds the sphere slot while the WebGL bundle loads, so the hero never shows an empty half. */
function HeroLogoPlaceholder({ hidden }: { hidden: boolean }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-700"
      style={{ opacity: hidden ? 0 : 1 }}
    >
      <div className="relative aspect-square w-[62%]">
        <div
          className="absolute inset-[-12%] rounded-full motion-safe:animate-pulse"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--accent-light) 22%, transparent) 0%, transparent 62%)",
          }}
        />
        <div className="absolute inset-0 rounded-full border border-white/[0.07]" />
        <div className="absolute inset-[14%] rounded-full border border-white/[0.05]" />
        <div
          className="absolute inset-0 rounded-full motion-safe:animate-[spin_2.6s_linear_infinite]"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, color-mix(in srgb, var(--accent-light) 70%, transparent) 70deg, transparent 110deg)",
            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <EuryLogo
            size={96}
            className="h-[24%] w-[24%] opacity-90 drop-shadow-[0_0_24px_rgba(64,145,108,0.45)] motion-safe:animate-pulse"
          />
        </div>
      </div>
    </div>
  );
}

function HeroLogoStage({
  show3D,
  reduced,
  visible,
}: {
  show3D: boolean;
  reduced: boolean;
  visible: boolean;
}) {
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    if (!show3D || reduced) setCanvasReady(false);
  }, [show3D, reduced]);

  const useScene = show3D && !reduced;

  return (
    <div className="absolute inset-0 z-20">
      <HeroLogoPlaceholder hidden={useScene && canvasReady} />
      {useScene ? (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: canvasReady ? 1 : 0,
            pointerEvents: "auto",
          }}
        >
          <Hero3D visible={visible} onSceneReady={() => setCanvasReady(true)} />
          <AiFloaters running={visible} />
        </div>
      ) : null}
    </div>
  );
}

export function HeroSection() {
  const { hero } = useSiteCopy();
  const localizedPath = useLocalizedPath();
  const extensionMarketplaceUrl = getVscodeMarketplaceUrl();
  const sectionRef = useRef<HTMLElement>(null);
  const [show3D, setShow3D] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  // Desktop: preload WebGL + texture, then mount — fallback stays until the first painted frame.
  useEffect(() => {
    setReduced(motionStore.reduced);
    if (motionStore.reduced) return;
    const mq = window.matchMedia(PHONE_QUERY);
    let cancelled = false;
    const apply = () => {
      if (mq.matches) {
        setShow3D(false);
        return;
      }
      scheduleIdleWork(() => {
        void preloadHeroLogoBundle().then(() => {
          if (!cancelled && !mq.matches) setShow3D(true);
        });
      });
    };
    apply();
    mq.addEventListener("change", apply);
    return () => {
      cancelled = true;
      mq.removeEventListener("change", apply);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.01,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Intro: the scene resolves from blur, copy lifts in after the headline.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || motionStore.reduced) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-intro-visual]", {
        scale: 1.08,
        filter: "blur(24px)",
        opacity: 0,
        duration: 1.8,
        ease: "expo.out",
        clearProps: "filter,transform,opacity",
      });
      gsap.from("[data-intro]", {
        y: 22,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.45,
        clearProps: "transform,opacity",
      });
      gsap.from("[data-intro-lens]", {
        scale: 0.6,
        opacity: 0,
        duration: 1.6,
        ease: "expo.out",
        stagger: 0.12,
        delay: 0.3,
        clearProps: "transform,opacity",
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!hasFinePointer() || motionStore.reduced) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    el.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-nav-theme="dark"
      onPointerMove={onPointerMove}
      className="relative h-full min-h-0 w-full overflow-hidden bg-dark text-dark-text"
      style={{ ["--mx" as string]: "70%", ["--my" as string]: "40%", ["--px" as string]: 0, ["--py" as string]: 0 }}
    >
      {/* Atmosphere — blurs and dims as the next surface arrives. */}
      <div data-hero-scene className="absolute inset-0 origin-center will-change-[filter,transform]">
        <div className="hero-atmosphere absolute inset-0" />
        <div
          className="dot-grid absolute inset-0 opacity-60"
          style={{
            WebkitMaskImage: "radial-gradient(ellipse 55% 50% at 70% 45%, #000 10%, transparent 72%)",
            maskImage: "radial-gradient(ellipse 55% 50% at 70% 45%, #000 10%, transparent 72%)",
          }}
        />
        {/* Cursor light */}
        <div className="hero-cursor-light absolute inset-0 transition-[background] duration-300" />

        {/* Sphere stage: positioned by the outer box, moved by scroll + intro on inner layers. */}
        <div className="container-site hide-on-phone pointer-events-none absolute inset-0">
          <div className="pointer-events-auto absolute left-1/2 top-[10%] aspect-square h-[min(30vh,240px)] -translate-x-1/2 sm:h-[min(34vh,330px)] lg:left-auto lg:right-0 lg:top-1/2 lg:h-auto lg:w-[min(38vw,560px)] lg:translate-x-0 lg:-translate-y-1/2 xl:w-[min(36vw,640px)]">
            <div data-hero-visual className="relative h-full w-full">
              <div data-intro-visual className="relative h-full w-full">
                {/* WebGL logo + wire frame (no glass blobs) */}
                <HeroLogoStage show3D={show3D} reduced={reduced} visible={visible} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-copy-wrap pointer-events-none container-site relative z-10 box-border flex h-full min-h-0 flex-col justify-end pb-[max(3rem,7vh)] pt-24 sm:pt-28 lg:justify-center lg:pb-16">
        <div className="hero-copy-inner pointer-events-auto max-w-[880px] lg:max-w-[54%]">
          <p data-intro className="label-mono mb-6 flex items-center gap-3 text-dark-muted">
            <span className="h-px w-8 shrink-0 bg-accent" aria-hidden />
            {SITE_STUDIO_KICKER}
          </p>

          <div data-hero-title className="hero-title origin-bottom-left will-change-transform">
            <MaskLines
              as="h1"
              trigger="mount"
              delay={0.15}
              className="heading text-[36px] leading-[0.98] tracking-[-0.045em] sm:text-[54px] md:text-[56px] lg:text-[58px] xl:text-[72px] 2xl:text-[84px]"
              lines={[
                hero.headline,
                hero.headlineLine2,
                <span key="accent" className="text-dark-muted">
                  {hero.headlineAccent}
                </span>,
              ]}
            />

          </div>

          <div data-hero-copy>
            {/* <div className="hero-models-banner mt-6 flex flex-wrap gap-2" aria-label={sections.models.label}>
              {aiModels.map((model) => (
                <span
                  key={model}
                  data-intro
                  className="rounded-full border border-white/12 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-dark-text backdrop-blur-sm sm:text-[12px]"
                >
                  {model}
                </span>
              ))}
            </div> */}

            <div className="hero-actions-wrap mt-8 md:mt-10">
              <div
                data-intro
                className="hero-para mb-9 max-w-[min(100%,32rem)] space-y-3 text-[16px] leading-[1.65] text-dark-muted md:space-y-3.5 md:text-[17px] md:leading-[1.68]"
              >
                {hero.subtext.split("\n\n").map((paragraph, index, parts) => (
                  <p
                    key={index}
                    className={
                      index === parts.length - 1
                        ? "font-semibold leading-snug text-dark-text"
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <div data-intro className="flex flex-wrap items-center gap-3">
                <PillButton
                  href={localizedPath("/login")}
                  label={hero.primaryCta}
                  tone="glass"
                  size="md"
                  track={{ location: "hero", type: "login" }}
                />
                <HeroDesktopDownloadButton />
                <PillButton
                  href={extensionMarketplaceUrl}
                  label={hero.extensionDownloadCta}
                  tone="outline-dark"
                  size="md"
                  external
                  leadingIcon={<HeroExtensionDownloadIcon />}
                  track={{ location: "hero", type: "extension_marketplace" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue — fills as the scene transforms. */}
      <div
        data-intro
        className="absolute bottom-8 right-5 z-10 hidden items-end gap-3 sm:right-8 md:flex"
        aria-hidden
      >
        <span className="label-mono text-[11px] text-dark-muted [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-16 w-px overflow-hidden bg-white/15">
          <span
            className="absolute inset-0 origin-top bg-accent"
            style={{ transform: "scaleY(var(--hp, 0))" }}
          />
        </span>
      </div>

      <div data-hero-veil className="pointer-events-none absolute inset-0 z-20 bg-dark opacity-0" aria-hidden />
      <div className="grain z-20" aria-hidden />
    </section>
  );
}