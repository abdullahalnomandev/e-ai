import type {
  ModelPricing,
  PricingCell,
  PublicModelPricing,
  PublicPricingResponse,
} from "@/features/docs/api/pricing";

export const SHORT_TIER = "short";

export type PriceColumn = PublicModelPricing["columns"][number];

const TOKEN_LABELS: Record<string, string> = {
  input: "Input",
  output: "Output",
  cache_read: "Cached input",
  cache_write: "Cache write",
  cache_storage: "Cache storage",
  reasoning: "Reasoning",
};

const SPEED_LABELS: Record<string, string> = {
  standard: "Standard",
  batch: "Batch",
  flex: "Flex",
  fast: "Fast",
  ultrafast: "Ultrafast",
};

function titleCase(id: string): string {
  const words = id.replace(/[_-]+/g, " ").trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : id;
}

export function speedLabel(speed: string): string {
  return SPEED_LABELS[speed] ?? titleCase(speed);
}

/** "Cache write 30m"; a 'default' (unknown lifetime) or empty TTL adds no suffix. */
export function columnLabel(column: PriceColumn): string {
  const base = TOKEN_LABELS[column.tokenClass] ?? titleCase(column.tokenClass);
  const ttl = column.cacheTtl;
  return ttl && ttl !== "default" ? `${base} ${ttl}` : base;
}

/** 272000 -> "272K", 1000000 -> "1M". */
export function formatTokens(tokens: number): string {
  if (tokens >= 1_000_000 && tokens % 1_000_000 === 0)
    return `${tokens / 1_000_000}M`;
  if (tokens >= 1000) return `${Number((tokens / 1000).toFixed(1))}K`;
  return String(tokens);
}

/**
 * The label of each context tier: the first is "Short (<=N)" where N is the next
 * threshold; later ones are "Long (>N)", or "Over N" when there are several.
 */
export function tierLabels(
  tiers: PublicModelPricing["tiers"],
): Record<string, string> {
  const labels: Record<string, string> = {};
  tiers.forEach((tier, index) => {
    const next = tiers[index + 1];
    if (index === 0) {
      labels[tier.id] = next
        ? `Short (≤${formatTokens(next.aboveInputTokens)})`
        : "All prompts";
    } else if (tiers.length === 2) {
      labels[tier.id] = `Long (>${formatTokens(tier.aboveInputTokens)})`;
    } else {
      labels[tier.id] = `>${formatTokens(tier.aboveInputTokens)}`;
    }
  });
  return labels;
}

/** The cell for a column at a speed and tier, or undefined when the model has none. */
export function findCell(
  model: Pick<PublicModelPricing, "cells">,
  column: PriceColumn,
  speed: string,
  tier: string,
): PricingCell | undefined {
  return model.cells.find(
    (cell) =>
      cell.speed === speed &&
      cell.contextTier === tier &&
      cell.tokenClass === column.tokenClass &&
      cell.cacheTtl === column.cacheTtl,
  );
}

/** "$1.25", "$0.0125"; "—" for an absent cell. Zero is a real (free) price. */
export function formatCell(cell: PricingCell | undefined): string {
  if (!cell || !Number.isFinite(cell.usd)) return "—";
  if (cell.usd === 0) return "$0";
  return `$${cell.usd.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 6 })}`;
}

/** Keep the chosen option when the model offers it, else the first one it does. */
export function pickOption(
  options: string[],
  wanted: string | undefined,
  fallback: string,
): string {
  if (wanted && options.includes(wanted)) return wanted;
  return options[0] ?? fallback;
}

/** Wrap an older flat price list as one-speed, one-tier models so a single view serves both. */
export function fromLegacy(models: ModelPricing[]): PublicModelPricing[] {
  return models.map((model) => {
    const cells: PricingCell[] = [];
    const columns: PriceColumn[] = [];
    const add = (tokenClass: string, cacheTtl: string, usd: number | null) => {
      // The old list showed a zero price as unset.
      if (usd === null || usd === 0) return;
      columns.push({ tokenClass, cacheTtl });
      cells.push({
        speed: "standard",
        contextTier: SHORT_TIER,
        tokenClass,
        cacheTtl,
        usd,
        derived: false,
      });
    };
    add("input", "", model.inputPerMTok);
    add("cache_read", "", model.cacheReadPerMTok);
    add("cache_write", "default", model.cacheWritePerMTok);
    add("output", "", model.outputPerMTok);
    return {
      modelId: model.id,
      name: model.name,
      provider: model.provider,
      version: "legacy",
      speeds: ["standard"],
      tiers: [{ id: SHORT_TIER, aboveInputTokens: 0 }],
      columns,
      cells,
    };
  });
}

/** Either wire shape to the matrix shape; anything else is no models. */
export function normalizePricing(
  raw: PublicPricingResponse | ModelPricing[] | null | undefined,
): PublicModelPricing[] {
  if (Array.isArray(raw)) return fromLegacy(raw);
  if (raw && Array.isArray(raw.models)) return raw.models;
  return [];
}
