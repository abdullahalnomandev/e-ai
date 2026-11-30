"use client";

import {
  ChevronDown,
  Code2,
  Columns2,
  FolderKanban,
  LayoutGrid,
  MessageSquare,
  Paperclip,
  PanelLeftClose,
  Pin,
  Plus,
  Users,
  Search,
  ArrowUp,
} from "lucide-react";
import { EuryLogo } from "@/shared/components/EuryLogo";
import { useContent } from "@/shared/components/LocaleProvider";
import { WORK_PRODUCT_PREVIEW } from "@/features/site/work/work-product-preview";

export type WorkspaceSurfaceVariant = "chat" | "compare" | "projects";

type WorkspaceMode = "chat" | "coding" | "compare";

function PreviewModeNav({ active }: { active: WorkspaceMode }) {
  const tabs: { key: WorkspaceMode; label: string; icon: typeof MessageSquare }[] = [
    { key: "chat", label: "Chat", icon: MessageSquare },
    { key: "coding", label: "Code", icon: Code2 },
    { key: "compare", label: "Compare", icon: Columns2 },
  ];

  return (
    <nav className="workspace-mode-nav px-1.5 py-1" role="tablist" aria-hidden>
      {tabs.map(({ key, label, icon: Icon }) => (
        <span
          key={key}
          className={`workspace-mode-nav-tab${active === key ? " is-active" : ""}`}
          role="tab"
          aria-selected={active === key}
        >
          {active === key ? <span className="workspace-mode-nav-pill" /> : null}
          <Icon size={13} className="workspace-mode-nav-icon" aria-hidden />
          <span className="workspace-mode-nav-label truncate">{label}</span>
        </span>
      ))}
    </nav>
  );
}

function PreviewSidebar({ mode, showProjects }: { mode: WorkspaceMode; showProjects?: boolean }) {
  const { site, dashboard: d } = useContent();

  return (
    <aside className="app-sidebar sidebar-lightmode flex w-[30%] min-w-[118px] max-w-[220px] shrink-0 flex-col border-r border-theme-soft bg-white/95">
      <div className="flex items-center justify-between gap-2 border-b border-theme-soft px-3 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <EuryLogo size={26} />
          <span className="type-title truncate text-[max(10px,1.2cqw)] font-semibold">{site.name}</span>
        </div>
        <PanelLeftClose size={14} className="shrink-0 text-muted" aria-hidden />
      </div>

      <div className="flex flex-1 flex-col gap-2 overflow-hidden p-2">
        <span className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent px-2.5 py-2 text-[max(10px,1.15cqw)] font-medium text-white">
          <Plus size={12} />
          {mode === "compare" ? d.sidebar.newCompareChat : d.sidebar.newChat}
        </span>

        <PreviewModeNav active={mode} />

        {showProjects ? (
          <div className="mt-1 space-y-1 border-t border-theme-soft pt-2">
            <p className="flex items-center gap-1.5 px-1 text-[max(9px,1cqw)] font-semibold uppercase tracking-wider text-muted">
              <FolderKanban size={11} />
              {d.sidebar.projects}
            </p>
            {[
              { name: "Client — Acme", active: true },
              { name: "Course — CS101", active: false },
            ].map((p) => (
              <p
                key={p.name}
                className={`truncate rounded-lg px-2 py-1.5 text-[max(10px,1.1cqw)] ${p.active ? "bg-accent/12 font-medium text-accent" : "text-muted"
                  }`}
              >
                {p.name}
              </p>
            ))}
          </div>
        ) : (
          <div className="mt-1 space-y-1 border-t border-theme-soft pt-2">
            <p className="flex items-center gap-1.5 px-1 text-[max(9px,1cqw)] font-semibold uppercase tracking-wider text-muted">
              <Pin size={10} />
              {d.sidebar.pinned}
            </p>
            <p className="truncate rounded-lg bg-ink/5 px-2 py-1.5 text-[max(10px,1.1cqw)] font-medium text-ink">
              Contract summary
            </p>
          </div>
        )}
        <div className="mt-1 space-y-1 border-t border-theme-soft pt-2">
          <p className="px-1 text-[max(9px,1cqw)] font-semibold uppercase tracking-wider text-muted">Apps</p>
          <p className="flex items-center gap-1.5 truncate rounded-lg px-2 py-1.5 text-[max(10px,1.1cqw)] text-muted">
            <LayoutGrid size={11} aria-hidden />
            Agentic Systems
          </p>
          <p className="flex items-center gap-1.5 truncate rounded-lg px-2 py-1.5 text-[max(10px,1.1cqw)] text-muted">
            <Users size={11} aria-hidden />
            Collab
          </p>
        </div>
      </div>
    </aside>
  );
}

