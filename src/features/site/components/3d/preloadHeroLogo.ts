import { ensureEuryLogoSceneRuntime } from "@/features/site/components/3d/loadEuryLogoScene";

let bundlePromise: Promise<void> | null = null;

/** Preload Three.js + logo scene boot script before mounting the hero. */
export function preloadHeroLogoBundle(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (bundlePromise) return bundlePromise;

  bundlePromise = Promise.all([
    ensureEuryLogoSceneRuntime(),
    import("@/features/site/components/3d/Hero3D"),
  ]).then(() => undefined);

  return bundlePromise;
}
