"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  fetchBillingPlans,
  fetchModelPricing,
  type BillingPlan,
  type PublicModelPricing,
} from "@/features/docs/api/pricing";
import {
  SHORT_TIER,
  columnLabel,
  findCell,
  formatCell,
  normalizePricing,
  pickOption,
  speedLabel,
  tierLabels,
} from "@/features/docs/lib/pricing-cells";
/** The team plan is priced per seat, so the docs show it separately. */
function isOrganizationPlanSlug(slug: string): boolean {
  return slug === "teams" || slug === "team";
}
import { useLocalizedPath } from "@/shared/components/LocaleProvider";
import { Bullets, Callout, DocH2, DocTable, P } from "./DocBlocks";

type Loaded<T> = { state: "loading" } | { state: "error" } | { state: "ready"; data: T };

function useLoaded<T>(load: () => Promise<T>): Loaded<T> {
  const [value, setValue] = useState<Loaded<T>>({ state: "loading" });
  useEffect(() => {
    let cancelled = false;
    load()
      .then((data) => !cancelled && setValue({ state: "ready", data }))
      .catch(() => !cancelled && setValue({ state: "error" }));
    return () => {
      cancelled = true;
    };
    // `load` is a module-level function.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return value;
}

const usd = (cents: number) =>
  `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 === 0 ? 0 : 2, maximumFractionDigits: 2 })}`;

/** The plan's monthly AI credit in US dollars (stored in USD micros); 0 when it has none. */
function includedDollars(plan: BillingPlan): number {
  const micros = plan.limits.aiUsageCreditUsdMicros;
  return typeof micros === "number" && micros > 0 ? micros / 1_000_000 : 0;
}

/** The cheapest paid plan is the base the others are measured against. */
function baseOf(plans: BillingPlan[]): BillingPlan | undefined {
  return plans
    .filter((plan) => plan.priceUsd > 0 && includedDollars(plan) > 0)
    .sort((a, b) => a.priceUsd - b.priceUsd)[0];
}

/** "Limited" for a free plan, "Base" for the cheapest paid one, "2.5x Base" and so on above it. */
function includedUsage(plan: BillingPlan, base: BillingPlan | undefined): string {
  const dollars = includedDollars(plan);
  if (dollars === 0) return "—";
  if (plan.priceUsd === 0) return "Limited";
  if (!base) return `$${dollars}`;
  const ratio = dollars / includedDollars(base);
  const label = ratio === 1 ? "Base" : `${Number(ratio.toFixed(2))}x Base`;
  return isOrganizationPlanSlug(plan.slug) ? `${label} per seat` : label;
}

function monthlyPrice(plan: BillingPlan): string {
  return plan.priceUsd > 0 ? `${usd(plan.priceUsd)}/mo` : "Free";
}

function yearlyPrice(plan: BillingPlan): string {
  if (!plan.priceUsdYearly) return "—";
  return `${usd(plan.priceUsdYearly)}/yr`;
}

/** Well-known vendors, by the name an admin gives the provider, and the site whose icon marks them. */
const PROVIDER_SITES: Record<string, string> = {
  openai: "openai.com",
  claude: "anthropic.com",
  anthropic: "anthropic.com",
  google: "google.com",
  gemini: "google.com",
  xai: "x.ai",
  grok: "x.ai",
  meta: "meta.com",
  deepseek: "deepseek.com",
  glm: "z.ai",
  "z.ai": "z.ai",
  zai: "z.ai",
  mistral: "mistral.ai",
  bedrock: "aws.amazon.com",
};

/** The vendor's icon, or its first letter where the vendor is not one we know. */
function ProviderMark({ provider }: { provider: string }) {
  const [failed, setFailed] = useState(false);
  const site = PROVIDER_SITES[provider.trim().toLowerCase()];
  if (!site || failed) {
    return (
      <span
        className="flex size-[18px] shrink-0 items-center justify-center rounded-[5px] bg-black/[0.06] text-[10px] font-semibold uppercase text-muted dark:bg-white/10"
        aria-hidden="true"
      >
        {provider.trim().charAt(0)}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://www.google.com/s2/favicons?domain=${site}&sz=64`}
      alt=""
      width={18}
      height={18}
      className="size-[18px] shrink-0 rounded-[5px]"
      onError={() => setFailed(true)}
    />
  );
}

function ToggleGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex max-w-full flex-wrap gap-1 rounded-full bg-black/[0.05] p-1 dark:bg-white/[0.07]">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
          className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-[13px] transition-colors ${
            option.id === value
              ? "bg-background font-medium text-foreground shadow-sm"
              : "text-muted hover:text-foreground"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** One model's price book: speed and context toggles, one tile per token class it is priced for. */
function ModelCard({ model }: { model: PublicModelPricing }) {
  const [speedChoice, setSpeed] = useState<string>();
  const [tierChoice, setTier] = useState<string>();

  const tierIds = model.tiers.map((tier) => tier.id);
  const speed = pickOption(model.speeds, speedChoice, "standard");
  const tier = pickOption(tierIds, tierChoice, SHORT_TIER);
  const labels = tierLabels(model.tiers);
  const anyDerived = model.columns.some((column) => findCell(model, column, speed, tier)?.derived);

  return (
    <section className="rounded-xl border border-theme p-4 sm:p-5" aria-label={`${model.name} pricing`}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <ProviderMark provider={model.provider} />
          <h3 className="min-w-0 break-words font-semibold">{model.name}</h3>
          <span className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[12px] text-muted dark:bg-white/10">
            {model.provider}
          </span>
        </div>
        <div className="flex max-w-full flex-wrap gap-2">
          {model.speeds.length > 1 && (
            <ToggleGroup
              label="Speed"
              value={speed}
              onChange={setSpeed}
              options={model.speeds.map((id) => ({ id, label: speedLabel(id) }))}
            />
          )}
          {model.tiers.length > 1 && (
            <ToggleGroup
              label="Context"
              value={tier}
              onChange={setTier}
              options={model.tiers.map((t) => ({ id: t.id, label: labels[t.id] ?? t.id }))}
            />
          )}
        </div>
      </div>
      {model.columns.length === 0 ? (
        <p className="mt-4 text-sm text-muted">No prices are set for this model.</p>
      ) : (
        <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {model.columns.map((column) => {
            const cell = findCell(model, column, speed, tier);
            return (
              <div
                key={`${column.tokenClass}:${column.cacheTtl}`}
                className="min-w-0 rounded-lg bg-black/[0.035] px-3 py-2.5 dark:bg-white/[0.05]"
              >
                <dt className="text-[12px] text-muted">{columnLabel(column)}</dt>
                <dd className={`mt-0.5 text-[17px] font-medium tabular-nums ${cell ? "" : "text-muted-dim"}`}>
                  {formatCell(cell)}
                  {cell?.derived && (
                    <span title="Calculated from this model's rate card" className="ml-1 align-super text-[11px] text-muted">
                      *
                    </span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      )}
      {anyDerived && (
        <p className="mt-3 text-[12px] text-muted">* Calculated from the model&apos;s rate card.</p>
      )}
    </section>
  );
}

/** Every model, grouped by provider; each card carries its own toggles. */
function ModelCards({ models }: { models: PublicModelPricing[] }) {
  return (
    <div className="my-6 space-y-3">
      {models.map((model) => (
        <ModelCard key={model.modelId} model={model} />
      ))}
    </div>
  );
}

function Status({ loaded, what }: { loaded: Loaded<unknown>; what: string }) {
  if (loaded.state === "loading") {
    return <div className="my-5 h-32 animate-pulse rounded-xl border border-theme bg-surface-elevated/40" aria-busy="true" />;
  }
  if (loaded.state === "error") {
    return <Callout>{what} could not be loaded just now. Refresh the page to try again.</Callout>;
  }
  return null;
}

export function PricingDocs() {
  const localizedPath = useLocalizedPath();
  const plans = useLoaded(fetchBillingPlans);
  const models = useLoaded(async () => normalizePricing(await fetchModelPricing()));

  const teams = plans.state === "ready" ? plans.data.find((plan) => plan.slug === "teams") : undefined;

  return (
    <>
      <P>
        Eury plans include a monthly amount of AI usage. Beyond that, each model is charged at its
        own price per million tokens. All prices are in US dollars.
      </P>

      <DocH2 id="plans">Plans</DocH2>
      <Status loaded={plans} what="Plans" />
      {plans.state === "ready" && (
        <DocTable
          caption="Eury plans"
          head={["Plan", "Price", "Yearly", "Included usage", "Free trial"]}
          rows={plans.data.map((plan) => [
            plan.name,
            monthlyPrice(plan),
            yearlyPrice(plan),
            includedUsage(plan, baseOf(plans.data)),
            plan.trialDays > 0 ? `${plan.trialDays} days` : "—",
          ])}
        />
      )}
      {plans.state === "ready" && (
        <ul className="mb-6 list-[square] space-y-3 pl-6 text-base leading-[1.8] marker:text-muted-dim">
          {plans.data
            .filter((plan) => plan.features.length > 0)
            .map((plan) => (
              <li key={plan.id} className="pl-1">
                <strong>{plan.name}.</strong>{" "}
                {plan.description ? `${plan.description.replace(/\.$/, "")}. ` : ""}
                {plan.features.join(", ")}.
              </li>
            ))}
        </ul>
      )}
      {plans.state === "ready" && baseOf(plans.data) && (
        <P>
          Base is the usage included with {baseOf(plans.data)?.name}:{" "}
          <strong>${includedDollars(baseOf(plans.data)!)} a month</strong>. Other plans are shown as a
          multiple of it.
        </P>
      )}
      <P>
        Compare and choose a plan on the{" "}
        <Link href={localizedPath("/#pricing")} className="text-accent underline underline-offset-2">
          pricing page
        </Link>
        , or change yours any time under Settings, Billing &amp; Invoices.
      </P>

      <DocH2 id="included-usage">Included usage</DocH2>
      <P>
        Each plan includes an amount of AI usage that refreshes every billing cycle. A request uses
        it up at the price of the model that handled it:
      </P>
      <Bullets
        items={[
          <>
            <strong>Input tokens</strong> are what you send: your message, the conversation so far and
            any attached files.
          </>,
          <>
            <strong>Output tokens</strong> are what the model writes back, including reasoning on
            models that think before answering.
          </>,
          <>
            <strong>Cached input</strong>, where a model offers it, is billed at the lower cache rate
            shown in the table below.
          </>,
        ]}
      />

      <DocH2 id="models">Models</DocH2>
      <P>Prices are per one million tokens, in US dollars. Use the toggles to see a model at another speed or prompt length. A dash means the model has no price for that option.</P>
      <Status loaded={models} what="Model prices" />
      {models.state === "ready" && models.data.length === 0 && (
        <Callout>No models are available right now.</Callout>
      )}
      {models.state === "ready" && models.data.length > 0 && <ModelCards models={models.data} />}

      <DocH2 id="teams">Teams</DocH2>
      <P>
        Teams is billed per seat, and every seat comes with the plan&apos;s included usage. Members
        share one organization, its projects and its billing.
      </P>
      {teams && (
        <DocTable
          caption="Teams seat pricing"
          head={["Seat", "Monthly", "Yearly"]}
          rows={[
            ["Standard", teams.priceUsd > 0 ? `${usd(teams.priceUsd)}/seat` : "—", teams.priceUsdYearly ? `${usd(teams.priceUsdYearly)}/seat` : "—"],
            ...(teams.priceUsdPremiumSeat
              ? [["Premium", `${usd(teams.priceUsdPremiumSeat)}/seat`, teams.priceUsdPremiumSeatYearly ? `${usd(teams.priceUsdPremiumSeatYearly)}/seat` : "—"]]
              : []),
          ]}
        />
      )}

      <DocH2 id="running-out-of-credit">Running out of credit</DocH2>
      <P>
        Eury warns you in the app when your credit is running low. If it runs out, a request does not
        go through and you are told why, with a way to add credit or upgrade your plan.
      </P>

      <DocH2 id="faq">FAQ</DocH2>
      <h3 className="mb-1 mt-6 font-semibold">How is a request priced?</h3>
      <P>Input and output tokens at the model&apos;s price per million tokens, as listed above.</P>
      <h3 className="mb-1 mt-6 font-semibold">Can I use more than one model?</h3>
      <P>Yes. Switch models whenever you like; each request is priced by the model that answered it.</P>
      <h3 className="mb-1 mt-6 font-semibold">Which currency do you charge in?</h3>
      <P>US dollars.</P>
    </>
  );
}
