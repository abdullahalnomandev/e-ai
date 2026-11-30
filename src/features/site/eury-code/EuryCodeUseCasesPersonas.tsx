"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { LucideIcon } from "lucide-react";
import { SiteSplitIntro } from "@/features/site/components/SiteSplitIntro";
import { clamp, getLenis, motionStore, scrollToTarget, smoothstep } from "@/features/site/lib/motion";
import {
  bindSiteScrollSpy,
  SITE_NAV_BAR_PX,
  SITE_PIN_FLOW_MQ,
  SITE_PIN_MQ,
} from "@/features/site/lib/sectionSpy";
import { usePinFitScale } from "@/features/site/lib/usePinFitScale";

gsap.registerPlugin(ScrollTrigger);

type Persona = {
  title: string;
  description: string;
  perk: string;
  icon: LucideIcon;
};

type Props = {
  label: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  scrollHint: string;
  items: Persona[];
};

function mapPersonaProgress(progress: number, n: number) {
  if (n <= 1) return 0;
  const raw = progress * (n - 1);
  const seg = Math.min(Math.floor(raw), n - 2);
  return seg + smoothstep(0.22, 0.78, raw - seg);
}

function scrollProgressForIndex(i: number, n: number) {
  if (n <= 1) return 0;
  return clamp(i / (n - 1), 0, 1);
}

