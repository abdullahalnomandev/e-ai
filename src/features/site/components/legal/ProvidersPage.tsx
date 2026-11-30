"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/features/site/components/Footer";
import { PillButton } from "@/features/site/components/ui/Button";
import { Reveal } from "@/features/site/components/ui/Reveal";
import { useSiteRoutes } from "@/features/site/hooks/useSiteCopy";
import { providerDetailPageSlug } from "@/features/site/lib/providerSlugs";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import type { Messages } from "@/locales/types";

const MODEL_TAGS: Record<string, string[]> = {
  GPT: ["Reasoning", "Writing", "Code"],
  Claude: ["Long context", "Analysis", "Careful drafts"],
  Gemini: ["Multimodal", "Research", "Documents"],
  DeepSeek: ["Technical", "Value", "Debugging"],
  Grok: ["Fast answers", "Brainstorm", "Explore"],
};

function isFutureModel(model: Messages["models"][number]) {
  return model.provider === "Future models" || model.provider === "ভবিষ্যৎ মডেল";
}

type ProviderGroup = {
  provider: string;
  detailSlug: string;
  models: Messages["models"];
};

export function ProvidersPage() {
  const { legalPages, models, sections } = useContent();
  const page = legalPages.providers;
  const routes = useSiteRoutes();
  const localizedPath = useLocalizedPath();
  const registerPath = localizedPath("/register");
  const providersPath = localizedPath("/providers");

  const { activeProviders, comingSoon } = useMemo(() => {
    const active: ProviderGroup[] = [];
    const seen = new Set<string>();
    let future: Messages["models"][number] | undefined;

    for (const model of models) {
      if (isFutureModel(model)) {
        future = model;
        continue;
      }
      if (seen.has(model.provider)) {
        const group = active.find((g) => g.provider === model.provider);
        group?.models.push(model);
        continue;
      }
      seen.add(model.provider);
      active.push({
        provider: model.provider,
        detailSlug: providerDetailPageSlug(model.provider),
        models: [model],
      });
    }

    return { activeProviders: active, comingSoon: future };
  }, [models]);

  return (
    <main data-legal-page className="bg-paper">
      <section data-nav-theme="light" className="relative scroll-mt-24 bg-paper pb-10 pt-24 md:pb-14 md:pt-32">
        <div className="container-site">
          <Reveal kind="drift">
            <p className="label-mono mb-4 flex items-center gap-3 text-ink-muted">
              <span className="h-px w-8 bg-accent" aria-hidden />
              {page.label}
            </p>
            <h1 className="heading max-w-3xl text-[40px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[48px] md:text-[56px]">
              {page.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-muted md:text-[17px]">{page.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillButton href={`${routes.home}#models-gallery`} label={page.exploreCta} tone="solid" size="md" />
              <PillButton href={registerPath} label={page.workspaceCta} tone="outline" size="md" />
            </div>
          </Reveal>
        </div>
      </section>

      <section data-nav-theme="light" className="border-t border-light-border bg-paper-2 pb-20 pt-12 md:pb-28 md:pt-16">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-4 xl:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="label-mono mb-4 text-[11px] uppercase tracking-[0.1em] text-ink-muted">{page.navTitle}</p>
                <nav aria-label={page.navTitle}>
                  <ul className="flex flex-col gap-1">
                    {activeProviders.map((group) => (
                      <li key={group.detailSlug}>
                        <Link
                          href={`${providersPath}/${group.detailSlug}`}
                          className="flex items-center justify-between gap-3 rounded-xl border border-transparent px-4 py-3 text-[14px] text-ink-muted transition-colors hover:border-light-border hover:bg-paper hover:text-ink"
                        >
                          <span className="font-medium">{group.provider}</span>
                          <ArrowUpRight size={14} className="shrink-0 opacity-60" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <p className="mt-6 text-[13px] leading-relaxed text-ink-muted">{sections.models.description}</p>
              </div>
            </aside>

            <div className="flex flex-col gap-5 lg:col-span-8 xl:col-span-9">
              {activeProviders.map((group, groupIndex) => {
                const flagship = group.models[0];
                const tags = flagship ? MODEL_TAGS[flagship.name] ?? [group.provider] : [];
                const detailHref = `${providersPath}/${group.detailSlug}`;

                return (
                  <Reveal key={group.detailSlug} kind="drift">
                    <article className="group overflow-hidden rounded-2xl border border-light-border bg-paper shadow-[0_24px_64px_-48px_rgba(17,19,24,0.18)] transition-colors hover:border-accent/25">
                      <div className="h-1 w-full bg-accent" aria-hidden />
                      <div className="p-6 md:p-8">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="min-w-0">
                            <p className="label-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                              {String(groupIndex + 1).padStart(2, "0")}
                            </p>
                            <Link
                              href={detailHref}
                              className="heading mt-1 inline-flex items-center gap-2 text-[26px] tracking-[-0.03em] text-ink transition-colors hover:text-accent md:text-[32px]"
                            >
                              {group.provider}
                              <ArrowUpRight
                                size={18}
                                className="opacity-0 transition-opacity group-hover:opacity-100"
                                aria-hidden
                              />
                            </Link>
                            {flagship ? (
                              <p className="mt-1 text-[14px] font-medium text-ink-muted">
                                {page.modelsLabel}: {flagship.name}
                              </p>
                            ) : null}
                          </div>
                          <Link
                            href={detailHref}
                            className="inline-flex items-center gap-1.5 rounded-full border border-light-border bg-paper-2 px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
                          >
                            {page.viewProviderCta}
                            <ArrowUpRight size={14} aria-hidden />
                          </Link>
                        </div>

                        {flagship ? (
                          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-muted md:text-[16px]">
                            {flagship.description}
                          </p>
                        ) : null}

                        {tags.length > 0 ? (
                          <>
                            <p className="label-mono mt-6 mb-2 text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                              {page.strengthsLabel}
                            </p>
                            <ul className="flex flex-wrap gap-2">
                              {tags.map((tag) => (
                                <li
                                  key={tag}
                                  className="rounded-full border border-light-border bg-paper-2 px-3 py-1 text-[12px] text-ink"
                                >
                                  {tag}
                                </li>
                              ))}
                            </ul>
                          </>
                        ) : null}
                      </div>
                    </article>
                  </Reveal>
                );
              })}

              {comingSoon ? (
                <Reveal kind="drift">
                  <article className="rounded-2xl border border-dashed border-light-border bg-paper px-6 py-8 md:px-8">
                    <h2 className="heading text-[20px] tracking-[-0.02em] text-ink md:text-[22px]">{page.comingSoonTitle}</h2>
                    <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-ink-muted">{comingSoon.description}</p>
                  </article>
                </Reveal>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
