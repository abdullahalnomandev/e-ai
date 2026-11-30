"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { Files, MessageSquare, Search, Settings2 } from "lucide-react";
import { hasFinePointer, motionStore } from "@/features/site/lib/motion";
import { EuryLogo } from "@/shared/components/EuryLogo";

type PreviewProps = {
  className?: string;
  /** Enables hover-driven motion inside the mock (marketing sections). */
  animated?: boolean;
  /** Full VS Code + Eury chat scene for /extension hero (HTML file, explorer, sidebar). */
  variant?: "default" | "extension-hero";
};

const EDITOR_LINES: { n: number; active?: boolean; body: ReactNode }[] = [
  {
    n: 1,
    body: (
      <>
        <span className="text-[#c586c0]">import</span>{" "}
        <span className="text-[#9cdcfe]">{"{ apiClient }"}</span>{" "}
        <span className="text-[#c586c0]">from</span>{" "}
        <span className="text-[#ce9178]">&quot;@/lib/http&quot;</span>
        <span className="text-white/70">;</span>
      </>
    ),
  },
  { n: 2, body: null },
  {
    n: 3,
    active: true,
    body: (
      <>
        <span className="text-[#569cd6]">export async function</span>{" "}
        <span className="text-[#dcdcaa]">refreshSession</span>
        <span className="text-white/85">() {"{"}</span>
      </>
    ),
  },
  {
    n: 4,
    body: (
      <>
        <span className="text-white/35">··</span>
        <span className="text-[#569cd6]">const</span> <span className="text-[#9cdcfe]">res</span>{" "}
        <span className="text-white/85">=</span> <span className="text-[#569cd6]">await</span>{" "}
        <span className="text-[#dcdcaa]">apiClient</span>
        <span className="text-white/85">.</span>
        <span className="text-[#dcdcaa]">post</span>
        <span className="text-[#ce9178]">(&quot;/auth/refresh&quot;)</span>
        <span className="text-white/85">;</span>
      </>
    ),
  },
  {
    n: 5,
    body: (
      <>
        <span className="text-white/35">··</span>
        <span className="text-[#569cd6]">if</span> <span className="text-white/85">(!res.ok)</span>{" "}
        <span className="text-[#569cd6]">throw new</span> <span className="text-[#4ec9b0]">AuthError</span>
        <span className="text-white/85">();</span>
      </>
    ),
  },
  {
    n: 6,
    body: (
      <>
        <span className="text-white/35">··</span>
        <span className="text-[#569cd6]">return</span> <span className="text-[#9cdcfe]">res</span>
        <span className="text-white/85">.</span>
        <span className="text-[#9cdcfe]">data</span>
        <span className="text-white/85">;</span>
      </>
    ),
  },
  { n: 7, body: <span className="text-white/85">{"}"}</span> },
];

