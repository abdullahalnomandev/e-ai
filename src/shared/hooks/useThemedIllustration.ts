"use client";

import { useEffect, useState } from "react";

export function useThemedIllustration(src: string) {
  const [markup, setMarkup] = useState("");

  useEffect(() => {
    let cancelled = false;

    fetch(src)
      .then((res) => res.text())
      .then((raw) => {
        if (!cancelled) setMarkup(raw);
      })
      .catch(() => {
        /* decorative asset; failure is non-critical */
        if (!cancelled) setMarkup("");
      });

    return () => {
      cancelled = true;
    };
  }, [src]);

  return markup;
}
