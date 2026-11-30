"use client";

import {
  CreditCard,
  Wallet,
  Layers,
  Sparkles,
  Zap,
  History,
  Rocket,
  MapPin,
} from "lucide-react";
import { useContent } from "@/shared/components/LocaleProvider";
import type { Messages } from "@/locales/types";
import { Marquee } from "@/shared/components/ui/Marquee";
import { LiquidEdge } from "@/features/site/components/ui/LiquidEdge";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { EuryBentoCard } from "@/features/site/components/ui/EuryBentoCard";

const icons = [
  CreditCard,
  Wallet,
  Layers,
  Sparkles,
  Zap,
  History,
  Rocket,
  MapPin,
];

function WhyCard({
  feature,
  Icon,
  index,
}: {
  feature: Messages["whyChooseUs"][number];
  Icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
  index: number;
}) {
  return (
    <EuryBentoCard className="h-full w-[19.5rem] shrink-0 p-6 md:p-7">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="relative inline-flex rounded-xl border border-light-border bg-paper-2/90 p-3 text-accent transition-transform duration-300 group-hover:scale-110 group-hover:border-accent/30">
          <Icon size={20} strokeWidth={1.75} />
        </div>
        <span className="label-mono text-[11px] tracking-[0.12em] text-ink-muted/80">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="heading mb-2.5 text-[18px] leading-snug text-ink md:text-[19px]">{feature.title}</h3>
      <p className="text-[14px] leading-[1.65] text-ink-muted md:text-[15px]">{feature.description}</p>
    </EuryBentoCard>
  );
}

export function WhyEurySection() {
  const { sections, product } = useSiteCopy();
  const { whyChooseUs } = useContent();
  const why = sections.whyChooseUs;

  return (
    <section
      id="why"
      data-nav-theme="light"
      className="relative flex scroll-mt-20 flex-col overflow-hidden bg-paper pb-10 pt-10 md:pb-12 md:pt-14"
    >
      <LiquidEdge color="var(--paper-2)" seed={2.9} className="h-[44px] shrink-0 md:h-[72px]" />
      <div className="container-site relative z-10 shrink-0">
        <div className="mb-10 md:mb-12 lg:mb-14">
          <Reveal kind="drift">
            <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {why.label}
            </p>
          </Reveal>
          <MaskLines
            className="heading text-[44px] leading-[0.96] tracking-[-0.045em] text-ink sm:text-[64px] md:text-[84px]"
            lineWrapClassName="mask-line-wrap block overflow-hidden pb-[0.1em] -mb-[0.1em]"
            lines={[
              product.headlines.why.primary,
              <span key="accent" className="text-ink-muted">{product.headlines.why.accent}</span>,
            ]}
          />
          <Reveal kind="blur" delay={0.12} className="mt-6 max-w-xl">
            <p className="text-[16px] text-ink-muted md:text-[17px]">{why.description}</p>
          </Reveal>
        </div>
      </div>

      <div
        className="relative z-10 flex w-full flex-1 flex-col justify-center py-6 md:py-10 [@media(min-width:1024px)_and_(min-height:700px)]:min-h-0 [@media(min-width:1024px)_and_(min-height:700px)]:py-0"
      >
        <Reveal kind="drift" delay={0.06} className="w-full [&_.marquee-track]:gap-5">
          <Marquee speed={40}>
            {whyChooseUs.map((feature, i) => {
              const Icon = icons[i % icons.length];
              return <WhyCard key={feature.title} feature={feature} Icon={Icon} index={i} />;
            })}
          </Marquee>
        </Reveal>
      </div>
    </section>
  );
}
