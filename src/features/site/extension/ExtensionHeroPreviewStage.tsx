import { VscodeExtensionHeroPreview } from "@/features/site/components/vscode/VscodeExtensionHeroPreview";

/** Flat hero mock — no tilt, glow, or extra chrome. */
export function ExtensionHeroPreviewStage() {
  return (
    <div className="hero-ide-stage relative mx-auto w-full max-w-[min(100%,700px)] lg:ml-auto">
      <div className="flex min-h-[300px] flex-col overflow-hidden rounded-2xl shadow-[0_24px_60px_-28px_rgba(0,0,0,0.55)] ring-1 ring-white/10 sm:min-h-[360px] lg:min-h-[420px]">
        <VscodeExtensionHeroPreview
          animated
          variant="extension-hero"
          className="min-h-0 flex-1 rounded-none ring-0"
        />
      </div>
    </div>
  );
}