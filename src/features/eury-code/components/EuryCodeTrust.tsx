"use client";

import { BadgeCheck, CreditCard, Lock, Shield } from "lucide-react";
import { useContent } from "@/shared/components/LocaleProvider";
import { StaggerContainer, StaggerItem } from "@/shared/components/ui/FadeIn";
import { FloatingOrbs } from "@/shared/components/ui/FloatingOrbs";
import { SectionHeaderSplit } from "@/shared/components/ui/SectionHeaderSplit";
import { EuryCodeTrustPerimeter } from "@/features/site/eury-code/EuryCodeTrustPerimeter";

const icons = [Shield, Lock, BadgeCheck, CreditCard];

export function EuryCodeTrust({ siteHeaders = false }: { siteHeaders?: boolean }) {
  const { euryCode } = useContent();
  const { trust } = euryCode;

  if (siteHeaders) {
    return (
      <section
        id="trust"
        data-nav-theme="light"
        className="relative scroll-mt-20 overflow-hidden bg-paper pb-24 pt-20 md:pb-36 md:pt-28"
      >
        <div className="container-site">
          <EuryCodeTrustPerimeter
            label={trust.label}
            title={trust.title}
            titleAccent={trust.titleAccent}
            subtitle={trust.subtitle}
            statusLabels={trust.statusLabels}
            items={trust.items.map((item, i) => ({
              ...item,
              icon: icons[i % icons.length],
            }))}
          />
        </div>
      </section>
    );
  }

  return (
    <section id="trust" className="relative overflow-hidden py-10 md:py-24 section-glow">
      <FloatingOrbs />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeaderSplit
          label={trust.label}
          title={
            <>
              {trust.title}{" "}
              <span className="gradient-text-purple">{trust.titleAccent}</span>
            </>
          }
          subtitle={trust.subtitle}
          illustration="trust"
          imageOn="left"
        />

        <StaggerContainer className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {trust.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <StaggerItem key={item.title}>
                <div className="card h-full p-8 text-center transition-transform duration-300 hover:-translate-y-1">
                  <div className="mx-auto mb-5 inline-flex rounded-xl bg-accent/10 p-4 text-accent">
                    <Icon size={24} />
                  </div>
                  <h3 className="mb-2 font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
