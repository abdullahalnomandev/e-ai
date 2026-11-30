import { Lock } from "lucide-react";

type Props = {
  title: string;
  url?: string;
  /** Dark hero runway vs light in-page sections */
  tone?: "dark" | "light";
};

function TrafficLights({ size = "md" }: { size?: "sm" | "md" }) {
  const dot = size === "sm" ? "h-2.5 w-2.5" : "h-3 w-3";
  return (
    <>
      <span className={`${dot} rounded-full bg-[#ff5f57] shadow-[inset_0_-1px_0_rgba(0,0,0,0.12)]`} aria-hidden />
      <span className={`${dot} rounded-full bg-[#febc2e] shadow-[inset_0_-1px_0_rgba(0,0,0,0.1)]`} aria-hidden />
      <span className={`${dot} rounded-full bg-[#28c840] shadow-[inset_0_-1px_0_rgba(0,0,0,0.1)]`} aria-hidden />
    </>
  );
}

/** macOS-style window title bar for hub marketing mocks. */
export function AppSurfaceMacTitleBar({ title, url, tone = "dark" }: Props) {
  const dark = tone === "dark";
  const label = url ?? title;

  return (
    <div
      className={`site-app-surface-mac-bar relative flex h-10 shrink-0 items-center gap-3 px-3 sm:h-11 sm:px-4 ${
        dark
          ? "border-b border-white/[0.08] bg-[linear-gradient(180deg,#3d3d42_0%,#2e2e32_48%,#28282c_100%)]"
          : "border-b border-ink/10 bg-[linear-gradient(180deg,#f8f8fa_0%,#ececef_55%,#e6e6ea_100%)]"
      }`}
      aria-hidden
    >
      <div className="flex w-[58px] shrink-0 items-center gap-1.5 sm:gap-2">
        <TrafficLights />
      </div>

      <div className="flex min-w-0 flex-1 justify-center">
        <span
          className={`flex max-w-full items-center gap-1.5 truncate rounded-lg border px-2.5 py-1 font-mono text-[10px] tracking-tight sm:gap-2 sm:px-3 sm:text-[11px] ${
            dark
              ? "border-white/[0.08] bg-black/25 text-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              : "border-ink/10 bg-white/80 text-ink-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(17,19,24,0.04)]"
          }`}
        >
          <Lock size={11} className={dark ? "shrink-0 text-white/35" : "shrink-0 text-ink-muted/70"} strokeWidth={2.25} />
          <span className="truncate">{label}</span>
        </span>
      </div>

      <div className="flex w-[58px] shrink-0 justify-end">
        <span
          className={`hidden truncate text-right text-[10px] font-medium sm:block ${
            dark ? "text-white/40" : "text-ink-muted"
          }`}
        >
          {title}
        </span>
      </div>
    </div>
  );
}