function ComposerBar({ modelLabel }: { modelLabel: string }) {
  return (
    <div className="work-composer shrink-0 border-t border-theme bg-background/90 p-2.5">
      <div className="work-composer-inner flex items-center gap-2 rounded-xl border border-theme bg-card px-2.5 py-2 shadow-sm">
        <Paperclip size={13} className="shrink-0 text-muted" aria-hidden />
        <span className="min-w-0 flex-1 truncate text-[max(10px,1.1cqw)] text-muted">Message…</span>
        <span className="flex max-w-[42%] items-center gap-0.5 truncate rounded-lg bg-surface px-2 py-1 text-[max(9px,1cqw)] font-medium text-foreground">
          <span className="truncate">{modelLabel}</span>
          <ChevronDown size={12} className="shrink-0 text-muted" />
        </span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-white">
          <ArrowUp size={14} />
        </span>
      </div>
    </div>
  );
}

function AssistantBubble({
  model,
  color,
  children,
  faint,
}: {
  model: string;
  color: string;
  children: string;
  faint?: boolean;
}) {
  return (
    <div className={`flex items-start gap-2 ${faint ? "opacity-55" : ""}`}>
      <div
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
        style={{ background: color }}
      >
        {model[0]}
      </div>
      <div className="work-assistant-bubble min-w-0 max-w-[92%] rounded-2xl rounded-tl-sm border px-3 py-2">
        <p className="mb-0.5 text-[max(10px,1.15cqw)] font-semibold" style={{ color }}>{model}</p>
        <p className="line-clamp-4 text-[max(11px,1.25cqw)] leading-relaxed">{children}</p>
      </div>
    </div>
  );
}

/** One thread: user asks once, GPT answers, then Claude continues — core Eury chat flow. */
function ChatPanel() {
  const { demoChats } = useContent();
  const gpt = demoChats.find((c) => c.model === "GPT") ?? demoChats[0];
  const claude = demoChats.find((c) => c.model === "Claude") ?? demoChats[1];
  const prompt = claude.prompt;

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background pt-1">
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden p-3">
        <div className="flex justify-end">
          <div className="work-user-bubble max-w-[90%] rounded-2xl rounded-tr-sm px-3 py-2 text-[max(11px,1.25cqw)] leading-relaxed">
            {prompt}
          </div>
        </div>
        <AssistantBubble model={gpt.model} color={gpt.color} faint>
          {`${gpt.response.slice(0, 120)}…`}
        </AssistantBubble>
        <p className="work-switch-hint flex items-center gap-2 px-1 font-mono text-[max(10px,1.1cqw)] font-semibold uppercase tracking-wider">
          <span className="h-px flex-1 bg-accent/30" />
          Switched to {claude.model} · same thread
          <span className="h-px flex-1 bg-accent/30" />
        </p>
        <AssistantBubble model={claude.model} color={claude.color}>{claude.response}</AssistantBubble>
      </div>
      <ComposerBar modelLabel={`${claude.model} · Sonnet`} />
    </div>
  );
}

