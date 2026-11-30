"use client";

import type { ReactNode } from "react";
import {
  ArrowUp,
  Brain,
  Check,
  ChevronDown,
  Code2,
  Columns2,
  FileText,
  FolderKanban,
  MessageSquare,
  PanelLeftClose,
  Paperclip,
  Pin,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import { EuryLogo } from "@/shared/components/EuryLogo";
import { AppPreviewUserFooter, shell } from "@/features/site/work/AppSurfacePreviews";
import {
  appSurfacePreviewScale,
  type AppSurfacePreviewVariant,
} from "@/features/site/work/app-surface-preview-scale";
import type { WorkspaceSurfaceSlug } from "@/features/site/apps/app-surface-slug";

export type EuryAiScene = "empty" | "models" | "thread" | "files";
export type ModelCompareScene = "empty" | "pick" | "results" | "keep";
export type ProjectMemoryScene = "empty" | "create" | "memory" | "chat";

export const WORKSPACE_STEP_SCENES: Record<WorkspaceSurfaceSlug, readonly string[]> = {
  "eury-ai": ["empty", "models", "thread", "files"],
  "model-compare": ["empty", "pick", "results", "keep"],
  "projects-memory": ["empty", "create", "memory", "chat"],
};

export const WORKSPACE_HERO_SCENE: Record<WorkspaceSurfaceSlug, string> = {
  "eury-ai": "thread",
  "model-compare": "results",
  "projects-memory": "memory",
};

export const WORKSPACE_FEATURE_SCENE: Record<WorkspaceSurfaceSlug, string> = {
  "eury-ai": "files",
  "model-compare": "keep",
  "projects-memory": "chat",
};

type Scale = ReturnType<typeof appSurfacePreviewScale>;

const MODELS = [
  { name: "Claude Sonnet", short: "Claude", color: "#ff7247", hint: "Writing & analysis" },
  { name: "GPT-4o", short: "GPT", color: "#d86a85", hint: "General tasks" },
  { name: "Gemini Pro", short: "Gemini", color: "#38bdf8", hint: "Research & planning" },
  { name: "DeepSeek", short: "DeepSeek", color: "#a78bfa", hint: "Code & reasoning" },
  { name: "Grok", short: "Grok", color: "#f472b6", hint: "Live trends" },
] as const;

const COMPARE_PROMPT = "Write a punchy launch tweet for our new AI app.";

const COMPARE_ANSWERS = [
  { model: MODELS[1], text: "🚀 Meet Eury — every leading AI model, one subscription. Chat, code & create in one workspace." },
  { model: MODELS[0], text: "One subscription. Every top model. Switch mid-chat and keep your context — that's Eury." },
  { model: MODELS[2], text: "Stop juggling AI tabs. Eury puts GPT, Claude & Gemini in one place — try it free today." },
] as const;

const MEMORIES = [
  { text: "Brand voice: calm, confident", meta: "from chat · 2d ago" },
  { text: "Audience: early-stage founders", meta: "from instructions" },
  { text: "Launch date: March 14", meta: "from chat · 5d ago" },
  { text: "Never share raw client data", meta: "from instructions" },
];

/* ───────────── shared dark UI bits ───────────── */

function Dot({ color, size = 8 }: { color: string; size?: number }) {
  return <span className="shrink-0 rounded-full" style={{ background: color, width: size, height: size }} />;
}

function Chip({ children, active, s }: { children: ReactNode; active?: boolean; s: Scale }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${s.chip} ${
        active ? "border-accent/40 bg-accent/15 text-accent" : shell.chip
      }`}
    >
      {children}
    </span>
  );
}

function UserBubble({ children, s }: { children: ReactNode; s: Scale }) {
  return (
    <div className="flex justify-end">
      <div className={`max-w-[86%] rounded-2xl rounded-tr-sm border border-accent/30 bg-accent/15 px-3 py-2 ${shell.title} ${s.body}`}>
        {children}
      </div>
    </div>
  );
}

function AssistantBubble({
  model,
  s,
  children,
  extra,
}: {
  model: (typeof MODELS)[number];
  s: Scale;
  children: ReactNode;
  extra?: ReactNode;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <span
        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
        style={{ background: model.color }}
      >
        {model.short[0]}
      </span>
      <div className={`min-w-0 max-w-[90%] rounded-2xl rounded-tl-sm border px-3 py-2 ${shell.card}`}>
        <p className="mb-0.5 text-[11px] font-semibold" style={{ color: model.color }}>
          {model.name}
        </p>
        <div className={`${shell.title} ${s.body}`}>{children}</div>
        {extra}
      </div>
    </div>
  );
}

function SwitchHint({ children, s }: { children: ReactNode; s: Scale }) {
  return (
    <p className={`flex items-center gap-2 px-1 font-mono font-semibold uppercase tracking-wider text-accent ${s.chip}`}>
      <span className="h-px flex-1 bg-accent/30" />
      {children}
      <span className="h-px flex-1 bg-accent/30" />
    </p>
  );
}

function Composer({
  s,
  model,
  color,
  placeholder = "Message Eury…",
  tray,
  popover,
}: {
  s: Scale;
  model: string;
  color?: string;
  placeholder?: string;
  tray?: ReactNode;
  popover?: ReactNode;
}) {
  return (
    <div className={`relative shrink-0 border-t ${shell.border} p-3`}>
      {popover}
      {tray ? <div className="mb-2 flex flex-wrap gap-1.5">{tray}</div> : null}
      <div className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 ${shell.card}`}>
        <Paperclip size={s.iconSm} className={`shrink-0 ${shell.muted}`} aria-hidden />
        <span className={`min-w-0 flex-1 truncate ${shell.muted} ${s.input}`}>{placeholder}</span>
        <span className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-2 py-1 ${shell.chip} ${s.chip}`}>
          {color ? <Dot color={color} size={7} /> : <Sparkles size={s.iconSm - 2} className="text-accent" aria-hidden />}
          {model}
          <ChevronDown size={s.iconSm - 1} className={shell.muted} aria-hidden />
        </span>
        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${shell.btn}`}>
          <ArrowUp size={s.iconSm} aria-hidden />
        </span>
      </div>
    </div>
  );
}