const HTML_EDITOR_LINES: { n: number; active?: boolean; body: ReactNode }[] = [
  {
    n: 1,
    body: (
      <>
        <span className="text-[#569cd6]">&lt;!DOCTYPE</span> <span className="text-[#9cdcfe]">html</span>
        <span className="text-white/85">&gt;</span>
      </>
    ),
  },
  {
    n: 2,
    body: (
      <>
        <span className="text-[#569cd6]">&lt;html</span> <span className="text-[#9cdcfe]">lang</span>
        <span className="text-white/85">=</span>
        <span className="text-[#ce9178]">&quot;en&quot;</span>
        <span className="text-white/85">&gt;</span>
      </>
    ),
  },
  {
    n: 3,
    body: (
      <>
        <span className="text-[#569cd6]">&lt;head&gt;</span>
      </>
    ),
  },
  {
    n: 4,
    body: (
      <>
        <span className="text-white/35">··</span>
        <span className="text-[#569cd6]">&lt;meta</span> <span className="text-[#9cdcfe]">charset</span>
        <span className="text-white/85">=</span>
        <span className="text-[#ce9178]">&quot;UTF-8&quot;</span>
        <span className="text-white/85"> /&gt;</span>
      </>
    ),
  },
  {
    n: 5,
    body: (
      <>
        <span className="text-white/35">··</span>
        <span className="text-[#569cd6]">&lt;title&gt;</span>
        <span className="text-white/88">Uttara Shrimp Market – Fresh</span>
        <span className="text-[#569cd6]">&lt;/title&gt;</span>
      </>
    ),
  },
  {
    n: 6,
    body: (
      <>
        <span className="text-white/35">··</span>
        <span className="text-[#569cd6]">&lt;style&gt;</span>
      </>
    ),
  },
  {
    n: 7,
    body: (
      <>
        <span className="text-white/35">····</span>
        <span className="text-[#d7ba7d]">:root</span>
        <span className="text-white/85"> {"{"} </span>
        <span className="text-[#9cdcfe]">--ink</span>
        <span className="text-white/85">: </span>
        <span className="text-[#ce9178]">#142e32</span>
        <span className="text-white/85">; {"}"}</span>
      </>
    ),
  },
  {
    n: 8,
    body: (
      <>
        <span className="text-white/35">····</span>
        <span className="text-[#d7ba7d]">dialog</span>
        <span className="text-white/85"> {"{"} </span>
        <span className="text-[#9cdcfe]">border</span>
        <span className="text-white/85">:0; </span>
        <span className="text-[#9cdcfe]">padding</span>
        <span className="text-white/85">:0; {"}"}</span>
      </>
    ),
  },
  {
    n: 9,
    body: (
      <>
        <span className="text-white/35">····</span>
        <span className="text-[#d7ba7d]">@media</span>
        <span className="text-white/85"> (</span>
        <span className="text-[#9cdcfe]">max-width</span>
        <span className="text-white/85">: </span>
        <span className="text-[#b5cea8]">820px</span>
        <span className="text-white/85">) {"{"} </span>
        <span className="text-[#d7ba7d]">.hero-grid</span>
        <span className="text-white/85"> {"{}"} {"}"}</span>
      </>
    ),
  },
  {
    n: 10,
    body: (
      <>
        <span className="text-white/35">··</span>
        <span className="text-[#569cd6]">&lt;/style&gt;</span>
      </>
    ),
  },
  { n: 11, body: <span className="text-[#569cd6]">&lt;/head&gt;</span> },
  {
    n: 12,
    body: (
      <>
        <span className="text-[#569cd6]">&lt;body&gt;</span>
      </>
    ),
  },
  {
    n: 13,
    body: (
      <>
        <span className="text-white/35">··</span>
        <span className="text-[#569cd6]">&lt;div</span> <span className="text-[#9cdcfe]">class</span>
        <span className="text-white/85">=</span>
        <span className="text-[#ce9178]">&quot;notice&quot;</span>
        <span className="text-white/85">&gt;</span>
        <span className="text-[#569cd6]">&lt;/div&gt;</span>
      </>
    ),
  },
  {
    n: 14,
    body: (
      <>
        <span className="text-white/35">··</span>
        <span className="text-[#569cd6]">&lt;header&gt;</span>
        <span className="text-[#569cd6]">&lt;nav</span> <span className="text-[#9cdcfe]">class</span>
        <span className="text-white/85">=</span>
        <span className="text-[#ce9178]">&quot;nav wrap&quot;</span>
        <span className="text-white/85">&gt;</span>
        <span className="text-[#569cd6]">&lt;/nav&gt;&lt;/header&gt;</span>
      </>
    ),
  },
  {
    n: 15,
    body: (
      <>
        <span className="text-white/35">··</span>
        <span className="text-[#569cd6]">&lt;main</span> <span className="text-[#9cdcfe]">id</span>
        <span className="text-white/85">=</span>
        <span className="text-[#ce9178]">&quot;top&quot;</span>
        <span className="text-white/85">&gt;</span>
      </>
    ),
  },
  {
    n: 16,
    active: true,
    body: (
      <>
        <span className="text-white/35">····</span>
        <span className="text-[#569cd6]">&lt;section</span> <span className="text-[#9cdcfe]">class</span>
        <span className="text-white/85">=</span>
        <span className="text-[#ce9178]">&quot;hero&quot;</span>
        <span className="text-white/85">&gt;</span>
        <span className="text-[#569cd6]">&lt;/section&gt;</span>
      </>
    ),
  },
  {
    n: 17,
    body: (
      <>
        <span className="text-white/35">····</span>
        <span className="text-[#569cd6]">&lt;section</span> <span className="text-[#9cdcfe]">class</span>
        <span className="text-white/85">=</span>
        <span className="text-[#ce9178]">&quot;perks&quot;</span>
        <span className="text-white/85">&gt;</span>
        <span className="text-[#569cd6]">&lt;/section&gt;</span>
      </>
    ),
  },
  {
    n: 18,
    body: (
      <>
        <span className="text-white/35">····</span>
        <span className="text-[#569cd6]">&lt;section</span> <span className="text-[#9cdcfe]">class</span>
        <span className="text-white/85">=</span>
        <span className="text-[#ce9178]">&quot;section wrap&quot;</span>
        <span className="text-white/85">&gt;</span>
        <span className="text-[#569cd6]">&lt;/section&gt;</span>
      </>
    ),
  },
  {
    n: 19,
    body: (
      <>
        <span className="text-white/35">····</span>
        <span className="text-[#569cd6]">&lt;section</span> <span className="text-[#9cdcfe]">id</span>
        <span className="text-white/85">=</span>
        <span className="text-[#ce9178]">&quot;about&quot;</span> <span className="text-[#9cdcfe]">class</span>
        <span className="text-white/85">=</span>
        <span className="text-[#ce9178]">&quot;story&quot;</span>
        <span className="text-white/85">&gt;</span>
        <span className="text-[#569cd6]">&lt;/section&gt;</span>
      </>
    ),
  },
];

