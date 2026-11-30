"use client";

import {
  ArrowUp,
  AtSign,
  Bot,
  ChevronDown,
  FolderKanban,
  MessageSquare,
  Paperclip,
  Plus,
  Search,
  SlidersHorizontal,
  Table2,
  Terminal,
} from "lucide-react";
import { AppPreviewUserFooter, shell } from "@/features/site/work/AppSurfacePreviews";
import { appSurfacePreviewScale } from "@/features/site/work/app-surface-preview-scale";
import { useContent } from "@/shared/components/LocaleProvider";

export function EuryDesktopAppPreview({ live = false }: { live?: boolean }) {
  const { euryCode, dashboard: d } = useContent();
  const copy = euryCode.desktopAppPreview;
  const s = appSurfacePreviewScale("marketing");

  return (
    <div
      className={`app-surface-preview app-surface-preview--marketing flex h-full min-h-[22rem] w-full flex-col overflow-hidden antialiased sm:min-h-[26rem] ${shell.root}`}
    >
      <div className={`flex shrink-0 items-center gap-5 border-b px-4 py-2.5 ${shell.border} bg-[#1a1a20]`}>
        {copy.topTabs.map((tab) => (
          <span
            key={tab.id}
            className={`relative ${s.chip} font-medium ${tab.active ? shell.title : shell.muted}`}
          >
            {tab.label}
            {tab.active ? (
              <span className="absolute -bottom-2.5 left-0 right-0 h-0.5 rounded-full bg-accent" aria-hidden />
            ) : null}
          </span>
        ))}
      </div>

      <div className="flex min-h-0 flex-1 items-stretch overflow-hidden">
        <aside
          className={`app-surface-sidebar flex w-[38%] min-w-[9.5rem] max-w-[11.5rem] shrink-0 flex-col border-r ${shell.sidebar} sm:w-[34%] sm:max-w-[13rem]`}
        >
          <div className={`flex flex-col gap-2 overflow-hidden p-2.5 ${s.sidePad}`}>
            <span
              className={`flex w-full items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 font-medium ${shell.btn} ${s.btn}`}
            >
              <Plus size={s.iconSm} aria-hidden />
              {d.sidebar.newChat}
            </span>

            <p className={`mt-1 px-1 font-semibold uppercase tracking-wider ${shell.label} ${s.label}`}>
              {copy.projectHistory}
            </p>

            <div className="space-y-0.5">
              <p className={`flex items-center gap-1.5 px-1.5 py-1 ${shell.muted} ${s.nav}`}>
                <FolderKanban size={s.iconSm - 1} className="shrink-0 opacity-80" aria-hidden />
                <span className="min-w-0 flex-1 truncate font-medium">{copy.projectFolder}</span>
                <ChevronDown size={s.iconSm - 1} aria-hidden />
              </p>
              {copy.chats.map((chat) => (
                <p
                  key={chat.id}
                  className={`truncate rounded-lg px-2 py-1.5 ${s.nav} ${
                    chat.active ? "bg-accent/18 font-medium text-accent" : shell.nav
                  }`}
                >
                  {chat.label}
                </p>
              ))}
            </div>
          </div>
          <AppPreviewUserFooter plan="Student" variant="marketing" />
        </aside>

        <div className={`app-surface-main flex min-w-0 flex-1 flex-col ${shell.main}`}>
          <div className={`flex shrink-0 items-center justify-end gap-2 border-b px-3 py-2 ${shell.border}`}>
            {[Terminal, Table2, Search, SlidersHorizontal, MessageSquare].map((Icon, i) => (
              <span
                key={i}
                className={`flex h-7 w-7 items-center justify-center rounded-md border ${shell.chip}`}
              >
                <Icon size={13} className={shell.muted} aria-hidden />
              </span>
            ))}
          </div>

          <div className="flex min-h-0 flex-1 flex-col items-stretch gap-3 overflow-hidden p-3 sm:p-4">
            <div className="flex w-full justify-end">
              <div
                className={`max-w-[85%] rounded-2xl rounded-tr-sm border border-white/10 bg-[#25252c] px-3 py-2 ${shell.title} ${s.body}`}
              >
                {copy.userMessage}
              </div>
            </div>

            <div className="flex w-full flex-col items-start gap-2">
              <div
                className={`flex items-center gap-1.5 ${shell.muted} ${s.chip} ${live ? "hero-ide-preview-live hero-ide-thinking" : ""}`}
              >
                <span className="text-white/40" aria-hidden>
                  &gt;
                </span>
                {copy.thinking}
              </div>

              <ChatAssistantTurn live={live} copy={copy} s={s} />
            </div>
          </div>

          <div className={`relative shrink-0 border-t p-2.5 sm:p-3 ${shell.border}`}>
            <div className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 ${shell.card}`}>
              <Paperclip size={s.iconSm} className={shell.muted} aria-hidden />
              <AtSign size={s.iconSm} className={shell.muted} aria-hidden />
              <span className={`rounded px-1.5 py-0.5 ${shell.chip} ${s.chip}`}>/</span>
              <span className={`min-w-0 flex-1 ${shell.muted} ${s.input}`}>{copy.composerPlaceholder}</span>
              <span className={`flex items-center gap-1 rounded-lg border px-2 py-1 ${shell.chip} ${s.chip}`}>
                <Bot size={s.iconSm - 1} aria-hidden />
                {copy.agentMode}
                <ChevronDown size={s.iconSm - 1} className={shell.muted} aria-hidden />
              </span>
              <span className={`flex max-w-[38%] items-center gap-1 truncate rounded-lg border px-2 py-1 ${shell.chip} ${s.chip}`}>
                {copy.model}
                <ChevronDown size={s.iconSm - 1} className={`shrink-0 ${shell.muted}`} aria-hidden />
              </span>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${shell.btn}`}>
                <ArrowUp size={s.iconSm} aria-hidden />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatAssistantTurn({
  live,
  copy,
  s,
}: {
  live: boolean;
  copy: { assistantReply: string; metaModel: string; metaDate: string };
  s: ReturnType<typeof appSurfacePreviewScale>;
}) {
  return (
    <div className="flex w-full min-w-0 max-w-[92%] flex-col items-start gap-2 sm:max-w-[88%]">
      <div
        className={`max-w-full rounded-2xl rounded-tl-sm border border-white/10 bg-[#1c1c22] px-3 py-2.5 text-[0.8125rem] leading-[1.45] ${shell.title} ${s.body} ${
          live ? "hero-ide-preview-live hero-ide-agent-reply" : ""
        }`}
      >
        {copy.assistantReply}
      </div>

      <ChatMeta copy={copy} s={s} />
    </div>
  );
}

function ChatMeta({ copy, s }: { copy: { metaModel: string; metaDate: string }; s: ReturnType<typeof appSurfacePreviewScale> }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${shell.muted} ${s.chip}`}>
      <span className={shell.title}>{copy.metaModel}</span>
      <span>{copy.metaDate}</span>
    </div>
  );
}