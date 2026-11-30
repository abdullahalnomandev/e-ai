"use client";

import { Check, Mail } from "lucide-react";
import Link from "next/link";

type EnterpriseCustomContactCardProps = {
  copy: {
    label: string;
    title: string;
    description: string;
    hero: string;
    cta: string;
    contactFormCta: string;
    emailHint: string;
    emailTopics: readonly string[];
    replyNote: string;
  };
  /** Enterprise plan from the API — overrides the static title/description and adds its features. */
  plan?: { name: string; description: string; features: readonly string[] };
  contactHref: string;
  emailHref: string;
};

export function EnterpriseCustomContactCard({
  copy,
  plan,
  contactHref,
  emailHref,
}: EnterpriseCustomContactCardProps) {
  return (
    <article className="site-pricing-card site-pricing-card--compact site-pricing-card--custom flex min-h-full w-full flex-col rounded-xl p-5 md:p-6">
      <p className="label-mono mb-2.5 flex min-h-[1.125rem] items-center gap-2 text-[10px] uppercase tracking-[0.1em] text-white/75">
        <span className="site-pricing-custom-mark" aria-hidden />
        {copy.label}
      </p>

      <header>
        <h3 className="heading text-[18px] leading-snug text-white">{plan?.name ?? copy.title}</h3>
        <p className="mt-1.5 text-[13px] leading-snug text-white/78">{plan?.description ?? copy.description}</p>
      </header>

      {plan?.features.length ? (
        <ul className="mt-4 flex flex-col gap-2">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-[13px] leading-snug text-white/85">
              <Check size={14} className="mt-0.5 shrink-0 text-white/75" strokeWidth={2} aria-hidden />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <p className="site-pricing-custom-hero heading mt-5 text-[28px] leading-none tracking-tight text-white md:text-[30px]">
        {copy.hero}
      </p>

      <div className="mt-5 flex flex-col gap-2.5">
        <Link href={emailHref} className="site-pricing-custom-cta site-pricing-custom-cta--compact group">
          <Mail size={16} className="shrink-0 opacity-90" aria-hidden />
          <span>{copy.cta}</span>
        </Link>
        <Link href={contactHref} className="site-pricing-custom-cta-secondary site-pricing-custom-cta-secondary--compact">
          {copy.contactFormCta}
        </Link>
      </div>

      <div className="mt-5 flex flex-1 flex-col border-t border-white/15 pt-5">
        <p className="label-mono text-[9px] uppercase tracking-[0.12em] text-white/55">{copy.emailHint}</p>
        <ol className="mt-3 flex flex-col gap-2.5">
          {copy.emailTopics.map((topic, index) => (
            <li key={topic} className="flex items-start gap-2.5 text-[12px] leading-snug text-white/85">
              <span className="site-pricing-custom-step" aria-hidden>
                {index + 1}
              </span>
              <span>{topic}</span>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-white/55">{copy.replyNote}</p>
    </article>
  );
}