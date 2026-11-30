import { WORK_PRODUCT_PREVIEW } from "@/features/site/work/work-product-preview";

export function WorkProductFlowRibbon({ slug, onDark = false }: { slug: string; onDark?: boolean }) {
  const meta = WORK_PRODUCT_PREVIEW[slug];
  if (!meta) return null;

  return (
    <div
      className={`work-product-flow-ribbon pointer-events-none absolute inset-x-0 top-0 z-30 border-b px-4 py-2.5 ${
        onDark ? "work-product-flow-ribbon--dark" : "work-product-flow-ribbon--light"
      }`}
      aria-hidden
    >
      <p className="work-product-flow-caption flex flex-wrap items-center gap-2 text-[max(11px,1.35cqw)] leading-snug">
        <span className="work-product-flow-step font-mono text-[max(10px,1.2cqw)] font-semibold tracking-widest">
          {meta.step}
        </span>
        <span className="font-medium">{meta.caption}</span>
      </p>
    </div>
  );
}
