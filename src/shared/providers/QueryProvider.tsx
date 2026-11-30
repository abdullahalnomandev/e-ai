"use client";

import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { reportCaughtError } from "@/shared/lib/error-reporter";
import { ApiError } from "@/shared/lib/backend/client";
import { handleSessionEnded, onSessionEnded } from "@/shared/lib/backend/session-ended";

function isUnauthorized(error: unknown): boolean {
  return error instanceof ApiError && error.status === 401;
}

export function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(() => {
    const created =
      new QueryClient({
        queryCache: new QueryCache({
          onError: (error, query) => {
            if (isUnauthorized(error)) handleSessionEnded();
            reportCaughtError(error, {
              type: "QueryError",
              subType: "query",
              location: String(query.queryHash),
              source: "query",
            });
          },
        }),
        mutationCache: new MutationCache({
          onError: (error, _variables, _context, mutation) => {
            if (isUnauthorized(error)) handleSessionEnded();
            reportCaughtError(error, {
              type: "MutationError",
              subType: "mutation",
              location: mutation.options.mutationKey
                ? JSON.stringify(mutation.options.mutationKey)
                : window.location.pathname,
              source: "query",
            });
          },
        }),
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            retry: (count, error) => !isUnauthorized(error) && count < 1,
          },
        },
      });
    onSessionEnded(() => created.clear());
    return created;
  });

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
