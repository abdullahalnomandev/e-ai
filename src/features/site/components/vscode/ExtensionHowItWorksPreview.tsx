"use client";

import type { ReactNode } from "react";
import { Download, ExternalLink, LogIn } from "lucide-react";
import { VscodeExtensionHeroPreview } from "@/features/site/components/vscode/VscodeExtensionHeroPreview";
import { EuryLogo } from "@/shared/components/EuryLogo";

export type ExtensionHowScene = "install" | "signin" | "chat" | "upgrade";

type Props = {
  scene: ExtensionHowScene;
  animated?: boolean;
  className?: string;
};

function ChromeDots() {
  return (
    <div className="absolute left-3 top-1/2 flex -translate-y-1/2 gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
    </div>
  );
}

function WindowFrame({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex h-full min-h-0 w-full flex-col overflow-hidden rounded-[18px] bg-[#1e1e1e] ring-1 ring-black/10 ${className}`}
      aria-hidden
    >
      <div className="relative flex h-8 shrink-0 items-center justify-center border-b border-black/40 bg-[#323233] px-3">
        <ChromeDots />
        <span className="truncate font-sans text-[11px] text-white/55">{title}</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      <div className="flex h-6 shrink-0 items-center justify-between border-t border-black/50 bg-[#007acc] px-2 font-sans text-[9px] text-white/95">
        <span>main*</span>
        <span>TypeScript · UTF-8</span>
      </div>
    </div>
  );
}

function InstallScene() {
  return (
    <WindowFrame title="Extensions — Marketplace">
      <div className="flex min-h-0 flex-1 flex-col bg-[#252526] p-4 font-sans">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Extensions</p>
        <div className="mt-3 rounded border border-white/10 bg-[#3c3c3c] px-3 py-2 text-[11px] text-white/50">
          Search extensions… <span className="text-white/80">Eury</span>
        </div>
        <div className="mt-4 rounded-lg border border-black/40 bg-[#2d2d2d] p-3">
          <div className="flex gap-3">
            <EuryLogo size={40} className="h-10 w-10 shrink-0 rounded-lg shadow-sm ring-1 ring-black/10" />
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-semibold text-white/95">Eury</p>
              <p className="text-[10px] text-white/45">AI sidebar · multi-model · Eury account</p>
              <p className="mt-1 text-[9px] text-[#febc2e]">★★★★★</p>
            </div>
          </div>
          <button
            type="button"
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded bg-[#0e639c] py-1.5 text-[11px] font-medium text-white"
            tabIndex={-1}
          >
            <Download size={12} aria-hidden />
            Install
          </button>
        </div>
        <p className="mt-auto text-[9px] text-white/35">VS Code · Cursor · compatible editors</p>
      </div>
    </WindowFrame>
  );
}

function SignInScene() {
  return (
    <WindowFrame title="auth.service.ts — eury-app">
      <div className="flex min-h-0 flex-1">
        <div className="min-w-0 flex-1 bg-[#1e1e1e] p-4 font-mono text-[10px] text-white/30 sm:text-[11px]">
          <p>
            <span className="text-[#569cd6]">export async function</span>{" "}
            <span className="text-[#dcdcaa]">refreshSession</span>()
          </p>
          <p className="mt-2 text-white/20">// Sign in to unlock sidebar</p>
        </div>
        <aside className="flex w-[48%] max-w-[200px] shrink-0 flex-col border-l border-black/50 bg-[#252526] p-4 font-sans">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white/90">
            <EuryLogo size={16} className="h-4 w-4 shrink-0 rounded-[4px] ring-1 ring-white/10" />
            Eury
          </div>
          <div className="mt-6 flex flex-1 flex-col items-center justify-center text-center">
            <LogIn className="mb-3 text-accent" size={28} strokeWidth={1.5} aria-hidden />
            <p className="text-[12px] font-medium text-white/90">Sign in with Eury</p>
            <p className="mt-1 text-[10px] leading-relaxed text-white/45">Same account as hub.eury.ai</p>
            <span className="mt-4 w-full rounded bg-accent py-2 text-[11px] font-semibold text-white">
              Continue
            </span>
            <p className="mt-3 font-mono text-[9px] text-white/35">credits · models · history sync</p>
          </div>
        </aside>
      </div>
    </WindowFrame>
  );
}

function UpgradeScene() {
  return (
    <WindowFrame title="Eury sidebar — eury-app">
      <div className="flex min-h-0 flex-1 flex-col bg-[#252526] p-4 font-sans">
        <div className="flex items-center gap-1.5 border-b border-black/40 pb-2 text-[11px] font-semibold text-white/90">
          <EuryLogo size={16} className="h-4 w-4 shrink-0 rounded-[4px] ring-1 ring-white/10" />
          Eury · chat ready
        </div>
        <p className="mt-4 rounded-md border border-accent/25 bg-accent/10 px-3 py-2 text-[11px] leading-relaxed text-white/85">
          Sidebar works for daily coding. Need agent mode, terminal, or full filesystem?
        </p>
        <div className="mt-4 rounded-lg border border-white/10 bg-[#1e1e1e] p-3">
          <p className="text-[11px] font-semibold text-white/90">Eury Desktop</p>
          <p className="mt-1 text-[10px] text-white/45">Same subscription · upgrade anytime</p>
          <span className="mt-3 flex items-center gap-1 text-[10px] font-medium text-accent">
            Open desktop app
            <ExternalLink size={11} aria-hidden />
          </span>
        </div>
        <p className="mt-auto text-[9px] text-white/35">Extension stays installed — optional path</p>
      </div>
    </WindowFrame>
  );
}

/** Step-specific mock for extension how-it-works (not the same frame every step). */
export function ExtensionHowItWorksPreview({ scene, animated = false, className = "" }: Props) {
  if (scene === "chat") {
    return (
      <VscodeExtensionHeroPreview
        animated={animated}
        className={`vscode-ext-preview--live h-full min-h-0 rounded-none ring-0 ${className}`}
      />
    );
  }

  const live = animated ? " vscode-ext-preview--live" : "";

  return (
    <div className={`h-full min-h-0 ${live} ${className}`}>
      {scene === "install" ? <InstallScene /> : null}
      {scene === "signin" ? <SignInScene /> : null}
      {scene === "upgrade" ? <UpgradeScene /> : null}
    </div>
  );
}
