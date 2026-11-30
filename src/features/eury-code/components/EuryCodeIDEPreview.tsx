"use client";

import { Bot, ChevronRight, FileCode2, Folder, Terminal } from "lucide-react";
import { useContent } from "@/shared/components/LocaleProvider";

export function EuryCodeIDEPreview({ live = false, wide = false }: { live?: boolean; wide?: boolean }) {
  const { euryCode } = useContent();
  const { preview } = euryCode;

  return (
    <div
      className={`relative w-full ${wide ? "max-w-none" : "mx-auto max-w-2xl"} ${live ? "hero-ide-preview-live" : ""}`}
    >
      {!live ? (
        <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/20 via-transparent to-accent-orange/10 blur-2xl" />
      ) : null}
      <div className="relative overflow-hidden rounded-2xl border border-theme bg-[#1a1a1e] shadow-2xl shadow-black/40">
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#141418] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <span className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          <span className="ml-2 text-xs text-white/40">Eury Desktop — auth.service.ts</span>
        </div>

        <div className="grid min-h-[320px] grid-cols-[140px_1fr_120px] sm:grid-cols-[140px_1fr_200px] sm:min-h-[380px]">
          <div className="hidden border-r border-white/10 bg-[#121216] p-3 sm:block">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-white/30">
              Explorer
            </p>
            <ul className="space-y-1 text-[11px] text-white/60">
              {preview.files.map((file, i) => (
                <li
                  key={file}
                  className={`flex items-center gap-1.5 rounded px-1.5 py-0.5 ${i === 1 ? "bg-accent/20 text-accent-light" : ""
                    }`}
                >
                  {file.includes(".") ? (
                    <FileCode2 size={12} className="shrink-0 opacity-60" />
                  ) : (
                    <Folder size={12} className="shrink-0 opacity-60" />
                  )}
                  <span className="truncate">{file}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-r border-white/10 p-4 font-mono text-[11px] leading-relaxed text-white/80 sm:text-xs">
            <div>
              <span className="text-purple-400">async function</span>{" "}
              <span className="text-blue-300">refreshToken</span>
              <span className="text-white/50">(</span>
              <span className="text-orange-300">token</span>
              <span className="text-white/50">: </span>
              <span className="text-accent-light">string</span>
              <span className="text-white/50">) {"{"}</span>
            </div>
            <div className="pl-4">
              <span className="text-purple-400">const</span> payload ={" "}
              <span className="text-blue-300">verify</span>
              <span className="text-white/50">(token);</span>
            </div>
            <div className="pl-4">
              <span className="text-purple-400">return</span>{" "}
              <span className="text-blue-300">sign</span>
              <span className="text-white/50">(payload, {"{"} expiresIn: </span>
              <span className="text-accent-orange">&apos;7d&apos;</span>
              <span className="text-white/50"> {"}"});</span>
            </div>
            <div>
              <span className="text-white/50">{"}"}</span>
            </div>
            <div
              className={`mt-3 rounded border border-accent/30 bg-accent/10 px-2 py-1 text-[10px] text-accent-light ${
                live ? "hero-ide-diff-pulse" : ""
              }`}
            >
              +12 −3 · auth.service.ts
            </div>
          </div>

          <div className="flex flex-col bg-[#121216]">
            <div className="border-b border-white/10 px-3 py-2">
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-accent-light">
                <Bot size={12} />
                {preview.agent}
              </div>
            </div>
            <div className="flex-1 space-y-2 overflow-hidden p-3 text-[10px] leading-relaxed sm:text-[11px]">
              <div className="rounded-lg bg-white/5 px-2 py-1.5 text-white/70">
                {preview.userMessage}
              </div>
              <div
                className={`rounded-lg border border-accent/20 bg-accent/5 px-2 py-1.5 text-white/80 ${
                  live ? "hero-ide-agent-reply" : ""
                }`}
              >
                {preview.agentReply}
              </div>
              <div className={`flex items-center gap-1 text-white/40 ${live ? "hero-ide-thinking" : ""}`}>
                <ChevronRight size={10} className={live ? "hero-ide-chevron" : ""} />
                {preview.thinking}
                {live ? <span className="hero-ide-cursor ml-0.5 inline-block h-3 w-0.5 bg-accent/80" aria-hidden /> : null}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-white/10 bg-[#0e0e12] px-4 py-2 font-mono text-[10px] text-accent-light/80">
          <Terminal size={12} className="shrink-0 opacity-60" />
          <span>{preview.terminal}</span>
        </div>
      </div>
    </div>
  );
}