function ComparePanel() {
  const { demoChats, dashboard: d } = useContent();
  const prompt = "Write a punchy launch tweet for our new AI app.";
  const models = ["GPT", "Claude", "Gemini"] as const;
  const cols = models.map((name) => demoChats.find((c) => c.model === name) ?? demoChats[0]);

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background">
      <div className="border-b border-theme bg-surface/50 px-3 py-2">
        <p className="text-[max(10px,1.1cqw)] font-semibold uppercase tracking-wider text-muted">{d.sidebar.newCompareChat}</p>
        <p className="work-compare-prompt mt-1 rounded-xl px-3 py-2 text-[max(11px,1.2cqw)] font-medium">{prompt}</p>
      </div>
      <div className="grid min-h-0 min-w-0 flex-1 grid-cols-3 divide-x divide-theme">
        {cols.map((col) => (
          <div key={col.model} className="work-compare-col flex min-h-0 min-w-0 flex-col">
            <div className="flex items-center gap-1.5 border-b border-theme px-2 py-2">
              <span className="h-2 w-2 rounded-full ring-2 ring-background" style={{ background: col.color }} />
              <span className="truncate text-[max(10px,1.1cqw)] font-semibold text-ink">{col.model}</span>
            </div>
            <p className="work-compare-col-text line-clamp-[8] flex-1 p-2.5 text-[max(10px,1.15cqw)] leading-relaxed">{col.response}</p>
          </div>
        ))}
      </div>
      <p className="work-compare-footer border-t px-3 py-2.5 text-center text-[max(10px,1.15cqw)] font-semibold">
        Keep the best answer → continue in Chat
      </p>
    </div>
  );
}

function ProjectsPanel() {
  const { demoChats } = useContent();
  const chat = demoChats.find((c) => c.model === "Claude") ?? demoChats[1];

  return (
    <div className="flex min-h-0 min-w-0 flex-1">
      <PreviewSidebar mode="chat" showProjects />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-background">
        <div className="work-project-header space-y-2 border-b border-theme bg-surface/40 px-3 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[max(11px,1.25cqw)] font-semibold text-ink">Client — Acme</p>
            <span className="work-project-memory rounded-full bg-accent/12 px-2 py-0.5 text-[max(9px,1cqw)] font-medium text-accent">
              Memory on
            </span>
          </div>
          <p className="work-project-instructions rounded-lg border border-theme bg-card px-2.5 py-2 text-[max(9px,1.05cqw)] leading-relaxed text-muted">
            <span className="font-semibold text-ink">Project instructions: </span>
            Formal tone, cite sources, never share raw client data outside this project.
          </p>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden p-3">
          <div className="flex justify-end">
            <div className="work-user-bubble max-w-[88%] rounded-2xl rounded-tr-sm px-3 py-2 text-[max(11px,1.25cqw)]">
              {chat.prompt}
            </div>
          </div>
          <AssistantBubble model={chat.model} color={chat.color}>{chat.response}</AssistantBubble>
        </div>
        <div className="border-t border-theme px-3 py-2">
          <p className="flex items-center gap-1.5 text-[max(9px,1cqw)] text-muted">
            <Search size={11} />
            Search this project&apos;s chats
          </p>
        </div>
        <ComposerBar modelLabel={chat.model} />
      </div>
    </div>
  );
}

type Props = {
  variant?: WorkspaceSurfaceVariant;
  slug?: string;
  className?: string;
};

export function WorkspaceProductSurface({ variant = "chat", slug, className = "" }: Props) {
  const mode: WorkspaceMode =
    variant === "compare" ? "compare" : WORK_PRODUCT_PREVIEW[slug ?? ""]?.mode ?? "chat";

  const shell = (
    <div
      className={`work-product-surface relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-background text-ink ${className}`}
      data-variant={variant}
    >
      <div className="flex min-h-0 flex-1 pt-[max(36px,4.5cqw)]">
        {variant === "projects" ? (
          <ProjectsPanel />
        ) : variant === "compare" ? (
          <>
            <PreviewSidebar mode="compare" />
            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
              <ComparePanel />
            </div>
          </>
        ) : (
          <>
            <PreviewSidebar mode={mode} />
            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
              <ChatPanel />
            </div>
          </>
        )}
      </div>
    </div>
  );

  return shell;
}
