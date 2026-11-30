"use client";

import { useRef, useState, type ComponentType } from "react";
import type { LucideProps } from "lucide-react";
import { FolderLock } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { useScrollSpyIndex } from "@/features/site/lib/useScrollSpyIndex";

type TrustItem = {
  title: string;
  description: string;
  icon: ComponentType<LucideProps>;
};

type Props = {
  label: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  items: TrustItem[];
  statusLabels: string[];
};

const NODE_POS = [
  "left-[6%] top-[8%] md:left-[4%] md:top-[12%]",
  "right-[6%] top-[10%] md:right-[4%] md:top-[14%]",
  "left-[8%] bottom-[10%] md:left-[6%] md:bottom-[14%]",
  "right-[8%] bottom-[8%] md:right-[6%] md:bottom-[12%]",
];

const LINE_ENDS = [
  { x2: "18%", y2: "20%" },
  { x2: "82%", y2: "22%" },
  { x2: "20%", y2: "78%" },
  { x2: "80%", y2: "80%" },
] as const;

const hoverSpring = { type: "spring" as const, stiffness: 520, damping: 22, mass: 0.65 };
const danceSpring = { type: "spring" as const, stiffness: 680, damping: 11, mass: 0.55 };
const panelSpring = { type: "spring" as const, stiffness: 380, damping: 28, mass: 0.85 };
const enterSpring = { type: "spring" as const, stiffness: 400, damping: 28, mass: 0.85 };