function SideItem({ children, active, s }: { children: ReactNode; active?: boolean; s: Scale }) {
  return (
    <p
      className={`flex items-center gap-2 truncate rounded-lg px-2 py-1.5 ${s.nav} ${
        active ? shell.activeNav : shell.nav
      }`}
    >
      {children}
    </p>
  );
}

/* ───────────── sidebar ───────────── */

function WorkspaceSidebar({
  surface,
  scene,
  variant,
}: {
  surface: WorkspaceSurfaceSlug;
  scene: string;
  variant: AppSurfacePreviewVariant;
}) {
  const s = appSurfacePreviewScale(variant);
  const mode = surface === "model-compare" ? "compare" : "chat";
  const tabs = [
    { key: "chat", label: "Chat", Icon: MessageSquare },
    { key: "code", label: "Code", Icon: Code2 },
    { key: "compare", label: "Compare", Icon: Columns2 },
  ];

  return (
    <aside
      className={`app-surface-sidebar flex h-full min-h-0 shrink-0 flex-col self-stretch border-r ${shell.sidebar} ${s.sidebar}`}
    >
      <div className={`flex items-center justify-between gap-2 border-b ${shell.border} ${s.headerPad}`}>
        <div className="flex min-w-0 items-center gap-2">
          <EuryLogo size={variant === "marketing" ? 26 : 20} />
          <span className={`truncate ${shell.title} ${s.sideTitle}`}>Eury AI</span>
        </div>
        <PanelLeftClose size={s.iconMd} className={`shrink-0 ${shell.label}`} aria-hidden />
      </div>

      <div className={`flex min-h-0 flex-1 flex-col gap-2 overflow-hidden ${s.sidePad}`}>
        <span className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 ${shell.btn} ${s.btn}`}>
          <Plus size={s.iconSm} aria-hidden />
          {mode === "compare" ? "New compare chat" : "New chat"}
        </span>

        <div className={`flex gap-0.5 rounded-lg border p-0.5 ${shell.border}`}>
          {tabs.map(({ key, label, Icon }) => (
            <span
              key={key}
              className={`flex min-w-0 flex-1 items-center justify-center gap-1 rounded-md px-1 py-1 ${s.chip} ${
                mode === key ? "bg-white/10 font-medium text-white" : shell.muted
              }`}
            >
              <Icon size={s.iconSm - 1} aria-hidden />
              <span className="truncate">{label}</span>
            </span>
          ))}
        </div>

        {surface === "eury-ai" ? (
          <>
            <p className={`mt-1 flex items-center gap-1.5 px-1 ${shell.label} ${s.label}`}>
              <Pin size={s.iconSm - 2} aria-hidden />
              Pinned
            </p>
            <SideItem s={s} active={scene === "files"}>
              Contract summary
            </SideItem>
            <p className={`mt-1 px-1 ${shell.label} ${s.label}`}>Recent</p>
            <SideItem s={s} active={scene === "thread" || scene === "models"}>
              Launch plan
            </SideItem>
            <SideItem s={s}>Refactor loop</SideItem>
            <SideItem s={s}>Lisbon trip</SideItem>
          </>
        ) : null}

        {surface === "model-compare" ? (
          <>
            <p className={`mt-1 px-1 ${shell.label} ${s.label}`}>Compare chats</p>
            <SideItem s={s} active={scene !== "empty"}>
              Launch tweet
            </SideItem>
            <SideItem s={s}>Pricing page copy</SideItem>
            <SideItem s={s}>SQL vs NoSQL</SideItem>
          </>
        ) : null}

        {surface === "projects-memory" ? (
          <>
            <div className="mt-1 flex items-center justify-between px-1">
              <span className={`flex items-center gap-1.5 ${shell.label} ${s.label}`}>
                <FolderKanban size={s.iconSm - 2} aria-hidden />
                Projects
              </span>
              <Plus size={s.iconSm} className={shell.muted} aria-hidden />
            </div>
            {scene === "empty" ? (
              <p className={`px-2 py-1.5 ${s.nav} ${shell.muted}`}>No projects yet</p>
            ) : (
              <>
                <SideItem s={s} active={scene !== "create"}>
                  Client — Acme
                </SideItem>
                <SideItem s={s}>Course — CS101</SideItem>
              </>
            )}
            <p className={`mt-1 px-1 ${shell.label} ${s.label}`}>Workspace</p>
            <SideItem s={s} active={scene === "memory"}>
              <Brain size={s.iconSm} aria-hidden />
              Memory
            </SideItem>
          </>
        ) : null}
      </div>

      <AppPreviewUserFooter plan="Pro" variant={variant} />
    </aside>
  );
}

/* ───────────── Eury AI scenes ───────────── */

function EuryAiMain({ scene, s }: { scene: EuryAiScene; s: Scale }) {
  if (scene === "empty") {
    return (
      <>
        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 text-center">
          <EuryLogo size={44} />
          <p className={`${shell.title} ${s.h2}`}>How can I help today?</p>
          <p className={`max-w-xs ${shell.muted} ${s.body}`}>
            One workspace for GPT, Claude, Gemini, DeepSeek, and Grok.
          </p>
          <div className="flex flex-wrap justify-center gap-1.5">
            {["Summarize a contract", "Plan a trip", "Refactor my code"].map((t) => (
              <Chip key={t} s={s}>
                {t}
              </Chip>
            ))}
          </div>
        </div>
        <Composer s={s} model="Auto" />
      </>
    );
  }

  if (scene === "models") {
    return (
      <>
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden p-4">
          <UserBubble s={s}>Draft a launch plan for our new mobile app.</UserBubble>
          <AssistantBubble model={MODELS[0]} s={s}>
            Here&apos;s a 4-week plan: positioning and store assets first, then a private beta with 50 founders…
          </AssistantBubble>
        </div>
        <Composer
          s={s}
          model="Claude Sonnet"
          color={MODELS[0].color}
          placeholder="Pick any model — same thread"
          popover={
            <div className={`absolute bottom-[calc(100%-6px)] right-3 z-10 w-[min(250px,70%)] rounded-xl border p-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] ${shell.card}`}>
              {MODELS.map((m, i) => (
                <div
                  key={m.name}
                  className={`flex items-center gap-2 rounded-lg px-2 py-1.5 ${i === 0 ? "bg-accent/12" : ""}`}
                >
                  <Dot color={m.color} size={9} />
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate ${s.chip} font-medium ${shell.title}`}>{m.name}</span>
                    <span className={`block truncate text-[10px] ${shell.muted}`}>{m.hint}</span>
                  </span>
                  {i === 0 ? <Check size={s.iconSm} className="text-accent" aria-hidden /> : null}
                </div>
              ))}
            </div>
          }
        />
      </>
    );
  }

  if (scene === "thread") {
    return (
      <>
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden p-4">
          <UserBubble s={s}>Draft a launch plan for our new mobile app.</UserBubble>
          <AssistantBubble model={MODELS[0]} s={s}>
            Week 1 — lock positioning and store assets. Week 2 — private beta with 50 founders. Week 3 — press kit and
            waitlist email. Week 4 — launch day on Product Hunt.
          </AssistantBubble>
          <SwitchHint s={s}>Switched to GPT-4o · same thread</SwitchHint>
          <AssistantBubble model={MODELS[1]} s={s}>
            Want me to turn this into a checklist with owners and dates?
          </AssistantBubble>
        </div>
        <Composer s={s} model="GPT-4o" color={MODELS[1].color} />
      </>
    );
  }

  return (
    <>
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden p-4">
        <UserBubble s={s}>
          <span className={`mb-1.5 flex items-center gap-1.5 rounded-lg border px-2 py-1 ${shell.chip} ${s.chip}`}>
            <FileText size={s.iconSm} className="text-red-400" aria-hidden />
            Contract_v3.pdf · 18 pages
          </span>
          Summarize this contract into 3 key points.
        </UserBubble>
        <AssistantBubble
          model={MODELS[0]}
          s={s}
          extra={
            <p className={`mt-1.5 flex items-center gap-1 ${shell.muted} text-[10px]`}>
              <FileText size={10} aria-hidden /> Read from Library · Contract_v3.pdf
            </p>
          }
        >
          1) The term runs 24 months with auto-renewal. 2) Either party may exit with 30 days&apos; notice. 3)
          Liability is capped at 12 months of fees.
        </AssistantBubble>
      </div>
      <Composer
        s={s}
        model="Claude Sonnet"
        color={MODELS[0].color}
        placeholder="Ask a follow-up about the file…"
        tray={
          <span className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 ${shell.chip} ${s.chip}`}>
            <FileText size={s.iconSm} className="text-red-400" aria-hidden />
            Contract_v3.pdf
          </span>
        }
      />
    </>
  );
}

/* ───────────── Model Compare scenes ───────────── */

function CompareChips({ s, selected }: { s: Scale; selected: boolean }) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-1.5">
      {COMPARE_ANSWERS.map(({ model }) => (
        <span
          key={model.name}
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${s.chip} ${
            selected ? "border-white/20 bg-white/[0.06] text-white/85" : "border-dashed border-white/15 text-white/40"
          }`}
        >
          <Dot color={model.color} size={7} />
          {model.name}
          {selected ? <Check size={s.iconSm - 2} className="text-accent" aria-hidden /> : null}
        </span>
      ))}
      <span className={`${shell.muted} ${s.chip}`}>{selected ? "3 of 4 models" : "+ add up to 4"}</span>
    </div>
  );
}

