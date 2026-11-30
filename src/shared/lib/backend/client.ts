import { getBackendFetchBase, getBackendUrl } from "./config";
import { handleUnauthorizedResponse } from "./session-ended";

/** Mirrors backend `ErrorCode.USER_PLAN_RESTRICTED` — a plan-gated feature or cap, not a spent budget. */
export const PLAN_RESTRICTED_ERROR_CODE = 607;
/** Mirrors backend `ErrorCode.USER_USAGE_LIMIT` — a spent budget (AI usage credit exhausted). */
export const USAGE_LIMIT_ERROR_CODE = 601;

let upgradeRequiredHandler: ((message: string) => void) | undefined;
let outOfCreditHandler: ((message: string) => void) | undefined;

/** Registers the single global listener that opens the "upgrade your plan" modal. */
export function registerUpgradeRequiredHandler(
  handler: (message: string) => void,
): void {
  upgradeRequiredHandler = handler;
}

/** Registers the single global listener that opens the "out of credit" modal. */
export function registerOutOfCreditHandler(
  handler: (message: string) => void,
): void {
  outOfCreditHandler = handler;
}

/** Opens the "out of credit" modal from code that handles a failed response itself (chat streams). */
export function notifyOutOfCredit(message: string): void {
  outOfCreditHandler?.(message);
}

export type ApiErrorBody = {
  status: number;
  code?: number;
  error_message?: string;
  user_message?: string;
  message: string;
  rawBody?: unknown;
};

export class ApiError extends Error {
  readonly status: number;
  readonly code?: number;
  readonly errorMessage?: string;
  readonly userMessage?: string;
  readonly rawBody?: unknown;
  reported = false;

  constructor(body: ApiErrorBody) {
    super(body.message);
    this.name = "ApiError";
    this.status = body.status;
    this.code = body.code;
    this.errorMessage = body.error_message;
    this.userMessage = body.user_message;
    this.rawBody = body.rawBody;
  }
}

/**
 * Backend error messages are often written as `SOME_CODE: human text` (a
 * convention used across many modules, e.g. `WEBAGENT_DAILY_QUOTA: you have
 * used every run allowed for today`) with no separate machine-readable code
 * field and no frontend mapping table — the code prefix leaks straight into
 * the UI. Strip it and capitalize what's left, so users see a sentence
 * instead of a constant name.
 */
function humanizeBackendMessage(raw: string): string {
  const match = raw.match(/^[A-Z][A-Z0-9_]{2,}:\s*([\s\S]+)$/);
  const text = match ? match[1] : raw;
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : raw;
}

const reportedResponses = new WeakSet<Response>();

export function wasApiFailureReported(response: Response): boolean {
  return reportedResponses.has(response);
}

export async function parseApiErrorBody(response: Response): Promise<ApiErrorBody> {
  const status = response.status;
  let rawBody: unknown;
  let code: number | undefined;
  let error_message: string | undefined;
  let user_message: string | undefined;
  let message = `Request failed (${status})`;

  try {
    rawBody = await response.clone().json();
    const data = rawBody as {
      code?: number;
      error_message?: string;
      user_message?: string;
      error?: string;
      message?: string | string[];
    };

    if (typeof data.code === "number") code = data.code;
    if (typeof data.error_message === "string" && data.error_message.trim()) {
      error_message = data.error_message.trim();
    }
    if (typeof data.user_message === "string" && data.user_message.trim()) {
      user_message = data.user_message.trim();
      message = user_message;
    } else if (Array.isArray(data.message)) {
      message = data.message[0] ?? message;
    } else if (typeof data.message === "string" && data.message.trim()) {
      message = data.message.trim();
    } else if (typeof data.error === "string" && data.error.trim()) {
      message = data.error.trim();
    } else if (error_message) {
      message = error_message;
    }
  } catch {
    /* non-JSON body */
  }

  return {
    status,
    code,
    error_message,
    user_message,
    message: humanizeBackendMessage(message),
    rawBody,
  };
}

export async function parseApiError(response: Response): Promise<string> {
  const body = await parseApiErrorBody(response);
  return body.message;
}

function isAborted(init: RequestInit): boolean {
  const signal = init.signal;
  return signal?.aborted === true;
}

function shouldReportApiFailure(path: string, method: string): boolean {
  if (path === "/error-reports" && method.toUpperCase() === "POST") {
    return false;
  }
  return true;
}

let reportApiFailureFn:
  | ((
      error: ApiError,
      ctx: { method: string; path: string; correlationId?: string },
    ) => void)
  | undefined;

export function registerApiFailureReporter(
  reporter: (
    error: ApiError,
    ctx: { method: string; path: string; correlationId?: string },
  ) => void,
): void {
  reportApiFailureFn = reporter;
}

async function maybeReportApiFailure(
  response: Response,
  path: string,
  method: string,
  correlationId?: string,
): Promise<void> {
  if (response.ok || !shouldReportApiFailure(path, method)) return;
  if (!reportApiFailureFn) return;

  const body = await parseApiErrorBody(response);
  const error = new ApiError(body);
  const resolvedCorrelationId =
    response.headers.get("X-Request-Id")?.trim() || correlationId;
  reportApiFailureFn(error, {
    method,
    path,
    correlationId: resolvedCorrelationId || undefined,
  });
}

function createRequestId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export async function backendFetch(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  const headers = new Headers(init.headers);
  const method = (init.method ?? "GET").toUpperCase();
  const correlationId =
    headers.get("X-Request-Id")?.trim() || createRequestId();
  headers.set("X-Request-Id", correlationId);

  if (isAborted(init)) {
    return fetch(`${getBackendFetchBase()}${path}`, {
      ...init,
      headers,
      credentials: "include",
      cache: "no-store",
    });
  }

  const response = await fetch(`${getBackendFetchBase()}${path}`, {
    ...init,
    headers,
    credentials: "include",
    cache: "no-store",
  });

  if (!response.ok) {
    handleUnauthorizedResponse(response.status, path);
    if (!isAborted(init) && shouldReportApiFailure(path, method)) {
      await maybeReportApiFailure(response, path, method, correlationId);
    }
    reportedResponses.add(response);
  }

  return response;
}

export async function throwIfNotOk(response: Response): Promise<void> {
  if (response.ok) return;
  const body = await parseApiErrorBody(response);
  const error = new ApiError(body);
  if (wasApiFailureReported(response)) {
    error.reported = true;
  }
  if (error.code === PLAN_RESTRICTED_ERROR_CODE) {
    upgradeRequiredHandler?.(error.userMessage || error.message);
  } else if (error.code === USAGE_LIMIT_ERROR_CODE) {
    outOfCreditHandler?.(error.userMessage || error.message);
  }
  throw error;
}

export async function backendFetchJson<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const response = await backendFetch(path, init);
  await throwIfNotOk(response);
  return (await response.json()) as T;
}
