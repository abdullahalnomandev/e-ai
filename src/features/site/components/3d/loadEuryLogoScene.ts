const THREE_URL = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";

let threePromise: Promise<void> | null = null;
let bootPromise: Promise<void> | null = null;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const el = document.createElement("script");
    el.src = src;
    el.async = true;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(el);
  });
}

export async function ensureEuryLogoSceneRuntime(): Promise<void> {
  if (typeof window === "undefined") return;
  if (!threePromise) {
    threePromise = loadScript(THREE_URL);
  }
  if (!bootPromise) {
    bootPromise = loadScript("/eury-logo-scene.boot.js?v=9");
  }
  await threePromise;
  await bootPromise;
}

export type EuryLogoSceneHandle = {
  dispose: () => void;
  setRunning: (run: boolean) => void;
  togglePause?: () => void;
};

export type EuryLogoSceneOptions = {
  /** Strip HTML page backdrop only; JS behavior matches the standalone file. */
  transparentBg?: boolean;
  /** Logo + lighting only — no wire box or glass blobs (e.g. contact CTA). */
  logoOnly?: boolean;
  /** Keep wire frame but omit the two glass blobs (hero). */
  hideBlobs?: boolean;
  /** Track pointer over this element (e.g. #hero) like the full-page HTML stage. */
  pointerRoot?: HTMLElement | null;
  onReady?: () => void;
};

declare global {
  interface Window {
    initEuryLogoScene?: (stage: HTMLElement, options?: EuryLogoSceneOptions) => EuryLogoSceneHandle;
  }
}