function ModelCompareMain({ scene, s }: { scene: ModelCompareScene; s: Scale }) {
  if (scene === "empty") {
    return (
      <>
        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 text-center">
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/30 shadow-[0_12px_40px_-16px_color-mix(in_srgb,var(--accent)_55%,transparent)] ${shell.iconBg}`}
          >
            <Columns2 size={s.iconLg} strokeWidth={1.5} aria-hidden />
          </span>
          <p className={`${shell.title} ${s.h2}`}>Ask once. Compare every model.</p>
          <p className={`max-w-sm ${shell.muted} ${s.body}`}>
            Send one prompt to up to four models and read the answers side by side.
          </p>
          <CompareChips s={s} selected={false} />
        </div>
        <Composer s={s} model="Pick models" placeholder="Write a prompt to compare…" />
      </>
    );
  }

  const results = scene === "results" || scene === "keep";
  const keep = scene === "keep";

  return (
    <>
      <div className={`shrink-0 border-b px-4 py-3 ${shell.border}`}>
        <p className={`flex items-center gap-1.5 ${shell.label} ${s.label}`}>
          <Columns2 size={s.iconSm} aria-hidden />
          New compare chat
        </p>
        <p className={`mt-1.5 rounded-xl border px-3 py-2 font-medium ${shell.card} ${shell.title} ${s.body}`}>
          {COMPARE_PROMPT}
        </p>
        <CompareChips s={s} selected />
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-3 gap-2 overflow-hidden p-3">
        {COMPARE_ANSWERS.map(({ model, text }) => {
          const winner = keep && model.short === "Claude";
          return (
            <div
              key={model.name}
              className={`flex min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border ${shell.card} ${
                winner ? "border-accent/60 shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_16%,transparent)]" : ""
              } ${keep && !winner ? "opacity-50" : ""}`}
            >
              <div className={`flex items-center gap-1.5 border-b px-2.5 py-2 ${shell.border}`}>
                <Dot color={model.color} size={8} />
                <span className={`truncate font-semibold ${shell.title} ${s.chip}`}>{model.short}</span>
                {winner ? (
                  <span className="ml-auto rounded-full bg-accent/20 px-1.5 py-0.5 text-[9px] font-semibold text-accent">
                    Winner
                  </span>
                ) : null}
              </div>
              {results ? (
                <p className={`line-clamp-6 p-2.5 leading-relaxed ${shell.title} ${s.chip}`}>{text}</p>
              ) : (
                <div className="space-y-1.5 p-2.5">
                  {[88, 100, 72, 54].map((w, i) => (
                    <span key={i} className="block h-1.5 rounded bg-white/10" style={{ width: `${w}%` }} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={`flex shrink-0 items-center justify-between gap-2 border-t px-4 py-2.5 ${shell.border}`}>
        {keep ? (
          <>
            <span className={`${shell.muted} ${s.chip}`}>Claude&apos;s answer saved to your main chat</span>
            <span className={`rounded-lg px-3 py-1.5 ${shell.btn} ${s.btn}`}>Continue in Chat →</span>
          </>
        ) : results ? (
          <>
            <span className="rounded-full bg-accent/15 px-2.5 py-1 text-[10px] font-semibold text-accent">
              High agreement
            </span>
            <span className={`${shell.muted} ${s.chip}`}>Shared hook · tone differs on CTA</span>
          </>
        ) : (
          <span className={`${shell.muted} ${s.chip}`}>Ready — 3 models selected</span>
        )}
      </div>
    </>
  );
}

/* ───────────── Projects & Memory scenes ───────────── */

function ProjectHeader({ s, title, right }: { s: Scale; title: string; right?: ReactNode }) {
  return (
    <div className={`flex shrink-0 items-center justify-between gap-2 border-b px-4 py-3 ${shell.border}`}>
      <p className={`flex min-w-0 items-center gap-2 truncate ${shell.title} ${s.h2}`}>
        <FolderKanban size={s.iconMd} className="shrink-0 text-accent" aria-hidden />
        {title}
      </p>
      {right}
    </div>
  );
}

function MemoryPill({ s, children = "Memory on" }: { s: Scale; children?: ReactNode }) {
  return (
    <span className={`flex shrink-0 items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 font-semibold text-accent ${s.chip}`}>
      <Brain size={s.iconSm - 2} aria-hidden />
      {children}
    </span>
  );
}

function ProjectMemoryMain({ scene, s }: { scene: ProjectMemoryScene; s: Scale }) {
  if (scene === "empty") {
    return (
      <div className="flex min-h-0 flex-1 flex-col px-4 py-3">
        <h2 className={`${shell.title} ${s.h2}`}>Projects</h2>
        <p className={`mt-2 max-w-lg ${shell.muted} ${s.body}`}>
          Group chats by client or course, add standing instructions, and let Eury remember what matters.
        </p>
        <div className="flex flex-1 flex-col items-center justify-center py-6">
          <div className={`w-full max-w-md rounded-2xl border px-5 py-5 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.65)] ${shell.card}`}>
            <p className={`mb-4 text-center ${shell.muted} ${s.body}`}>No projects yet. Create one to get started.</p>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <span className={`min-w-0 flex-1 rounded-lg border px-3 py-2 ${shell.input} ${s.input}`}>Project name</span>
              <span className={`shrink-0 rounded-lg px-3 py-2 text-center ${shell.btn} ${s.btn}`}>+ New project</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (scene === "create") {
    return (
      <>
        <ProjectHeader s={s} title="New project" />
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden p-4">
          <div>
            <p className={`mb-1 ${shell.label} ${s.label}`}>Project name</p>
            <p className={`rounded-lg border px-3 py-2 ${shell.input} ${s.input} !text-white/90`}>Client — Acme</p>
          </div>
          <div>
            <p className={`mb-1 ${shell.label} ${s.label}`}>Standing instructions</p>
            <p className={`rounded-lg border px-3 py-2 leading-relaxed ${shell.input} ${s.input} !text-white/80`}>
              Formal tone, cite sources, never share raw client data outside this project.
            </p>
          </div>
          <div className={`flex items-center justify-between rounded-xl border px-3 py-2.5 ${shell.card}`}>
            <span>
              <span className={`block font-medium ${shell.title} ${s.chip}`}>Remember across chats</span>
              <span className={`block text-[10px] ${shell.muted}`}>Eury saves key facts for this project</span>
            </span>
            <span className="flex h-5 w-9 items-center justify-end rounded-full bg-accent px-0.5">
              <span className="h-4 w-4 rounded-full bg-white" />
            </span>
          </div>
          <span className={`mt-auto w-fit rounded-lg px-4 py-2 ${shell.btn} ${s.btn}`}>Create project</span>
        </div>
      </>
    );
  }

  if (scene === "memory") {
    return (
      <>
        <ProjectHeader s={s} title="Client — Acme" right={<MemoryPill s={s} />} />
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden p-4">
          <p className={`rounded-xl border px-3 py-2.5 leading-relaxed ${shell.card} ${shell.muted} ${s.chip}`}>
            <span className={`font-semibold ${shell.title}`}>Project instructions: </span>
            Formal tone, cite sources, never share raw client data outside this project.
          </p>
          <div className="flex items-center justify-between">
            <p className={`flex items-center gap-1.5 ${shell.label} ${s.label}`}>
              <Brain size={s.iconSm - 1} aria-hidden />
              Memories · {MEMORIES.length}
            </p>
            <span className={`flex items-center gap-1 ${shell.muted} ${s.chip}`}>
              <Search size={s.iconSm - 1} aria-hidden />
              Search
            </span>
          </div>
          <div className="space-y-1.5">
            {MEMORIES.map((m) => (
              <div key={m.text} className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 ${shell.card}`}>
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${shell.iconBg}`}>
                  <Brain size={s.iconSm - 1} aria-hidden />
                </span>
                <span className={`min-w-0 flex-1 truncate ${shell.title} ${s.chip}`}>{m.text}</span>
                <span className={`hidden shrink-0 text-[10px] sm:block ${shell.muted}`}>{m.meta}</span>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <ProjectHeader s={s} title="Client — Acme" right={<MemoryPill s={s}>Using 4 memories</MemoryPill>} />
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden p-4">
        <UserBubble s={s}>Draft the launch announcement email.</UserBubble>
        <AssistantBubble
          model={MODELS[0]}
          s={s}
          extra={
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["Brand voice", "Launch date", "Audience"].map((t) => (
                <span key={t} className="flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-medium text-accent">
                  <Brain size={9} aria-hidden />
                  {t}
                </span>
              ))}
            </div>
          }
        >
          <span className="font-semibold">Subject: We launch March 14</span>
          <br />
          Calm, confident, and built for early-stage founders — here&apos;s what&apos;s new and how to get started…
        </AssistantBubble>
      </div>
      <Composer s={s} model="Claude Sonnet" color={MODELS[0].color} placeholder="Message in Client — Acme…" />
    </>
  );
}

/* ───────────── public entry ───────────── */

export function WorkspaceMarketingPreview({
  surface,
  scene,
  variant = "embed",
  className = "",
}: {
  surface: WorkspaceSurfaceSlug;
  scene?: string;
  variant?: AppSurfacePreviewVariant;
  className?: string;
}) {
  const s = appSurfacePreviewScale(variant);
  const scenes = WORKSPACE_STEP_SCENES[surface];
  const active = scene && scenes.includes(scene) ? scene : scenes[0];
  const marketingClass = variant === "marketing" ? " app-surface-preview--marketing" : "";

  return (
    <div
      className={`app-surface-preview app-surface-preview--dark flex h-full min-h-0 w-full flex-col overflow-hidden text-left antialiased ${shell.root}${marketingClass} ${className}`}
    >
      <div className="flex min-h-0 flex-1 items-stretch overflow-hidden">
        <WorkspaceSidebar surface={surface} scene={active} variant={variant} />
        <div className={`app-surface-main flex min-w-0 flex-1 flex-col ${shell.main}`}>
          {surface === "eury-ai" ? <EuryAiMain scene={active as EuryAiScene} s={s} /> : null}
          {surface === "model-compare" ? <ModelCompareMain scene={active as ModelCompareScene} s={s} /> : null}
          {surface === "projects-memory" ? <ProjectMemoryMain scene={active as ProjectMemoryScene} s={s} /> : null}
        </div>
      </div>
    </div>
  );
}