/** Code editor + Eury sidebar mock for marketing (no static screenshots). */
export function VscodeExtensionHeroPreview({
  className = "",
  animated = false,
  variant = "default",
}: PreviewProps) {
  const liveClass = animated ? " vscode-ext-preview--live" : "";
  const hero = variant === "extension-hero";

  return (
    <div
      className={`vscode-ext-preview flex h-full min-h-0 w-full flex-col overflow-hidden rounded-[18px] bg-[#1e1e1e] ring-1 ring-black/10${liveClass}${hero ? " vscode-ext-preview--extension-hero" : ""} ${className}`}
      aria-hidden
    >
      <div className="relative flex h-8 shrink-0 items-center border-b border-black/40 bg-[#323233] px-3">
        <WindowChromeDots />
        <div className="flex min-w-0 flex-1 gap-0.5 overflow-hidden pl-11">
          {hero ? (
            <Tab label="index.html" active htmlIcon />
          ) : (
            <>
              <Tab label="auth.service.ts" active />
              <Tab label="session.store.ts" />
            </>
          )}
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-stretch overflow-hidden">
        <ActivityBar hero={hero} />
        <Explorer hero={hero} />
        <EditorPane hero={hero} />
        <EurySidebar hero={hero} />
      </div>

      <div className="flex h-6 shrink-0 items-center justify-between border-t border-black/50 bg-[#007acc] px-2 font-sans text-[9px] text-white/95">
        <span>{hero ? "main" : "main*"}</span>
        <span className="flex gap-2">
          <span>{hero ? "Ln 16, Col 32" : "Ln 3, Col 12"}</span>
          <span>{hero ? "HTML" : "TypeScript"}</span>
          <span>UTF-8</span>
        </span>
      </div>
    </div>
  );
}

function WindowChromeDots() {
  return (
    <div className="absolute left-3 top-1/2 flex -translate-y-1/2 gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
    </div>
  );
}

