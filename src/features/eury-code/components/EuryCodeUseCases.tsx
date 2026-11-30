"use client";

import { Building2, Code2, GraduationCap, Users } from "lucide-react";
import { useContent } from "@/shared/components/LocaleProvider";
import { StaggerContainer, StaggerItem } from "@/shared/components/ui/FadeIn";
import { FloatingOrbs } from "@/shared/components/ui/FloatingOrbs";
import { SectionHeaderSplit } from "@/shared/components/ui/SectionHeaderSplit";
import { EuryCodeUseCasesPersonas } from "@/features/site/eury-code/EuryCodeUseCasesPersonas";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";

const icons = [GraduationCap, Code2, Users, Building2];

export function EuryCodeUseCases({ siteHeaders = false }: { siteHeaders?: boolean }) {
  const { euryCode } = useContent();
  const { useCases } = euryCode;
  const { product } = useSiteCopy();

  if (siteHeaders) {
    return (
      <section
        id="use-cases"
        data-nav-theme="light"
        className="relative scroll-mt-20 overflow-visible bg-paper pb-14 pt-12 md:pb-20 md:pt-16 lg:pb-16 lg:pt-6"
      >
        <EuryCodeUseCasesPersonas
          label={useCases.label}
          title={useCases.title}
          titleAccent={useCases.titleAccent}
          subtitle={useCases.subtitle}
          scrollHint={product.work.scrollHint}
          items={useCases.items.map((item, i) => ({
            ...item,
            icon: icons[i],
          }))}
        />
      </section>
    );
  }

  return (
    <section id="use-cases" className="relative overflow-hidden py-10 md:py-24 section-glow">
      <FloatingOrbs />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeaderSplit
          label={useCases.label}
          title={
            <>
              {useCases.title}{" "}
              <span className="gradient-text-purple">{useCases.titleAccent}</span>
            </>
          }
          subtitle={useCases.subtitle}
          illustration="useCases"
          imageOn="right"
        />

        <StaggerContainer className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {useCases.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <StaggerItem key={item.title}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-theme bg-surface p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/40 hover:bg-card">
                  <div className="relative mb-5 inline-flex w-fit rounded-xl bg-accent/10 p-3.5 text-accent transition-all duration-300 group-hover:scale-110">
                    <Icon size={24} />
                  </div>
                  <h3 className="relative mb-2 text-lg font-semibold">{item.title}</h3>
                  <p className="relative flex-1 text-sm leading-relaxed text-muted">{item.description}</p>
                  <span className="relative mt-6 inline-flex w-fit rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    {item.perk}
                  </span>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
