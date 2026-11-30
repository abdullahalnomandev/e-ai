"use client";

import { FileUp, Files, Lock, Search, Sparkles, Unplug } from "lucide-react";
import { useLocale } from "@/shared/components/LocaleProvider";

function MiniMacBar({ label, secure = false }: { label: string; secure?: boolean }) {
  return (
    <div className="relative flex h-7 shrink-0 items-center border-b border-white/[0.08] bg-[linear-gradient(180deg,#3d3d42_0%,#2e2e32_48%,#28282c_100%)] px-2.5">
      <span className="flex gap-1">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      </span>
      <span className="absolute inset-x-12 flex justify-center">
        <span className="flex max-w-full items-center gap-1 truncate rounded-md bg-black/25 px-2 py-0.5 font-mono text-[8px] text-white/60 md:text-[8.5px]">
          {secure ? <Lock size={8} className="shrink-0 text-white/35" aria-hidden /> : null}
          <span className="truncate">{label}</span>
        </span>
      </span>
    </div>
  );
}

/** Process step 02 — a browser chat tab and a separate code editor that share nothing. */
export function ChatCodeApartVisual() {
  const en = useLocale() !== "bn";
  const copy = en
    ? {
        browserUrl: "chat.ai-assistant.com",
        editorTitle: "LoginForm.tsx — my-app",
        disconnect: "No shared context",
        userAsk: "Here's my login form — why does submit fail?",
        reply: "I can't see your project. Please paste auth.ts and the API route too.",
        reupload: "auth.ts · upload again",
        editorAi: "New session — describe your task again",
        editorAiHint: "Ask about this file…",
        upload: "Re-upload files",
        explain: "Re-explain the task",
        payTwice: "Pay twice",
      }
    : {
        browserUrl: "chat.ai-assistant.com",
        editorTitle: "LoginForm.tsx — my-app",
        disconnect: "কনটেক্সট আলাদা",
        userAsk: "এটা আমার লগইন ফর্ম — সাবমিট কেন ফেল করছে?",
        reply: "আমি আপনার প্রজেক্ট দেখতে পাচ্ছি না। auth.ts আর API রুটটাও পেস্ট করুন।",
        reupload: "auth.ts · আবার আপলোড",
        editorAi: "নতুন সেশন — কাজটা আবার বলুন",
        editorAiHint: "এই ফাইল নিয়ে জিজ্ঞেস করুন…",
        upload: "ফাইল আবার আপলোড",
        explain: "কাজ আবার ব্যাখ্যা",
        payTwice: "দুইবার পেমেন্ট",
      };

  return (
    <div className="flex h-full min-h-[min(280px,36vh)] flex-col justify-center gap-3 p-2 md:min-h-[min(360px,44vh)] md:p-4">
      <div className="grid flex-1 grid-cols-1 items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-2">
        <div className="flex min-h-[min(200px,28vh)] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#161619] shadow-[0_24px_50px_-28px_rgba(0,0,0,0.8)]">
          <MiniMacBar label={copy.browserUrl} secure />
          <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden p-2.5 text-[9px] leading-snug md:text-[10px]">
            <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-white/[0.08] px-2.5 py-1.5 text-white/90">
              {copy.userAsk}
              <pre className="mt-1.5 overflow-hidden rounded-md bg-black/40 px-2 py-1 font-mono text-[8px] text-white/55 md:text-[8.5px]">
                {"<form onSubmit={login}>\n  <input name=\"email\" />"}
              </pre>
            </div>
            <p className="max-w-[90%] text-white/75">{copy.reply}</p>
            <span className="mt-auto flex w-fit items-center gap-1.5 rounded-md border border-dashed border-accent/50 bg-accent/10 px-2 py-1 text-[8.5px] text-accent md:text-[9px]">
              <FileUp size={11} strokeWidth={1.75} aria-hidden />
              {copy.reupload}
            </span>
          </div>
        </div>

        <div className="flex flex-row items-center justify-center gap-2 md:flex-col md:px-0.5">
          <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" aria-hidden />
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/45 bg-accent/12 text-accent"
            aria-hidden
          >
            <Unplug size={15} strokeWidth={1.75} />
          </span>
          <p className="label-mono max-w-[7rem] text-center text-[8px] uppercase tracking-[0.14em] text-dark-muted md:text-[9px]">
            {copy.disconnect}
          </p>
          <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" aria-hidden />
        </div>

        <div className="flex min-h-[min(200px,28vh)] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#161619] shadow-[0_24px_50px_-28px_rgba(0,0,0,0.8)]">
          <MiniMacBar label={copy.editorTitle} />
          <div className="flex min-h-0 flex-1 overflow-hidden">
            <div className="flex w-6 shrink-0 flex-col items-center gap-2 border-r border-white/[0.07] bg-[#131316] pt-2 text-white/35">
              <Files size={11} aria-hidden />
              <Search size={11} aria-hidden />
            </div>
            <div className="min-w-0 flex-1 overflow-hidden font-mono text-[8.5px] leading-[1.7] md:text-[9px]">
              <p className="border-b border-white/[0.07] bg-[#1b1b1f] px-2 py-1 text-white/70">LoginForm.tsx</p>
              <div className="px-2 pt-1.5">
                <p>
                  <span className="text-violet-300/90">export function</span>{" "}
                  <span className="text-amber-200/90">LoginForm</span>
                  <span className="text-white/50">() {"{"}</span>
                </p>
                <p className="pl-2 text-white/60">
                  <span className="text-fuchsia-300/80">const</span> login = useLogin()
                </p>
                <p className="pl-2 text-white/60">
                  <span className="text-fuchsia-300/80">return</span>{" "}
                  <span className="text-emerald-300/70">&lt;form&gt;</span>
                  <span className="text-white/40">…</span>
                </p>
                <p className="text-white/50">{"}"}</p>
              </div>
            </div>
            <div className="flex w-[42%] shrink-0 flex-col border-l border-white/[0.07] bg-[#1b1b1f] p-2 text-[8.5px] md:text-[9px]">
              <p className="flex items-center gap-1 text-white/70">
                <Sparkles size={10} className="text-violet-300/80" aria-hidden />
                AI
              </p>
              <p className="mt-2 leading-snug text-white/45">{copy.editorAi}</p>
              <p className="mt-auto rounded-md border border-white/10 bg-black/30 px-1.5 py-1 text-white/35">
                {copy.editorAiHint}
              </p>
            </div>
          </div>
        </div>
      </div>

      <ul className="flex flex-wrap justify-center gap-1.5">
        {[copy.upload, copy.explain, copy.payTwice].map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[10px] text-dark-muted md:text-[11px]"
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}
