import type { ReactNode } from "react";
import { AppSurfaceMacTitleBar } from "@/features/site/apps/AppSurfaceMacTitleBar";

type Props = {
  children: ReactNode;
  className?: string;
  /** Hero runway vs in-section features / how-it-works */
  tone?: "hero" | "section";
  /** Fill parent (how-it-works stage) instead of marketing min-heights */
  fill?: boolean;
  windowTitle: string;
  windowUrl?: string;
};

/** Premium Mac-style frame around hub app mocks. */
export function AppSurfaceMarketingPreviewChrome({
  children,
  className = "",
  tone = "section",
  fill = false,
  windowTitle,
  windowUrl,
}: Props) {
  const sizeClass = fill
    ? "h-full min-h-0"
    : tone === "hero"
      ? "min-h-[min(52vh,340px)] sm:min-h-[400px] lg:min-h-[460px]"
      : "min-h-[300px] sm:min-h-[360px]";

  const bezel =
    tone === "hero"
      ? "site-app-surface-preview-chrome--hero"
      : "site-app-surface-preview-chrome--section";

  const barTone = tone === "hero" ? "dark" : "light";

  return (
    <div
      className={`site-app-surface-preview-chrome hero-ide-shell relative flex flex-col overflow-hidden ${bezel} ${sizeClass} ${className}`}
    >
      <AppSurfaceMacTitleBar title={windowTitle} url={windowUrl} tone={barTone} />

      <div className="relative min-h-0 flex-1 overflow-hidden rounded-b-[inherit]">
        <div
          className="pointer-events-none absolute inset-0 opacity-80"
          aria-hidden
          style={{
            background:
              tone === "hero"
                ? "linear-gradient(145deg, rgba(255,255,255,0.06) 0%, transparent 42%, transparent 58%, color-mix(in srgb, var(--accent) 8%, transparent) 100%)"
                : "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, transparent 28%)",
          }}
        />
        <div className="absolute inset-0 z-[1] flex min-h-0 flex-col">{children}</div>
      </div>
    </div>
  );
}