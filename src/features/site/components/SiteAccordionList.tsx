"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Reveal } from "@/features/site/components/ui/Reveal";

export type SiteAccordionItem = {
  key: string;
  title: string;
  lead?: ReactNode;
  content: ReactNode;
};

type SiteAccordionListProps = {
  items: SiteAccordionItem[];
  idPrefix: string;
  open: number | null;
  onOpen: (index: number | null) => void;
  scrollSpy?: boolean;
};

export function SiteAccordionList({
  items,
  idPrefix,
  open,
  onOpen,
  scrollSpy = false,
}: SiteAccordionListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const userPicked = useRef(false);
  const pickTimer = useRef(0);

  useEffect(() => {
    if (!scrollSpy) return;
    const list = listRef.current;
    if (!list) return;

    const sync = () => {
      if (userPicked.current) return;
      const triggers = list.querySelectorAll<HTMLElement>("[data-acc-trigger]");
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
      onOpen(best);
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [scrollSpy, onOpen, items.length]);

  const pick = (i: number) => {
    userPicked.current = true;
    window.clearTimeout(pickTimer.current);
    pickTimer.current = window.setTimeout(() => {
      userPicked.current = false;
    }, 1200);
    onOpen(open === i ? null : i);
  };

  return (
    <div ref={listRef}>
      <Reveal kind="drift" stagger={0.05}>
        <div className="border-t border-light-border">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.key} className="relative border-b border-light-border">
                {isOpen ? (
                  <span
                    className="absolute -left-px bottom-0 top-0 w-[2px] origin-top animate-[grow_0.7s_cubic-bezier(0.16,1,0.3,1)] bg-accent"
                    aria-hidden
                  />
                ) : null}
                <button
                  type="button"
                  data-acc-trigger
                  id={`${idPrefix}-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${idPrefix}-a-${i}`}
                  onClick={() => pick(i)}
                  className={`group flex w-full items-start gap-3 pl-4 text-left transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:gap-4 md:pl-6 ${isOpen ? "pb-3 pt-6" : "py-5 md:py-6"
                    }`}
                >
                  {item.lead ? (
                    <span
                      className={`label-mono mt-0.5 shrink-0 transition-colors duration-500 ${isOpen ? "text-accent" : "text-ink-muted"
                        }`}
                    >
                      {item.lead}
                    </span>
                  ) : null}
                  <span
                    className={`site-accordion-title heading min-w-0 flex-1 text-ink ${isOpen
                      ? "is-open text-[20px] leading-snug md:text-[24px]"
                      : "text-[17px] leading-snug md:text-[19px]"
                      }`}
                  >
                    {item.title}
                  </span>
                  <span
                    className={`relative ml-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500 ${isOpen ? "rotate-45 border-accent bg-accent text-white" : "border-light-border text-ink"
                      }`}
                    aria-hidden
                  >
                    <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M6 1v10M1 6h10" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                <div
                  id={`${idPrefix}-a-${i}`}
                  role="region"
                  aria-labelledby={`${idPrefix}-q-${i}`}
                  className="expand"
                  data-open={isOpen}
                >
                  <div>
                    <div className="pb-7 pl-4 pr-4 md:pl-6 md:pr-8">{item.content}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}
