"use client";

import { useEffect, useRef } from "react";
import { motionStore } from "@/features/site/lib/motion";

export type CodeSurfaceVariant = "workspace" | "ask" | "plan" | "agent" | "models" | "ship";

function Chrome({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/10 bg-[#141418] px-4 py-2.5">
      <div className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
      </div>
      <span className="ml-2 truncate font-mono text-[10px] text-white/45 sm:text-[11px]">{title}</span>
    </div>
  );
}

function WorkspacePanel() {
  return (
    <div className="grid min-h-0 flex-1 grid-cols-2 font-mono text-[10px] text-white/80 sm:text-[11px]">
      <div className="border-r border-white/10 bg-[#121216] p-3">
        {["src/", "api/", "auth.service.ts"].map((f, i) => (
          <p key={f} className={i === 2 ? "text-accent" : "text-white/50"}>{f}</p>
        ))}
      </div>
      <div className="p-3">
        <p><span className="text-purple-400">async function</span> <span className="text-sky-300">refresh</span>()</p>
        <p className="mt-2 rounded border border-accent/30 bg-accent/10 px-2 py-1 text-[9px] text-accent">Tab complete · inline edit</p>
      </div>
    </div>
  );
}

function AskPanel() {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2 p-4">
      <p className="rounded-lg bg-white/5 px-3 py-2 text-[11px] text-white/70">@auth.service.ts why does refresh fail?</p>
      <p className="rounded-lg border border-accent/25 bg-accent/5 px-3 py-2 text-[11px] leading-relaxed text-white/85">
        Add clock skew check before sign(payload).
      </p>
    </div>
  );
}

function PlanPanel() {
  return (
    <ol className="min-h-0 flex-1 space-y-2 overflow-y-auto p-4 text-[11px] text-white/80">
      {["Audit auth module", "Extract token service", "Ship behind flag", "Run integration tests"].map((s, i) => (
        <li key={s} className="flex gap-2 rounded-lg border border-white/10 px-3 py-2">
          <span className="font-mono text-accent">{i + 1}.</span>
          <span className="text-white/85">{s}</span>
        </li>
      ))}
    </ol>
  );
}

function ShipPanel() {
  return (
    <div className="min-h-0 flex-1 space-y-1 overflow-y-auto p-4 font-mono text-[11px]">
      <p className="text-white/45">$ pnpm test --filter auth</p>
      <p className="text-emerald-400/95">✓ 42 passed · 0 failed</p>
      <p className="mt-4 text-white/45">$ git status</p>
      <p className="text-white/70">On main · 3 files staged · ready to push</p>
      <p className="mt-4 text-white/45">$ git push</p>
      <p className="text-accent/90">→ merged · CI green</p>
    </div>
  );
}

function AgentPanel() {
  return (
    <div className="grid min-h-0 flex-1 grid-cols-2 gap-0 font-mono text-[10px]">
      <div className="border-r border-white/10 p-3 text-white/60">
        <p className="text-accent">3 files</p>
        <p>auth.service.ts</p>
        <p>session.ts</p>
        <p>auth.spec.ts</p>
      </div>
      <div className="p-3">
        <p className="text-emerald-400/90">+ validateExpiry()</p>
        <p className="text-red-400/80">− legacy path</p>
        <p className="mt-2 text-white/45">✓ 42 tests passed</p>
      </div>
    </div>
  );
}

const MODEL_CHAT: Record<string, string> = {
  GPT: "I'll scaffold the DTO and wire the handler — want tests in the same pass?",
  Claude: "Let's trace the auth flow first, then refactor token refresh with clock skew checks.",
  Gemini: "I compared your API spec with the handler — here's the mismatch on line 42.",
  DeepSeek: "Optimized the query loop; 3 fewer round-trips. Diff is ready to review.",
  Grok: "Pushed a minimal patch — validate expiry before sign(). 42 tests still green.",
};

function ModelsPanel({ activeModel, models }: { activeModel: string; models: string[] }) {
  const chat = MODEL_CHAT[activeModel] ?? MODEL_CHAT.Claude;
  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 sm:grid-cols-5">
      <div className="border-b border-white/10 bg-[#121216] p-3 font-mono text-[10px] text-white/55 sm:border-b-0 sm:border-r sm:col-span-2">
        <p className="mb-2 text-[9px] uppercase tracking-wider text-white/35">Context</p>
        {["chat.thread", "src/api/", "auth.service.ts"].map((f, i) => (
          <p key={f} className={i === 2 ? "text-accent" : undefined}>{f}</p>
        ))}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {models.map((m) => (
            <span
              key={m}
              className={`rounded-full px-2 py-0.5 text-[9px] uppercase tracking-wide transition-all duration-500 ${
                m === activeModel ? "bg-accent text-white" : "bg-white/10 text-white/45"
              }`}
            >
              {m}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-between gap-3 p-4 sm:col-span-3">
        <div className="space-y-2">
          <p className="rounded-lg bg-white/5 px-3 py-2 text-[10px] text-white/65">
            @auth.service.ts — switch model, keep this thread?
          </p>
          <p
            key={activeModel}
            className="models-chat-reply rounded-lg border border-accent/25 bg-accent/10 px-3 py-2.5 text-[11px] leading-relaxed text-white/85"
          >
            <span className="font-mono text-[9px] uppercase tracking-wider text-accent">{activeModel}</span>
            <span className="mt-1 block text-white/85">{chat}</span>
          </p>
        </div>
        <p className="text-[10px] text-white/45">
          Active: <span className="text-accent">{activeModel}</span> · same chat & repo context
        </p>
      </div>
    </div>
  );
}

const TITLES: Record<CodeSurfaceVariant, string> = {
  workspace: "Eury Desktop — workspace",
  ask: "Ask — @auth.service.ts",
  plan: "Plan — migration",
  agent: "Agent — multi-file",
  models: "Models — switch in one click",
  ship: "Terminal — ship",
};

type Props = {
  variant?: CodeSurfaceVariant;
  activeModel?: string;
  models?: string[];
  className?: string;
  tilt?: boolean;
};

const DEFAULT_MODELS = ["GPT", "Claude", "Gemini", "DeepSeek", "Grok"];

export function CodeProductSurface({
  variant = "workspace",
  activeModel = "Claude",
  models = DEFAULT_MODELS,
  className = "",
  tilt = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !tilt || motionStore.reduced) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
      el.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -6}deg`);
    };
    const reset = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", reset);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", reset);
    };
  }, [tilt]);

  const body =
    variant === "ask" ? <AskPanel /> :
    variant === "plan" ? <PlanPanel /> :
    variant === "agent" ? <AgentPanel /> :
    variant === "models" ? <ModelsPanel activeModel={activeModel} models={models} /> :
    variant === "ship" ? <ShipPanel /> :
    <WorkspacePanel />;

  return (
    <div
      ref={ref}
      className={`code-product-surface flex h-full min-h-0 flex-col [perspective:1200px] ${className}`}
      style={{ ["--rx" as string]: "0deg", ["--ry" as string]: "0deg" }}
    >
      <div
        className="code-product-surface-frame flex h-full min-h-[200px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1e] text-white/85 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.75)] transition-transform duration-300 sm:min-h-[240px]"
        style={{ transform: tilt ? "rotateX(var(--rx)) rotateY(var(--ry))" : undefined }}
      >
        <Chrome title={TITLES[variant]} />
        {body}
      </div>
    </div>
  );
}
