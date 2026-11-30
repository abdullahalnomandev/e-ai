"use client";

import { useEffect } from "react";
import { reportThrownError } from "@/shared/lib/error-reporter";
import { handleSessionEnded } from "@/shared/lib/backend/session-ended";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if ((error as { status?: number }).status === 401) handleSessionEnded();
    reportThrownError(error, {
      type: "RouteError",
      subType: error.digest ?? "route",
      location: window.location.pathname,
      source: "boundary",
    });
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 p-8 text-center">
      <h2 className="text-lg font-semibold">Something went wrong</h2>
      <p className="max-w-md text-sm text-muted-foreground">
        This page encountered an error. You can try again or go back.
      </p>
      <button
        type="button"
        className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground"
        onClick={() => reset()}
      >
        Try again
      </button>
    </div>
  );
}