function Tab({
  label,
  active,
  htmlIcon,
}: {
  label: string;
  active?: boolean;
  htmlIcon?: boolean;
}) {
  return (
    <div
      className={`flex max-w-[46%] items-center gap-1 truncate rounded-t border border-b-0 px-2 py-0.5 font-sans text-[10px] ${active
        ? "border-black/40 bg-[#1e1e1e] text-white/90"
        : "border-transparent bg-[#2d2d2d] text-white/45"
        }`}
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-sm ${htmlIcon ? "bg-[#e37933]" : "bg-[#e2c08d]"}`}
        aria-hidden
      />
      <span className="truncate">{label}</span>
      {active ? <span className="ml-0.5 shrink-0 text-[9px] text-white/35">×</span> : null}
    </div>
  );
}

function ActivityBar({ hero }: { hero?: boolean }) {
  const items = [
    { Icon: Files, on: true },
    { Icon: Search, on: false },
    { Icon: MessageSquare, on: false },
  ];
  return (
    <div
      className="flex h-full min-h-0 w-11 shrink-0 flex-col items-center self-stretch overflow-hidden border-r border-black/50 bg-[#333333] py-2"
    >
      {items.map(({ Icon, on }, i) => (
        <button
          key={i}
          type="button"
          className={`relative flex w-full justify-center py-2.5 ${on ? "text-white/95" : "text-white/40"}`}
          aria-hidden
        >
          {on ? (
            <span className="absolute left-0 top-1/2 h-6 w-[2px] -translate-y-1/2 bg-white" aria-hidden />
          ) : null}
          <Icon size={16} strokeWidth={1.6} aria-hidden />
        </button>
      ))}
      <div className="min-h-2 flex-1" aria-hidden />
      <div className="relative flex w-full justify-center py-2">
        <span className="absolute left-0 top-1/2 h-7 w-[2px] -translate-y-1/2 bg-white" aria-hidden />
        <EuryLogo size={22} className="rounded-[5px] shadow-sm ring-1 ring-white/10" />
      </div>
      <button type="button" className="flex w-full justify-center py-2.5 text-white/40" aria-hidden>
        <Settings2 size={16} strokeWidth={1.6} aria-hidden />
      </button>
    </div>
  );
}

function Explorer({ hero }: { hero?: boolean }) {
  return (
    <aside
      className={`vscode-ext-explorer h-full min-h-0 shrink-0 self-stretch overflow-hidden border-r border-black/50 bg-[#252526] py-2 ${hero ? "flex w-[100px] flex-col sm:w-[108px]" : "hidden w-[108px] sm:block"}`}
    >
      <p className="px-2 font-sans text-[8px] font-semibold uppercase tracking-wider text-white/35">Explorer</p>
      {hero ? (
        <ul className="mt-1.5 space-y-0.5 px-1 font-sans text-[10px] sm:text-[11px]">
          <li className="px-2 py-0.5 text-[8px] font-semibold uppercase tracking-wide text-white/28">Open Editors</li>
          <li className="truncate px-2 py-0.5 text-white/70">index.html</li>
          <li className="mt-1 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-wide text-white/28">Extension</li>
          <li className="truncate bg-[#37373d] px-3 py-0.5 text-white/92">index.html</li>
        </ul>
      ) : (
        <ul className="mt-2 space-y-0.5 px-1 font-sans text-[11px]">
          <li className="truncate px-2 py-0.5 text-white/40">▼ eury-sass-frontend</li>
          <li className="truncate px-2 py-0.5 text-white/40">▼ src</li>
          <li className="truncate px-3 py-0.5 text-white/40">lib</li>
          <li className="truncate px-3 py-0.5 text-white/40">features</li>
          <li className="truncate bg-[#37373d] px-3 py-0.5 text-white/90">auth.service.ts</li>
          <li className="truncate px-3 py-0.5 text-white/40">session.store.ts</li>
          <li className="truncate px-2 py-0.5 text-white/40">package.json</li>
        </ul>
      )}
    </aside>
  );
}

function EditorPane({ hero }: { hero?: boolean }) {
  const lines = hero ? HTML_EDITOR_LINES : EDITOR_LINES;
  return (
    <div className={`relative min-w-0 flex-1 bg-[#1e1e1e] ${hero ? "flex min-h-0 flex-col overflow-hidden" : ""}`}>
      <div className="flex items-center gap-1.5 border-b border-black/40 px-3 py-1 font-sans text-[9px] text-white/40">
        {hero ? (
          <>
            <span>Extension</span>
            <span>/</span>
            <span className="text-white/70">index.html</span>
          </>
        ) : (
          <>
            <span>src</span>
            <span>/</span>
            <span>api</span>
            <span>/</span>
            <span className="text-white/70">auth.service.ts</span>
          </>
        )}
      </div>
      <MotionPre
        className={`vscode-ext-editor-scroll min-h-0 p-0 font-mono text-[9px] leading-[1.55] antialiased sm:text-[10px] ${hero ? "flex-1 overflow-hidden" : "overflow-hidden lg:text-[11px]"}`}
      >
        <div className={hero ? "vscode-ext-hero-code-track" : undefined}>
          {lines.map((line) =>
            line.body === null ? (
              <div key={line.n} className="flex min-h-[1.55em]" aria-hidden />
            ) : (
              <div
                key={line.n}
                className={`flex gap-0 ${line.active ? "bg-[#264f78]/45" : ""}`}
              >
                <span className="vscode-ext-gutter w-7 shrink-0 select-none pr-1.5 text-right text-[9px] text-white/25 sm:w-8 sm:pr-2 sm:text-[10px]">
                  {line.n}
                </span>
                <span className="min-w-0 flex-1 py-px pr-2 text-white/88 sm:pr-3">{line.body}</span>
              </div>
            ),
          )}
        </div>
        {!hero ? (
          <div className="flex">
            <span className="w-8 shrink-0" aria-hidden />
            <span className="vscode-ext-inline-suggestion mt-2 block rounded border border-dashed border-[#3794ff]/45 bg-[#3794ff]/12 px-2 py-1 text-[9px] text-[#9cdcfe]">
              Eury inline · Accept suggestion
            </span>
          </div>
        ) : null}
      </MotionPre>
    </div>
  );
}

const SIDEBAR_MODELS: { label: string; tint: string; active?: boolean }[] = [
  { label: "GPT", tint: "#a34054" },
  { label: "Claude", tint: "#ff7247", active: true },
  { label: "Gemini", tint: "#38bdf8" },
];

function EurySidebar({ hero }: { hero?: boolean }) {
  return (
    <aside
      className="vscode-ext-eury-sidebar flex h-full min-h-0 w-[126px] shrink-0 flex-col self-stretch overflow-hidden border-l border-black/50 bg-[#252526] sm:w-[148px] md:w-[168px]"
    >
      <div className="flex shrink-0 items-center gap-2 border-b border-black/40 px-2.5 py-2 font-sans text-[10px] font-semibold text-white/90 sm:text-[11px]">
        <EuryLogo size={18} className="rounded-[4px] ring-1 ring-white/10" />
        <span className="min-w-0 flex-1 truncate">Eury</span>
        <span className="shrink-0 font-mono text-[8px] font-normal uppercase tracking-wider text-white/35">Chat</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        {!hero ? (
          <div className="shrink-0 border-b border-black/30 p-2">
            <MotionSelect />
          </div>
        ) : null}
        <MotionChat hero={hero} />
      </div>
      {!hero ? (
        <p className="shrink-0 border-t border-black/30 px-2 py-0.5 font-mono text-[7px] leading-tight text-white/30">
          Same credits as workspace
        </p>
      ) : null}
      <div className="shrink-0 border-t border-black/40 p-2 font-sans text-[9px] text-white/40">
        {hero ? (
          <div className="space-y-1.5">
            <p className="vscode-ext-hero-compose line-clamp-3 rounded border border-[#3794ff]/30 bg-[#1e1e1e] px-2 py-1.5 text-[8px] leading-snug text-white/80">
              I want the hero section as like the deep forest
              <span className="vscode-ext-hero-caret" aria-hidden />
            </p>
            <p className="flex items-center gap-1 text-[8px] text-white/45">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#10a37f]" aria-hidden />
              <span className="truncate">GPT-4o · mini</span>
            </p>
          </div>
        ) : (
          <span className="block rounded border border-white/10 bg-[#1e1e1e] px-2 py-1.5 text-white/35">Message Eury…</span>
        )}
      </div>
    </aside>
  );
}

function MotionSelect() {
  return (
    <MotionDiv className="space-y-1.5">
      <MotionDiv className="vscode-ext-model-pill flex items-center justify-between rounded border border-white/10 bg-[#1e1e1e] px-2 py-1.5 font-sans text-[9px] text-white/80">
        <span className="flex min-w-0 items-center gap-1.5 truncate">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#ff7247]" aria-hidden />
          <span className="truncate">Claude · Sonnet</span>
        </span>
        <span className="shrink-0 text-white/45">▾</span>
      </MotionDiv>
      <MotionDiv className="flex flex-wrap items-center gap-1">
        {SIDEBAR_MODELS.map((m) => (
          <span
            key={m.label}
            className={`flex items-center gap-0.5 rounded px-1 py-0.5 font-sans text-[8px] ${m.active ? "bg-white/12 text-white/90" : "text-white/45"}`}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: m.tint }} aria-hidden />
            {m.label}
          </span>
        ))}
        <span className="rounded px-1 py-0.5 font-mono text-[8px] text-white/35">+47</span>
      </MotionDiv>
    </MotionDiv>
  );
}

