"use client";

import { ProductVisual } from "@/features/site/components/work/ProductVisual";
import type { Project } from "@/features/site/data/projects";

/** Fixed-height shell so absolute `EuryProductFrame` previews paint correctly. */
export function ProductVisualEmbed({
  project,
  className = "",
  tall = false,
}: {
  project: Project;
  className?: string;
  /** Shorter frame for side-by-side (process step 02). */
  tall?: boolean;
}) {
  return (
    <div
      className={`product-visual-embed relative w-full overflow-hidden ${tall ? "product-visual-embed--tall" : "product-visual-embed--standard"} ${className}`}
    >
      <ProductVisual project={project} variant="stage" className="absolute inset-0 h-full w-full" />
    </div>
  );
}
