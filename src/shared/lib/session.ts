"use client";

/**
 * The landing site has no signed-in state: authentication lives in the product app
 * (`NEXT_PUBLIC_APP_URL`). Components keep the same `useAuth()` shape and always see a visitor.
 */
export type LandingUser = { id: string; name: string; email: string };

export function useAuth(): {
  user: LandingUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
} {
  return { user: null, isAuthenticated: false, isLoading: false };
}