function MotionChat({ hero }: { hero?: boolean }) {
  if (hero) {
    return (
      <MotionDiv className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 overflow-hidden p-2 font-sans text-[9px] leading-snug sm:gap-2 sm:text-[10px]">
        <p className="vscode-ext-chat-ask ml-1 max-w-[88%] shrink-0 self-end rounded-lg rounded-br-sm bg-[#3c3c3c] px-2 py-1.5 text-white/80">
          Hello
        </p>
        <div className="vscode-ext-chat-reply max-w-[95%] shrink-0 rounded-lg border-l-2 border-[#a34054] bg-[#2a2d2e] px-2 py-2 text-white/88">
          <p className="mb-1 flex items-center gap-1 text-[8px] font-semibold uppercase tracking-wide text-[#e8b4b4]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a34054]" aria-hidden />
            Eury
          </p>
          Hello! What would you like to help with?
        </div>
      </MotionDiv>
    );
  }

  return (
    <MotionDiv className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 overflow-hidden p-2 font-sans text-[9px] leading-snug sm:text-[10px]">
      <p className="vscode-ext-chat-ask ml-1 max-w-[92%] shrink-0 self-end rounded-lg rounded-br-sm bg-[#3c3c3c] px-2 py-1.5 text-white/75">
        Why does refresh fail on line 5?
      </p>
      <div className="vscode-ext-chat-reply max-w-full shrink-0 rounded-lg border-l-2 border-[#ff7247] bg-[#2a2d2e] px-2 py-1.5 text-white/88">
        <p className="mb-0.5 flex items-center gap-1 text-[8px] font-semibold uppercase tracking-wide text-[#ff7247]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff7247]" aria-hidden />
          Claude
        </p>
        <p className="line-clamp-3 text-[8px] leading-snug sm:text-[9px]">
          Rotate the refresh token before the 401 middleware runs — the open file shows the stale header.
        </p>
      </div>
    </MotionDiv>
  );
}

