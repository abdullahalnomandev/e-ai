import { getBackendUrl } from "@/shared/lib/backend/config";
import { parseApiErrorBody, ApiError } from "@/shared/lib/backend/client";
import { reportCaughtError } from "@/shared/lib/error-reporter";
import type { DesktopRelease } from "../types";

export async function fetchDesktopVersion(): Promise<DesktopRelease | null> {
  const path = "/code/version";
  try {
    // Never cached: the moment a release goes live, the next visitor gets its links. A cached
    // answer (this used to be kept for five minutes) hands out the previous version's download.
    const response = await fetch(`${getBackendUrl()}${path}`, { cache: "no-store" });
    if (!response.ok) {
      const body = await parseApiErrorBody(response);
      reportCaughtError(new ApiError(body), {
        type: "DesktopVersionError",
        location: `GET ${path}`,
        source: "http",
      });
      return null;
    }
    return (await response.json()) as DesktopRelease;
  } catch (error) {
    reportCaughtError(error, {
      type: "DesktopVersionError",
      location: `GET ${path}`,
      source: "http",
    });
    return null;
  }
}