export function EuryCodeUseCasesPersonas({
  label,
  title,
  titleAccent,
  subtitle,
  scrollHint,
  items,
}: Props) {
  const pinRef = useRef<HTMLDivElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const pos = useRef(0);
  const target = useRef(0);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const userLock = useRef(false);
  const lockTimer = useRef(0);
  const listMinHRef = useRef(0);
  const n = items.length;
  usePinFitScale(pinRef, fitRef, { minScale: 0.5, reservePx: 28 });

  const lockSpy = useCallback((ms: number) => {
    userLock.current = true;
    window.clearTimeout(lockTimer.current);
    lockTimer.current = window.setTimeout(() => {
      userLock.current = false;
    }, ms);
  }, []);

  const applyActive = useCallback((next: number) => {
    if (next === activeRef.current) return;
    activeRef.current = next;
    setActive(next);
  }, []);

  const pick = useCallback(
    (i: number) => {
      const next = clamp(i, 0, n - 1);
      if (next === activeRef.current) return;

      const st = stRef.current;

      if (st && n > 0) {
        lockSpy(450);
        target.current = next;
        pos.current = next;
        applyActive(next);
        return;
      }

      lockSpy(900);
      target.current = next;
      pos.current = next;
      applyActive(next);

      const list = listRef.current;
      const el = list?.querySelectorAll<HTMLElement>("[data-spy-item]")[next];
      if (!el) return;

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const cy = window.innerHeight * 0.42;
          const r = el.getBoundingClientRect();
          const mid = r.top + r.height * 0.5;
          const targetY = window.scrollY + mid - cy;
          const lenis = getLenis();
          const currentY = lenis?.scroll ?? window.scrollY;
          if (Math.abs(currentY - targetY) > 6) {
            scrollToTarget(targetY, 0, { duration: 0.65 });
          }
        });
      });
    },
    [applyActive, lockSpy, n],
  );

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;

    const setFromProgress = (p: number) => {
      if (userLock.current) return;
      target.current = mapPersonaProgress(p, n);
    };

    if (motionStore.reduced) {
      activeRef.current = n - 1;
      setActive(n - 1);
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        pinned: SITE_PIN_MQ,
        flow: SITE_PIN_FLOW_MQ,
      },
      (ctx) => {
        const pinned = !!ctx.conditions?.pinned;

        if (pinned) {
          const st = ScrollTrigger.create({
            trigger: pin,
            start: `top ${SITE_NAV_BAR_PX}px`,
            end: () => `+=${Math.max(180, (n - 1) * 72 + 28)}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.45,
            onUpdate: (self) => setFromProgress(self.progress),
          });
          stRef.current = st;
          return () => {
            stRef.current = null;
            st.kill();
          };
        }

        stRef.current = null;
        const sync = () => {
          if (userLock.current) return;
          const list = listRef.current;
          if (!list) return;
          const triggers = list.querySelectorAll<HTMLElement>("[data-spy-item]");
          if (!triggers.length) return;
          const cy = window.innerHeight * 0.42;
          let best = 0;
          let bestDist = Infinity;
          triggers.forEach((el, i) => {
            const r = el.getBoundingClientRect();
            const mid = r.top + r.height * 0.5;
            const d = Math.abs(mid - cy);
            if (d < bestDist) {
              bestDist = d;
              best = i;
            }
          });
          applyActive(best);
          target.current = best;
          pos.current = best;
        };

        sync();
        return bindSiteScrollSpy(sync);
      },
      pin,
    );

    const refresh = () => ScrollTrigger.refresh();
    const t1 = window.setTimeout(refresh, 80);
    const t2 = window.setTimeout(refresh, 450);

    return () => {
      mm.revert();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(lockTimer.current);
    };
  }, [applyActive, n]);

  useEffect(() => {
    if (motionStore.reduced) return;
    const pin = pinRef.current;
    if (!pin) return;

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "160px" });
    io.observe(pin);

    const tick = () => {
      if (!visible || userLock.current || !stRef.current) return;
      const k = 0.085;
      pos.current += (target.current - pos.current) * k;
      if (Math.abs(target.current - pos.current) < 0.0005) pos.current = target.current;
      applyActive(clamp(Math.round(pos.current), 0, n - 1));
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
    };
  }, [applyActive, n]);

  /** Pin scene: fixed list height + flex active row (see site.css). */
  useEffect(() => {
    const pin = pinRef.current;
    const list = listRef.current;
    if (!pin || !list || n < 1) return;

    const mq = window.matchMedia(SITE_PIN_MQ);
    let refreshTimer = 0;

    const measure = (refreshPin: boolean) => {
      if (!mq.matches) {
        list.style.removeProperty("--use-cases-list-h");
        pin.querySelector<HTMLElement>(".use-cases-intro-wrap")?.style.removeProperty("--use-cases-list-h");
        listMinHRef.current = 0;
        return;
      }

      const width = list.getBoundingClientRect().width;
      if (width < 1) return;

      const probe = document.createElement("div");
      probe.className = "use-cases-list flex flex-col gap-3";
      probe.setAttribute("aria-hidden", "true");
      probe.style.cssText = `position:fixed;left:-10000px;top:0;width:${width}px;visibility:hidden;pointer-events:none;`;

      const collapsed = (item: Persona) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className =
          "group relative w-full overflow-hidden rounded-2xl border border-light-border bg-paper-2/40 px-5 py-4 text-left md:px-6 md:py-5";
        btn.innerHTML = `<div class="flex items-start gap-4"><span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-light-border bg-paper text-ink-muted"></span><div class="min-w-0 flex-1"><h3 class="heading text-[17px] text-ink"></h3><p class="mt-1 truncate font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted"></p></div></div>`;
        const h3 = btn.querySelector("h3");
        const perk = btn.querySelector("p");
        if (h3) h3.textContent = item.title;
        if (perk) perk.textContent = item.perk;
        return btn;
      };

      const expanded = (item: Persona) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className =
          "group relative w-full overflow-hidden rounded-2xl border border-accent/35 bg-white/90 px-6 py-7 text-left shadow-[0_28px_60px_-40px_rgba(49,91,255,0.35)] md:px-8 md:py-9";
        const wrap = document.createElement("div");
        wrap.className = "flex items-start gap-4";
        wrap.innerHTML = `<span class="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent"></span><div class="min-w-0 flex-1"><h3 class="heading text-[22px] tracking-[-0.03em] md:text-[26px]"></h3><div class="expand" data-open="true"><div><p class="mt-3 text-[15px] leading-[1.75] text-ink-muted md:text-[16px]"></p><span class="mt-4 inline-flex rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-accent"></span></div></div></div>`;
        const h3 = wrap.querySelector("h3");
        const p = wrap.querySelector("p");
        const badge = wrap.querySelector("span.mt-4");
        if (h3) h3.textContent = item.title;
        if (p) p.textContent = item.description;
        if (badge) badge.textContent = item.perk;
        btn.appendChild(wrap);
        return btn;
      };

      let max = 0;
      pin.appendChild(probe);
      for (let activeIdx = 0; activeIdx < n; activeIdx += 1) {
        probe.replaceChildren();
        items.forEach((item, i) => {
          probe.appendChild(i === activeIdx ? expanded(item) : collapsed(item));
        });
        max = Math.max(max, probe.scrollHeight);
      }
      probe.remove();

      if (max > 0 && Math.abs(max - listMinHRef.current) > 1) {
        listMinHRef.current = max;
        list.style.setProperty("--use-cases-list-h", `${max}px`);
        const wrap = pin.querySelector<HTMLElement>(".use-cases-intro-wrap");
        wrap?.style.setProperty("--use-cases-list-h", `${max}px`);
        if (refreshPin && !userLock.current) {
          window.clearTimeout(refreshTimer);
          refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 280);
        }
      }
    };

    const onResize = () => measure(false);
    const onMqChange = () => measure(true);
    measure(true);
    window.addEventListener("resize", onResize);
    mq.addEventListener("change", onMqChange);
    const t = window.setTimeout(() => measure(true), 450);

    return () => {
      window.removeEventListener("resize", onResize);
      mq.removeEventListener("change", onMqChange);
      window.clearTimeout(t);
      window.clearTimeout(refreshTimer);
      list.style.removeProperty("--use-cases-list-h");
      pin.querySelector<HTMLElement>(".use-cases-intro-wrap")?.style.removeProperty("--use-cases-list-h");
    };
  }, [items, n]);

  return (
    <div
      ref={pinRef}
      className="use-cases-pin flex min-w-0 flex-col justify-center overflow-visible py-12 md:py-14 lg:justify-center lg:py-6"
    >
      <div ref={fitRef} className="pin-fit-inner w-full min-w-0">
      <div className="use-cases-pin-grid container-site grid min-w-0 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="use-cases-intro-wrap lg:col-span-5">
          <SiteSplitIntro
            className="use-cases-intro !static lg:!static lg:top-auto"
          label={label}
          lines={[title, <span key="a" className="text-ink-muted">{titleAccent}</span>]}
          description={subtitle}
          footer={<p className="label-mono text-[11px] leading-relaxed text-ink-muted">{scrollHint}</p>}
          />
        </div>

        <div ref={listRef} className="use-cases-list flex flex-col gap-3 lg:col-span-7">
          {items.map((item, i) => {
            const Icon = item.icon;
            const isActive = active === i;
            return (
              <button
                key={item.title}
                type="button"
                data-spy-item
                onClick={() => pick(i)}
                aria-expanded={isActive}
                className={`group relative w-full overflow-hidden rounded-2xl border px-6 py-5 text-left transition-[border-color,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:px-8 md:py-6 ${isActive
                  ? "border-accent/35 bg-white/90 shadow-[0_28px_60px_-40px_rgba(49,91,255,0.35)]"
                  : "border-light-border bg-paper-2/40 hover:border-accent/20 hover:bg-white/60"
                  }`}
              >
                {isActive ? (
                  <span
                    className="pointer-events-none absolute inset-y-3 left-0 w-[3px] rounded-full bg-accent"
                    aria-hidden
                  />
                ) : null}
                <div className="flex items-start gap-4">
                  <span
                    className={`grid shrink-0 place-items-center rounded-xl border transition-all duration-500 ${isActive
                      ? "h-12 w-12 border-accent/30 bg-accent/10 text-accent"
                      : "h-10 w-10 border-light-border bg-paper text-ink-muted group-hover:text-accent"
                      }`}
                  >
                    <Icon size={isActive ? 22 : 18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3
                      className={`site-accordion-title heading ${isActive ? "is-open text-[22px] tracking-[-0.03em] md:text-[26px]" : "text-[17px] text-ink"
                        }`}
                    >
                      {item.title}
                    </h3>
                    <div className="expand use-cases-expand" data-open={isActive ? "true" : "false"}>
                      <div>
                        <p className="mt-3 text-[15px] leading-[1.75] text-ink-muted md:text-[16px]">
                          {item.description}
                        </p>
                        <span className="mt-4 inline-flex rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                          {item.perk}
                        </span>
                      </div>
                    </div>
                    <p
                      className={`use-cases-perk-collapsed mt-1 truncate font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted transition-[opacity,max-height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? "max-h-0 opacity-0" : "max-h-8 opacity-100"
                        }`}
                      aria-hidden={isActive}
                    >
                      {item.perk}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      </div>
    </div>
  );
}
