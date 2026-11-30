"use client";

import { EuryLogoScene } from "@/features/site/components/3d/EuryLogoScene";
import type { SphereQuality, SphereSource } from "./FloatingElements";

type Hero3DProps = {
  source?: SphereSource;
  visible: boolean;
  quality?: SphereQuality;
  reducedMotion?: boolean;
  onSceneReady?: () => void;
};

/** Hero slot — same scene script as eury-logo-scene.html. */
export function Hero3D({ source = "hero", onSceneReady }: Hero3DProps) {
  const pointerRootId = source === "cta" ? "contact" : "hero";

  const logoOnly = source === "cta";

  return (
    <div className="h-full w-full min-h-0">
      <EuryLogoScene
        pointerRootId={pointerRootId}
        logoOnly={logoOnly}
        hideBlobs={!logoOnly}
        onReady={onSceneReady}
      />
    </div>
  );
}
