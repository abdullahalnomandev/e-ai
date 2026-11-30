"use client";

import { useEffect } from "react";
import { track } from "@/shared/lib/tracking";

export function NotFoundTracker() {
  useEffect(() => {
    track("page_not_found", { page_path: window.location.pathname, status_code: 404 });
  }, []);
  return null;
}