export function EuryCodeTrustPerimeter({
  label,
  title,
  titleAccent,
  subtitle,
  items,
  statusLabels,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const diagramInView = useInView(diagramRef, { once: true, margin: "-6% 0px" });
  const { active, pick } = useScrollSpyIndex(items.length, rootRef, true);
  const [hovered, setHovered] = useState<number | "hub" | null>(null);
  const current = items[active];
  const reduceMotion = useReducedMotion();
  const showDiagram = reduceMotion || diagramInView;
  const lineFocus = hovered === "hub" ? active : hovered ?? active;

  return (
    <div ref={rootRef}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <Reveal kind="drift">
            <p className="label-mono mb-5 flex items-center gap-3 text-accent">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {label}
            </p>
          </Reveal>
          <MaskLines
            className="heading text-[38px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[46px] md:text-[52px]"
            lines={[title, <span key="a" className="gradient-text-purple">{titleAccent}</span>]}
          />
          <Reveal kind="blur" delay={0.08} className="mt-5">
            <p className="text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{subtitle}</p>
          </Reveal>
          <Reveal kind="rise" delay={0.14} className="mt-8 flex flex-wrap gap-2">
            {statusLabels.map((s) =>
              reduceMotion ? (
                <span
                  key={s}
                  className="eury-trust-status inline-flex items-center gap-2 rounded-full border border-light-border bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)]" aria-hidden />
                  {s}
                </span>
              ) : (
                <motion.span
                  key={s}
                  className="eury-trust-status inline-flex cursor-default items-center gap-2 rounded-full border border-light-border bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted"
                  style={{ transformOrigin: "center center" }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={hoverSpring}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)]" aria-hidden />
                  {s}
                </motion.span>
              ),
            )}
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal kind="depth">
            <div
              ref={diagramRef}
              className="eury-trust-diagram relative aspect-[4/3] min-h-[320px] overflow-x-clip overflow-y-visible rounded-[28px] border border-light-border bg-paper dot-grid-light sm:aspect-[16/11]"
              onMouseLeave={() => setHovered(null)}
            >
              <svg className="pointer-events-none absolute inset-0 h-full w-full text-accent" aria-hidden>
                {LINE_ENDS.map((end, i) => {
                  const isHot = lineFocus === i;
                  const dimmed = hovered !== null && typeof hovered === "number" && hovered !== i;
                  const hubGlow = hovered === "hub";

                  if (reduceMotion) {
                    return (
                      <line
                        key={i}
                        x1="50%"
                        y1="50%"
                        x2={end.x2}
                        y2={end.y2}
                        stroke="currentColor"
                        strokeWidth={isHot ? 1.5 : 1}
                        strokeDasharray="4 6"
                        className={isHot ? "opacity-80" : "opacity-30"}
                      />
                    );
                  }

                  return (
                    <motion.line
                      key={i}
                      x1="50%"
                      y1="50%"
                      x2={end.x2}
                      y2={end.y2}
                      stroke="currentColor"
                      strokeDasharray="5 8"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{
                        pathLength: showDiagram ? 1 : 0,
                        strokeWidth: isHot ? 2 : 1,
                        strokeOpacity: dimmed ? 0.12 : isHot ? 1 : hubGlow ? 0.55 : 0.3,
                        strokeDashoffset: isHot ? [0, -26] : 0,
                      }}
                      transition={{
                        pathLength: { ...enterSpring, delay: 0.05 + i * 0.07 },
                        strokeWidth: hoverSpring,
                        strokeOpacity: hoverSpring,
                        strokeDashoffset: isHot
                          ? { duration: 1.1, repeat: Infinity, ease: "linear" }
                          : { duration: 0.25 },
                      }}
                    />
                  );
                })}
              </svg>

              {reduceMotion ? (
                <div className="eury-trust-hub absolute left-1/2 top-1/2 z-[2] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 rounded-2xl border border-accent/30 bg-white/95 px-6 py-5">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent/10 text-accent">
                    <FolderLock size={28} strokeWidth={1.5} />
                  </span>
                  <p className="label-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">Local workspace</p>
                  <p className="heading text-center text-[15px] text-ink">Your repo on disk</p>
                </div>
              ) : (
                <motion.div
                  className="absolute left-1/2 top-1/2 z-[2]"
                  style={{ x: "-50%", y: "-50%" }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={showDiagram ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={enterSpring}
                >
                  <motion.button
                    type="button"
                    aria-label="Local workspace"
                    className="eury-trust-hub flex flex-col items-center gap-2 rounded-2xl border border-accent/30 bg-white/95 px-6 py-5"
                    style={{ transformOrigin: "center center" }}
                    onMouseEnter={() => setHovered("hub")}
                    whileHover={{ scale: 1.06, y: -4 }}
                    whileTap={{ scale: 0.98, y: 0 }}
                    transition={hoverSpring}
                  >
                    <motion.span
                      className="eury-trust-hub-icon grid h-14 w-14 place-items-center rounded-2xl bg-accent/10 text-accent"
                      whileHover={{ scale: 1.12 }}
                      transition={danceSpring}
                    >
                      <FolderLock size={28} strokeWidth={1.5} />
                    </motion.span>
                    <p className="label-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">Local workspace</p>
                    <p className="heading text-center text-[15px] text-ink">Your repo on disk</p>
                  </motion.button>
                </motion.div>
              )}

              {items.map((item, i) => {
                const Icon = item.icon;
                const isActive = active === i;
                const isHovered = hovered === i;
                const pos = NODE_POS[i] ?? "";
                const baseClass = `eury-trust-node group absolute z-[3] flex max-w-[42%] items-center gap-2 rounded-xl border px-3 py-2.5 text-left sm:max-w-[38%] md:gap-3 md:px-4 md:py-3 ${pos} ${isActive || isHovered
                    ? "eury-trust-node--active border-accent/50"
                    : "border-light-border bg-paper/90"
                  }`;

                if (reduceMotion) {
                  return (
                    <button
                      key={item.title}
                      type="button"
                      data-spy-item
                      onClick={() => pick(i)}
                      aria-pressed={isActive}
                      className={baseClass}
                    >
                      <NodeBody Icon={Icon} title={item.title} isActive={isActive} />
                    </button>
                  );
                }

                return (
                  <motion.button
                    key={item.title}
                    type="button"
                    data-spy-item
                    onClick={() => pick(i)}
                    aria-pressed={isActive}
                    className={baseClass}
                    style={{ transformOrigin: "center center" }}
                    initial={{ opacity: 0, y: 16, scale: 0.94 }}
                    animate={
                      showDiagram
                        ? {
                          opacity: 1,
                          y: 0,
                          scale: isActive ? 1.04 : isHovered ? 1.05 : 1,
                          rotate: isHovered ? (i % 2 === 0 ? 0.6 : -0.6) : isActive ? (i % 2 === 0 ? 0.35 : -0.35) : 0,
                        }
                        : { opacity: 0, y: 16, scale: 0.94 }
                    }
                    onMouseEnter={() => setHovered(i)}
                    whileHover={{
                      scale: 1.06,
                      y: -5,
                      rotate: i % 2 === 0 ? 0.75 : -0.75,
                      zIndex: 6,
                    }}
                    whileTap={{ scale: 0.97, rotate: 0, y: -2 }}
                    transition={{
                      ...enterSpring,
                      delay: showDiagram ? 0.1 + i * 0.08 : 0,
                      scale: isHovered || isActive ? danceSpring : hoverSpring,
                      rotate: danceSpring,
                    }}
                  >
                    <NodeBody Icon={Icon} title={item.title} isActive={isActive || isHovered} lift={isHovered} />
                  </motion.button>
                );
              })}
            </div>
          </Reveal>

          <motion.div
            className="eury-trust-panel mt-6 overflow-x-clip rounded-2xl border border-light-border px-5 py-5 md:px-7 md:py-6"
            whileHover={{ y: -2 }}
            transition={hoverSpring}
          >
            <AnimatePresence mode="wait" initial={false}>
              {current ? (
                reduceMotion ? (
                  <div key={active}>
                    <p className="label-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                      Pillar {String(active + 1).padStart(2, "0")}
                    </p>
                    <h3 className="heading mt-2 text-[20px] text-ink md:text-[22px]">{current.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.75] text-ink-muted">{current.description}</p>
                  </div>
                ) : (
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 12, scale: 0.988 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.988 }}
                    transition={panelSpring}
                  >
                    <p className="label-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                      Pillar {String(active + 1).padStart(2, "0")}
                    </p>
                    <h3 className="heading mt-2 text-[20px] text-ink md:text-[22px]">{current.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.75] text-ink-muted">{current.description}</p>
                  </motion.div>
                )
              ) : null}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function NodeBody({
  Icon,
  title,
  isActive,
  lift = false,
}: {
  Icon: ComponentType<LucideProps>;
  title: string;
  isActive: boolean;
  lift?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  const iconShell = (
    <span
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-[background-color,box-shadow,color] duration-300 ${isActive ? "bg-accent text-white shadow-[0_8px_20px_-8px_color-mix(in_srgb,var(--accent)_55%,transparent)]" : "bg-accent/10 text-accent"
        }`}
    >
      <Icon size={18} />
    </span>
  );

  return (
    <>
      {reduceMotion ? (
        iconShell
      ) : (
        <motion.span
          className="inline-flex shrink-0"
          animate={lift ? { y: -2, scale: 1.12 } : { y: 0, scale: 1 }}
          transition={danceSpring}
        >
          {iconShell}
        </motion.span>
      )}
      <motion.span
        className="heading min-w-0 text-[12px] leading-tight text-ink sm:text-[13px] md:text-[14px]"
        animate={lift ? { x: 2 } : { x: 0 }}
        transition={hoverSpring}
      >
        {title}
      </motion.span>
    </>
  );
}
