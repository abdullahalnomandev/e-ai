"use client";

import {
  ArrowUpRight,
  Globe,
  Handshake,
  Headphones,
  Mail,
  Phone,
  Shield,
  Users,
} from "lucide-react";
import { ContactInquiryForm } from "@/features/site/components/legal/ContactInquiryForm";
import { SiteDarkCtaSection } from "@/features/site/components/SiteDarkCtaSection";
import { Footer } from "@/features/site/components/Footer";
import { PillButton } from "@/features/site/components/ui/Button";
import { EuryBentoCard } from "@/features/site/components/ui/EuryBentoCard";
import { LiquidEdge } from "@/features/site/components/ui/LiquidEdge";
import { CONTACT_CHANNEL_COLOR, CONTACT_TOPIC_COLORS, SiteIconMark } from "@/features/site/components/ui/SiteIconMark";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { useSiteRoutes } from "@/features/site/hooks/useSiteCopy";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import { getPublicSiteContact } from "@/shared/lib/public-site-contact";
import type { LucideIcon } from "lucide-react";

const TOPIC_ICONS: LucideIcon[] = [Headphones, Users, Handshake, Shield];

function publicSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  return fromEnv && fromEnv.length > 0 ? fromEnv : "https://hub.eury.ai";
}

function displayHost(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url.replace(/^https?:\/\//, "");
  }
}

