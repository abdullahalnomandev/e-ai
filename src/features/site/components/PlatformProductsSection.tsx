"use client";

import Link from "next/link";
import { ProductExploreList } from "@/features/site/components/work/ProductExploreList";
import { MaskLines, Reveal } from "@/features/site/components/ui/Reveal";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";
import { useLocalizedPath } from "@/shared/components/LocaleProvider";

/** Product index with hover previews — sits above Platform stack on the home page. */
export function PlatformProductsSection() {
  const { sections } = useSiteCopy();
  const copy = sections.platformProducts;
  const localizedPath = useLocalizedPath();

  return (
    <section
      id="platform-products"
      data-nav-theme="light"
      className="relative scroll-mt-20 bg-paper pt-20 md:pt-28"
    >
      <div className="container-site mb-4 md:mb-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal kind="drift">
              <p className="label-mono mb-5 flex items-center gap-3 text-ink-muted">
                <span className="h-px w-8 bg-accent" aria-hidden />
                {copy.label}
              </p>
            </Reveal>
            <MaskLines
              className="heading text-[40px] leading-[0.98] tracking-[-0.04em] text-ink md:text-[56px] lg:text-[64px]"
              lines={[copy.title, <span key="a" className="text-ink-muted">{copy.titleAccent}</span>]}
            />
          </div>
          <Reveal kind="blur" delay={0.12} className="lg:col-span-4 lg:pb-2">
            <p className="max-w-sm text-[16px] leading-relaxed text-ink-muted md:text-[17px]">{copy.description}</p>
            <Link
              href={localizedPath("/#work")}
              className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-accent underline-offset-4 transition hover:underline"
            >
              {copy.viewAll} →
            </Link>
          </Reveal>
        </div>
      </div>

      <ProductExploreList
        showFilters={false}
        showListHeader={false}
        previewCount={4}
        className="pb-20 md:pb-24"
      />
    </section>
  );
}