function MotionPre({ children, className }: { children: ReactNode; className?: string }) {
  return <pre className={className}>{children}</pre>;
}

function MotionDiv({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

const REST_RX = 3;
const REST_RY = -5;
const HOVER_LIFT = -8;
const HOVER_SCALE = 1.014;

const IDLE_REST_RX = 5;
const IDLE_REST_RY = -11;
const IDLE_HOVER_LIFT = -10;
const IDLE_HOVER_SCALE = 1.018;

type MarketingWrapProps = {
  className?: string;
  /** Subtle float + in-view class (#features). */
  idleFloat?: boolean;
  /** Clip tilt + shadow to the wrapper box. Set false to let the window float with no clipped backdrop. */
  clip?: boolean;
};

/** Home / marketing wrapper — lift, tilt, and inner motion on hover. */
export function VscodeExtensionMarketingPreview({
  className = "",
  idleFloat = false,
  clip = true,
}: MarketingWrapProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const tilt = tiltRef.current;
    if (!wrap || !tilt) return;

    if (motionStore.reduced) {
      tilt.style.transform = "none";
      return;
    }

    const pointer = { x: 0, y: 0 };
    const smooth = { x: 0, y: 0 };
    let hovering = false;
    let hoverAmount = 0;
    let time = 0;
    const inView = { current: !idleFloat };
    let io: IntersectionObserver | null = null;

    if (idleFloat) {
      io = new IntersectionObserver(
        ([entry]) => {
          inView.current = entry.isIntersecting;
          wrap.classList.toggle("is-inview", entry.isIntersecting);
        },
        { rootMargin: "-8% 0px -8% 0px", threshold: 0.15 },
      );
      io.observe(wrap);
    }

    const paint = () => {
      if (idleFloat && !inView.current && !hovering) return;

      time += gsap.ticker.deltaRatio() * 0.016;
      const follow = hovering ? (idleFloat ? 0.07 : 0.09) : idleFloat ? 0.055 : 0.1;
      smooth.x += (pointer.x - smooth.x) * follow;
      smooth.y += (pointer.y - smooth.y) * follow;

      const hoverTarget = hovering ? 1 : 0;
      const hoverEase = hovering ? 0.11 : 0.075;
      hoverAmount += (hoverTarget - hoverAmount) * hoverEase;

      const restRx = idleFloat ? IDLE_REST_RX : REST_RX;
      const restRy = idleFloat ? IDLE_REST_RY : REST_RY;
      const liftMax = idleFloat ? IDLE_HOVER_LIFT : HOVER_LIFT;
      const scaleMax = idleFloat ? IDLE_HOVER_SCALE : HOVER_SCALE;

      const idleBob = idleFloat && !hovering ? Math.sin(time * 0.85) * 5 : 0;
      const idleRx = idleFloat && !hovering ? Math.sin(time * 0.42) * 2.4 : 0;
      const idleRy = idleFloat && !hovering ? Math.cos(time * 0.38) * 3.2 : 0;
      const tiltStrength = idleFloat ? 7.5 : 6.5;
      const yawStrength = idleFloat ? 10.5 : 9;

      const rx = restRx + smooth.y * -tiltStrength + idleRx;
      const ry = restRy + smooth.x * yawStrength + idleRy;
      const lift = liftMax * hoverAmount + idleBob;
      const scale = 1 + (scaleMax - 1) * hoverAmount;
      const z = idleFloat ? 24 + hoverAmount * 16 : 8 + hoverAmount * 12;

      tilt.style.transform = `translateZ(${z.toFixed(1)}px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) translateY(${lift.toFixed(2)}px) scale(${scale.toFixed(4)})`;
    };

    paint();

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      pointer.x = (e.clientX - r.left) / r.width - 0.5;
      pointer.y = (e.clientY - r.top) / r.height - 0.5;
    };

    const onLeave = () => {
      hovering = false;
      pointer.x = 0;
      pointer.y = 0;
      wrap.classList.remove("is-hover");
    };

    const onEnter = () => {
      hovering = true;
      wrap.classList.add("is-hover");
    };

    wrap.addEventListener("pointerenter", onEnter);
    wrap.addEventListener("pointerleave", onLeave);
    if (hasFinePointer()) {
      wrap.addEventListener("pointermove", onMove);
    }
    gsap.ticker.add(paint);

    return () => {
      wrap.removeEventListener("pointerenter", onEnter);
      wrap.removeEventListener("pointerleave", onLeave);
      wrap.removeEventListener("pointermove", onMove);
      gsap.ticker.remove(paint);
      io?.disconnect();
    };
  }, [idleFloat]);

  return (
    <div
      ref={wrapRef}
      className={`site-vscode-extension-preview-wrap group aspect-[16/10] w-full min-h-0 max-w-xl${clip ? " overflow-hidden" : ""} lg:max-w-none${idleFloat ? " site-vscode-extension-preview-wrap--idle" : ""} ${className}`}
    >
      <div
        ref={tiltRef}
        className="site-vscode-extension-preview-tilt pointer-events-none flex h-full min-h-0 w-full flex-col will-change-transform"
      >
        <VscodeExtensionHeroPreview animated className="h-full min-h-0 rounded-[18px]" />
      </div>
    </div>
  );
}