export function ContactUsPage() {
  const { legalPages, hero } = useContent();
  const page = legalPages.contact;
  const routes = useSiteRoutes();
  const localizedPath = useLocalizedPath();
  const registerPath = localizedPath("/register");
  const contact = getPublicSiteContact();
  const siteUrl = publicSiteUrl();
  const siteHost = displayHost(siteUrl);
  const phoneDigits = contact.phone.replace(/\s/g, "");

  const channels = [
    {
      key: "email",
      icon: Mail,
      label: page.emailLabel,
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    ...(contact.phone
      ? [
          {
            key: "phone",
            icon: Phone,
            label: page.phoneLabel,
            value: contact.phone,
            href: `tel:${phoneDigits}`,
          },
        ]
      : []),
    {
      key: "website",
      icon: Globe,
      label: page.websiteLabel,
      value: siteHost,
      href: siteUrl,
    },
  ];

  return (
    <main data-legal-page className="site-contact-page bg-paper">
      <section
        data-nav-theme="light"
        className="site-provider-hero site-compare-hero relative overflow-hidden bg-paper pb-16 pt-24 md:pb-24 md:pt-32"
      >
        <div className="container-site relative z-1">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
            <div className="lg:col-span-7">
              <Reveal kind="drift" mount>
                <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
                  <span className="h-px w-8 bg-accent" aria-hidden />
                  {page.label}
                </p>
                <MaskLines
                  trigger="mount"
                  className="heading max-w-3xl text-[44px] leading-[0.98] tracking-[-0.045em] text-ink sm:text-[52px] md:text-[64px]"
                  lines={[page.title, <span key="accent" className="text-ink-muted">{page.titleAccent}</span>]}
                />
                <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{page.intro}</p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <PillButton href={`mailto:${contact.email}`} label={contact.email} tone="solid" size="md" />
                  <PillButton href="#contact-form" label={page.formAnchorCta} tone="outline" size="md" />
                </div>
              </Reveal>
            </div>

            <Reveal kind="drift" mount delay={0.1} className="lg:col-span-5">
              <div className="relative">
                <div
                  className="site-provider-hero__preview-glow pointer-events-none absolute -inset-4 rounded-[28px] opacity-90 blur-3xl"
                  aria-hidden
                />
                <div className="site-contact-hero-panel site-compare-savings relative overflow-hidden p-6 md:p-8">
                  <div className="flex items-center justify-between gap-3 border-b border-light-border pb-5">
                    <p className="label-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      {page.heroPanelSectionLabel}
                    </p>
                    <span className="label-mono shrink-0 rounded-full border border-accent/20 bg-accent/[0.06] px-2.5 py-1 text-[10px] uppercase tracking-[0.1em] text-accent">
                      {page.heroBadge}
                    </span>
                  </div>

                  <dl className="mt-6">
                    <dt className="label-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      {page.heroPanelStatLabel}
                    </dt>
                    <dd className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="heading text-[48px] leading-none tracking-[-0.05em] text-ink md:text-[56px]">
                        {page.heroPanelTitle}
                      </span>
                      <span className="text-[15px] font-medium text-ink-muted md:text-[16px]">{page.heroPanelTitleUnit}</span>
                    </dd>
                  </dl>

                  <p className="mt-4 text-[14px] leading-relaxed text-ink-muted md:text-[15px]">{page.responseNote}</p>

                  <a
                    href={`mailto:${contact.email}`}
                    className="site-contact-hero-panel__email group mt-7 flex items-center gap-4 rounded-2xl border border-accent/30 bg-accent/[0.06] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-[border-color,background] duration-300 hover:border-accent/45 hover:bg-accent/[0.09] md:px-5 md:py-4"
                  >
                    <SiteIconMark icon={Mail} size="md" tone="color" colorVariant={0} />
                    <span className="min-w-0 flex-1">
                      <span className="label-mono block text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                        {page.emailLabel}
                      </span>
                      <span className="mt-0.5 block truncate text-[15px] font-semibold tracking-tight text-ink md:text-[16px]">
                        {contact.email}
                      </span>
                    </span>
                    <ArrowUpRight size={18} className="shrink-0 text-ink-muted transition-colors group-hover:text-accent" aria-hidden />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <LiquidEdge color="var(--paper-2)" seed={2.85} className="h-[52px] md:h-[88px]" />

      <section
        id="contact-form"
        data-nav-theme="light"
        className="site-contact-bento relative scroll-mt-24 overflow-hidden bg-paper-2 py-20 md:py-28"
      >
        <div className="container-site relative z-1">
          <Reveal kind="drift">
            <p className="label-mono mb-4 flex items-center gap-3 text-ink-muted">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {page.label}
            </p>
            <h2 className="heading max-w-2xl text-[32px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[40px] md:text-[48px]">
              {page.formTitle}
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-muted md:text-[16px]">{page.formLead}</p>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12 xl:gap-14">
            <div className="lg:col-span-7 lg:order-2">
              <Reveal kind="rise" delay={0.06}>
                <ContactInquiryForm title="" lead="" />
              </Reveal>
            </div>

            <aside className="flex flex-col gap-8 lg:col-span-5 lg:order-1">
              <Reveal kind="rise">
                <ul className="flex flex-col gap-3">
                  {channels.map((channel) => (
                    <li key={channel.key}>
                      <a
                        href={channel.href}
                        className="site-contact-channel group flex items-center gap-4 rounded-2xl border border-light-border bg-paper p-4 md:p-5"
                        rel={channel.key === "website" ? "noopener noreferrer" : undefined}
                        target={channel.key === "website" ? "_blank" : undefined}
                      >
                        <SiteIconMark
                          icon={channel.icon}
                          size="md"
                          tone="color"
                          colorVariant={CONTACT_CHANNEL_COLOR[channel.key as keyof typeof CONTACT_CHANNEL_COLOR]}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="label-mono block text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                            {channel.label}
                          </span>
                          <span className="mt-1 block text-[14px] font-medium leading-snug text-ink">{channel.value}</span>
                        </span>
                        <ArrowUpRight
                          size={16}
                          className="shrink-0 text-ink-muted/40 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                          aria-hidden
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal kind="rise" delay={0.08}>
                <div>
                  <h3 className="label-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">{page.topicsGridTitle}</h3>
                  <ul className="mt-4 grid items-stretch gap-3 sm:grid-cols-2">
                    {page.topics.map((topic, i) => {
                      const Icon = TOPIC_ICONS[i] ?? Headphones;
                      return (
                        <li key={topic.title} className="flex min-h-0 flex-col">
                          <EuryBentoCard
                            as="button"
                            type="button"
                            showAmbientGlow={false}
                            onClick={() => {
                              document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
                            }}
                            className="site-why-card--fluid h-full w-full cursor-pointer p-5 text-left md:p-6"
                          >
                            <div className="mb-4 flex items-start justify-between gap-2">
                              <SiteIconMark
                                icon={Icon}
                                size="sm"
                                tone="color"
                                colorVariant={CONTACT_TOPIC_COLORS[i % CONTACT_TOPIC_COLORS.length]}
                              />
                              <span className="label-mono text-[10px] tracking-[0.12em] text-ink-muted/80">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                            </div>
                            <p className="line-clamp-2 text-[14px] font-semibold leading-snug text-ink">{topic.title}</p>
                            <p className="mt-2 line-clamp-3 flex-1 text-[13px] leading-[1.6] text-ink-muted">{topic.description}</p>
                          </EuryBentoCard>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <SiteDarkCtaSection
        id="contact-cta"
        kicker={page.ctaKicker}
        headlineLines={[page.ctaHeadline, <span key="accent" className="text-dark-muted">{page.ctaHeadlineAccent}</span>]}
        description={page.ctaDescription}
        trackCtaProgress={false}
        showLiquidEdge={false}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <PillButton href={registerPath} label={hero.primaryCta} tone="glass" size="lg" />
          <PillButton href={routes.home} label={page.backToHome} tone="outline-dark" size="lg" />
        </div>
      </SiteDarkCtaSection>

      <Footer />
    </main>
  );
}
