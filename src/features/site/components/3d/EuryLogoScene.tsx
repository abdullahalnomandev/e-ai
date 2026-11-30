"use client";

import { useEffect, useRef } from "react";
import "@/features/site/styles/eury-logo-scene.css";
import {
  ensureEuryLogoSceneRuntime,
  type EuryLogoSceneHandle,
} from "@/features/site/components/3d/loadEuryLogoScene";

type Props = {
  onReady?: () => void;
  /** Section that receives hover like the full-viewport HTML demo (default: `#hero`). */
  pointerRootId?: string;
  /** Hide wire box and glass blobs — logo on transparent canvas only. */
  logoOnly?: boolean;
  /** Omit glass blobs but keep wire frame when not `logoOnly`. */
  hideBlobs?: boolean;
};

/**
 * Same DOM + script as public/eury-logo-scene.html (hover, pause/play, wireframe, blobs).
 * `.embed` only removes the HTML page backdrop so the hero background shows through.
 */
export function EuryLogoScene({
  onReady,
  pointerRootId = "hero",
  logoOnly = false,
  hideBlobs = false,
}: Props) {
  const stageRef = useRef<HTMLElement>(null);
  const handleRef = useRef<EuryLogoSceneHandle | null>(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let cancelled = false;
    const pointerRoot = document.getElementById(pointerRootId);

    void ensureEuryLogoSceneRuntime().then(() => {
      if (cancelled || !stageRef.current || !window.initEuryLogoScene) return;
      handleRef.current = window.initEuryLogoScene(stageRef.current, {
        transparentBg: true,
        logoOnly,
        hideBlobs,
        pointerRoot,
        onReady: () => onReadyRef.current?.(),
      });
    });

    return () => {
      cancelled = true;
      handleRef.current?.dispose();
      handleRef.current = null;
    };
  }, [pointerRootId, logoOnly, hideBlobs]);

  return (
    <main
      ref={stageRef}
      className={`eury-logo-scene scene embed logo-only h-full w-full min-h-0`}
      aria-label="Animated Eury logo"
    >
      <canvas
        role="img"
        aria-label="Animated Eury logo"
      />
      <img className="fallback" alt="Eury logo" width={220} height={227} />
      <button
        className="motion"
        type="button"
        aria-pressed="false"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        Pause motion
      </button>
    </main>
  );
}
