/**
 * Landing sites do not ship the product's error-reporting pipeline.
 * These helpers keep the original call sites intact and only log to the console.
 */
type ErrorContext = {
  type?: string;
  subType?: string;
  location?: string;
  source?: string;
  extra?: Record<string, unknown>;
  priority?: unknown;
  [key: string]: unknown;
};

export function reportThrownError(error: unknown, ctx: ErrorContext = {}): void {
  if (process.env.NODE_ENV !== "production") console.error(ctx.type ?? "Error", error);
}

export function reportCaughtError(error: unknown, ctx: ErrorContext = {}): void {
  reportThrownError(error, ctx);
}
