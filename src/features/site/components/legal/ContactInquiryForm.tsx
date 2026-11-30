"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { useContent, useLocale, useLocalizedPath } from "@/shared/components/LocaleProvider";
import { backendFetch } from "@/shared/lib/backend/client";
import {
  attributionForServer,
  buildUserData,
  stashPrefillEmail,
  track,
  type LeadType,
} from "@/shared/lib/tracking";

type ContactInquiryFormProps = {
  title: string;
  lead: string;
};

const fieldClass =
  "site-contact-field w-full rounded-xl border border-light-border/90 bg-white/95 px-4 py-3 text-[14px] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-ink-muted/50 focus:border-accent/50 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-accent/14";

const CONTACT_TOPIC_LEAD: Record<string, LeadType> = {
  general: "support",
  billing: "support",
  account: "support",
  technical: "support",
  desktop_extension: "support",
  business_team: "business",
  partnerships: "business",
  privacy: "support",
  feedback: "support",
  other: "support",
};

export function ContactInquiryForm({ title, lead }: ContactInquiryFormProps) {
  const { legalPages } = useContent();
  const fields = legalPages.contact.formFields;
  const localizedPath = useLocalizedPath();
  const locale = useLocale();
  const router = useRouter();
  const started = useRef(false);
  const [error, setError] = useState("");

  const onFirstInput = () => {
    if (started.current) return;
    started.current = true;
    track("sign_up_start", { method: "email", form_location: "home_contact" });
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "");
    const phone = String(data.get("phone") ?? "");
    const topic = String(data.get("interest") ?? "general");
    const interest = CONTACT_TOPIC_LEAD[topic] ?? "support";
    const topicLabel = fields.topicOptions.find((o) => o.value === topic)?.label ?? topic;
    const rawMessage = String(data.get("message") ?? "");
    const message = topicLabel ? `Topic: ${topicLabel}\n\n${rawMessage}` : rawMessage;
    if (!email.includes("@")) {
      track("form_error", { form_location: "home_contact", error_type: "invalid_email", error_code: "400" });
      setError(fields.emailLabel);
      return;
    }
    try {
      const response = await backendFetch("/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email,
          phone,
          interest,
          message,
          locale,
          attribution: attributionForServer(),
        }),
      });
      if (!response.ok) throw new Error(String(response.status));
      const body = (await response.json()) as { id: string };
      track("generate_lead", {
        event_id: `ld_${body.id}`,
        lead_type: interest,
        form_location: "home_contact",
        user_data: await buildUserData(email, phone, null),
      });
      stashPrefillEmail(email);
      router.push(`${localizedPath("/register")}${window.location.search}`);
    } catch (err) {
      track("form_error", {
        form_location: "home_contact",
        error_type: "server",
        error_code: err instanceof Error ? err.message : "500",
      });
      setError(fields.submit);
    }
  }

  return (
    <div
      data-glow
      className="site-contact-form-premium glow-border relative overflow-hidden rounded-[28px] border border-light-border/90 bg-white/90 shadow-[0_40px_100px_-48px_rgba(17,19,24,0.38)] backdrop-blur-xl"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/55 to-transparent"
        aria-hidden
      />
      {title || lead ? (
        <div className="site-contact-form-premium__header relative border-b border-light-border/70 px-7 py-8 md:px-10 md:py-9">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            aria-hidden
            style={{
              background:
                "radial-gradient(ellipse 80% 70% at 100% 0%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 55%)",
            }}
          />
          <div className="relative">
            {title ? (
              <h2 className="heading text-[26px] tracking-[-0.035em] text-ink md:text-[30px]">{title}</h2>
            ) : null}
            {lead ? (
              <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-ink-muted md:text-[15px]">{lead}</p>
            ) : null}
          </div>
        </div>
      ) : null}
      <div className="px-7 py-8 md:px-10 md:py-10">
        <form
          id="contact-form"
          className="flex flex-col gap-5"
          onSubmit={onSubmit}
          onFocusCapture={onFirstInput}
          onChangeCapture={onFirstInput}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label-mono mb-2.5 block text-[10px] uppercase tracking-[0.14em] text-ink-muted" htmlFor="contact-name">
                {fields.nameLabel}
              </label>
              <input
                id="contact-name"
                className={fieldClass}
                type="text"
                name="name"
                placeholder={fields.namePlaceholder}
                required
                autoComplete="name"
              />
            </div>
            <div>
              <label className="label-mono mb-2.5 block text-[10px] uppercase tracking-[0.14em] text-ink-muted" htmlFor="contact-email">
                {fields.emailLabel}
              </label>
              <input
                id="contact-email"
                className={fieldClass}
                type="email"
                name="email"
                placeholder={fields.emailPlaceholder}
                required
                autoComplete="email"
              />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label-mono mb-2.5 block text-[10px] uppercase tracking-[0.14em] text-ink-muted" htmlFor="contact-phone">
                {fields.phoneLabel}
              </label>
              <input
                id="contact-phone"
                className={fieldClass}
                type="tel"
                name="phone"
                placeholder={fields.phonePlaceholder}
                autoComplete="tel"
              />
            </div>
            <div>
              <label className="label-mono mb-2.5 block text-[10px] uppercase tracking-[0.14em] text-ink-muted" htmlFor="contact-interest">
                {fields.topicLabel}
              </label>
              <select
                id="contact-interest"
                className={`${fieldClass} cursor-pointer appearance-none bg-size-[1rem] bg-position-[right_0.85rem_center] bg-no-repeat pr-11`}
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%236b7280' stroke-width='1.5' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                }}
                name="interest"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  {fields.topicPlaceholder}
                </option>
                {fields.topicOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="label-mono mb-2.5 block text-[10px] uppercase tracking-[0.14em] text-ink-muted" htmlFor="contact-message">
              {fields.messageLabel}
            </label>
            <textarea
              id="contact-message"
              className={`${fieldClass} min-h-[152px] resize-y !py-3`}
              name="message"
              placeholder={fields.messagePlaceholder}
              rows={5}
              required
            />
          </div>
          <div className="flex flex-col gap-5 border-t border-light-border/80 pt-7 lg:flex-row lg:items-center lg:justify-between">
            <button
              type="submit"
              className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full border border-ink bg-ink px-9 py-4 text-[14px] font-medium text-paper transition-all duration-500 hover:border-accent hover:bg-accent lg:w-auto"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-accent/0 via-white/10 to-accent/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 cursor-pointer" aria-hidden />
              <span className="relative">{fields.submit}</span>
              <ArrowUpRight size={17} className="relative transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </button>
            {error ? <p className="text-sm text-accent-orange">{error}</p> : null}
            <p className="max-w-sm text-[12px] leading-relaxed text-ink-muted lg:text-right">
              {fields.termsPrefix}{" "}
              <Link href={localizedPath("/terms")} className="font-medium text-ink underline-offset-2 hover:text-accent hover:underline">
                {fields.terms}
              </Link>{" "}
              {fields.and}{" "}
              <Link href={localizedPath("/privacy")} className="font-medium text-ink underline-offset-2 hover:text-accent hover:underline">
                {fields.privacy}
              </Link>
              .
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
