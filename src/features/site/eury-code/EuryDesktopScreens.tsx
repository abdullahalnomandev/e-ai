"use client";

import type { ReactNode } from "react";
import {
  ArrowUp,
  AtSign,
  Blocks,
  Brain,
  Check,
  ChevronDown,
  Clock,
  Code,
  Copy,
  CreditCard,
  Folder,
  FolderOpen,
  GitBranch,
  Globe,
  House,
  Image as ImageIcon,
  LogOut,
  Monitor,
  Paperclip,
  Pencil,
  Plus,
  Puzzle,
  RotateCcw,
  Search,
  Server,
  Shield,
  SlidersHorizontal,
  Sparkles,
  SquareTerminal,
  User,
  X,
} from "lucide-react";
import { AppSurfaceMacTitleBar } from "@/features/site/apps/AppSurfaceMacTitleBar";

export type EuryDesktopScreen = "home" | "code" | "settings" | "open" | "plan" | "review" | "ship";

const c = {
  window: "bg-[#161619]",
  sidebar: "bg-[#1b1b1f] border-white/[0.07]",
  border: "border-white/[0.07]",
  text: "text-[#ececef]",
  muted: "text-white/45",
  faint: "text-white/30",
  bubble: "bg-[#26262b]",
  field: "border-white/10 bg-[#1f1f23]",
};

function TopBar({ tab, project }: { tab: "home" | "code"; project?: string }) {
  return (
    <div className={`flex h-8 shrink-0 items-center gap-1.5 border-b px-2.5 ${c.border} bg-[#18181b]`}>
      <span
        className={`flex items-center gap-1 rounded-md px-2 py-[3px] text-[10px] ${
          tab === "home" ? "bg-white/[0.08] text-white/90" : c.muted
        }`}
      >
        <House size={10} aria-hidden />
        Home
      </span>
      <span
        className={`flex items-center gap-1 rounded-md px-2 py-[3px] text-[10px] ${
          tab === "code" ? "bg-white/[0.08] text-white/90" : c.muted
        }`}
      >
        <Code size={10} aria-hidden />
        Code
      </span>
      {tab === "code" ? (
        <span className="ml-0.5 flex items-center gap-1 text-[9.5px] text-white/75">
          <span className="text-white/50">Direct Routing</span>
          <span className={c.faint}>·</span>
          <span className="font-medium text-white/90">Jeus</span>
        </span>
      ) : (
        <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-px text-[8.5px] text-white/50">
          Direct Routing
        </span>
      )}
      {project ? (
        <span className="ml-1 flex items-center gap-1 text-[10px] text-white/70">
          <Folder size={10} aria-hidden />
          {project}
          <ChevronDown size={9} className={c.faint} aria-hidden />
        </span>
      ) : null}
      {tab === "code" ? (
        <span className={`ml-auto flex items-center gap-2 ${c.muted}`}>
          <SquareTerminal size={11} aria-hidden />
          <GitBranch size={11} aria-hidden />
          <Globe size={11} aria-hidden />
          <FolderOpen size={11} aria-hidden />
        </span>
      ) : null}
    </div>
  );
}

function SidebarUser() {
  return (
    <div className={`mt-auto flex items-center gap-1.5 border-t px-2.5 py-2 ${c.border}`}>
      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/10 text-[8px] text-white/70">A</span>
      <span className="min-w-0 flex-1 truncate text-[10px] text-white/80">Abdullah Al Noman</span>
      <ChevronDown size={10} className={c.faint} aria-hidden />
    </div>
  );
}

function NewButton() {
  return (
    <span className="flex items-center gap-1.5 rounded-md bg-white/[0.07] px-2 py-1.5 text-[10px] text-white/85">
      <Plus size={10} aria-hidden />
      New
    </span>
  );
}

function MessageActions() {
  return (
    <span className={`flex items-center gap-1.5 ${c.faint}`}>
      <RotateCcw size={9} aria-hidden />
      <Pencil size={9} aria-hidden />
      <Copy size={9} aria-hidden />
    </span>
  );
}

function UserMessage({ children, time }: { children: ReactNode; time: string }) {
  return (
    <div className="flex flex-col items-end gap-1">
      <div className={`max-w-[78%] rounded-2xl px-3 py-2 text-[10.5px] leading-[1.5] ${c.bubble} ${c.text}`}>
        {children}
      </div>
      <span className={`flex items-center gap-2 text-[8.5px] ${c.faint}`}>
        {time}
        <MessageActions />
      </span>
    </div>
  );
}

function ReplyMeta({ model, time }: { model: string; time: string }) {
  return (
    <span className={`flex items-center gap-2 text-[8.5px] ${c.faint}`}>
      {model} · {time}
      <span className="flex items-center gap-1.5">
        <RotateCcw size={9} aria-hidden />
        <Copy size={9} aria-hidden />
      </span>
    </span>
  );
}

function Composer({
  placeholder,
  mode,
  model,
  menu,
}: {
  placeholder: string;
  mode?: string;
  model: string;
  menu?: ReactNode;
}) {
  return (
    <div className="relative shrink-0 px-3 pb-1.5 pt-1 sm:px-6">
      {menu}
      <div className={`mx-auto max-w-[30rem] rounded-xl border ${c.field}`}>
        <p className={`px-3 pb-2 pt-2 text-[10px] ${c.faint}`}>{placeholder}</p>
        <div className={`flex items-center gap-2 border-t px-2.5 py-1.5 ${c.border} ${c.muted}`}>
          <Paperclip size={10} aria-hidden />
          <ImageIcon size={10} aria-hidden />
          {mode ? <AtSign size={10} aria-hidden /> : null}
          <span className="ml-auto flex items-center gap-1.5">
            {mode ? (
              <span className="flex items-center gap-1 rounded-md border border-accent/50 bg-white/[0.04] px-1.5 py-[2px] text-[9px] text-white/80">
                {mode}
                <ChevronDown size={8} aria-hidden />
              </span>
            ) : null}
            <span className="flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-[2px] text-[9px] text-white/70">
              {model}
              <ChevronDown size={8} aria-hidden />
            </span>
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-accent text-white">
              <ArrowUp size={10} aria-hidden />
            </span>
          </span>
        </div>
      </div>
      <p className={`mt-1 text-center text-[7.5px] ${c.faint}`}>Eury is AI and can make mistakes. Please double-check responses.</p>
    </div>
  );
}

function Frame({ children, flush = false }: { children: ReactNode; flush?: boolean }) {
  return (
    <div
      className={`flex h-full min-h-0 flex-col overflow-hidden bg-[#161619] ${
        flush ? "" : "rounded-[14px] border border-white/10 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.75)]"
      }`}
    >
      <AppSurfaceMacTitleBar title="Eury Desktop" tone="dark" />
      {children}
    </div>
  );
}

function HomeScreen() {
  return (
    <>
      <TopBar tab="home" />
      <div className="flex min-h-0 flex-1">
        <aside className={`hidden w-[30%] max-w-[11rem] shrink-0 flex-col gap-1.5 border-r p-2 sm:flex ${c.sidebar}`}>
          <NewButton />
          <span className="flex items-center gap-1.5 truncate rounded-md bg-white/[0.05] px-2 py-1 text-[9.5px] text-white/80">
            <span className="h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
            <span className="truncate">Marketing points for compare</span>
          </span>
          <span className={`truncate px-2 py-1 text-[9.5px] ${c.muted}`}>Pricing page copy</span>
          <span className={`truncate px-2 py-1 text-[9.5px] ${c.muted}`}>Bangla blog outline</span>
          <SidebarUser />
        </aside>

        <div className={`flex min-w-0 flex-1 flex-col ${c.window}`}>
          <div className={`flex h-7 shrink-0 items-center gap-1 px-3 text-[10px] text-white/80`}>
            Marketing points for compare
            <ChevronDown size={9} className={c.faint} aria-hidden />
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden px-3 pt-1 sm:px-6">
            <UserMessage time="Nov 23, 2026 at 6:59 PM">
              My app lets you run multiple models on one screen and compare results. What should the marketing site
              highlight?
            </UserMessage>
            <div className={`max-w-[88%] space-y-1.5 text-[10.5px] leading-[1.55] ${c.text}`}>
              <p>Lead with what people feel on day one:</p>
              <ul className="space-y-1 pl-3 text-white/80 [list-style:disc]">
                <li>
                  <span className="font-semibold text-white">Side-by-side answers</span> from GPT, Claude, and Gemini
                </li>
                <li>
                  <span className="font-semibold text-white">One subscription</span> instead of three
                </li>
                <li>
                  <span className="font-semibold text-white">Same thread</span> when you switch models
                </li>
              </ul>
            </div>
            <ReplyMeta model="Gemini 3.7 Flash" time="Nov 23, 2026 at 6:59 PM" />
          </div>
          <Composer placeholder="Write a message…" model="Gemini 3.7 Flash Lite" />
        </div>
      </div>
    </>
  );
}

const MODES = [
  { name: "Agent", desc: "Reads and edits the project, asking before risky steps." },
  { name: "Plan", desc: "Writes a step-by-step plan first. Changes nothing." },
  { name: "Ask", desc: "Answers questions about the code. Can run diagnostic commands." },
  { name: "Build", desc: "Carries out an approved plan, step by step." },
];

function ModeMenu() {
  return (
    <div className="absolute bottom-[calc(100%-0.5rem)] right-3 z-10 w-[11.5rem] rounded-lg border border-white/10 bg-[#202024] p-1 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] sm:right-[22%]">
      {MODES.map((m, i) => (
        <div key={m.name} className={`rounded-md px-2 py-1.5 ${i === 0 ? "bg-white/[0.07]" : ""}`}>
          <p className="flex items-center justify-between text-[9.5px] font-medium text-white/90">
            {m.name}
            {i === 0 ? <Check size={9} className="text-accent" aria-hidden /> : null}
          </p>
          <p className={`mt-0.5 text-[8px] leading-snug ${c.muted}`}>{m.desc}</p>
        </div>
      ))}
    </div>
  );
}

function CodeLayout({
  chats,
  activeChat,
  children,
  footer,
  project = "Eury Test",
}: {
  chats: string[];
  activeChat?: number;
  children: ReactNode;
  footer?: ReactNode;
  project?: string;
}) {
  return (
    <>
      <TopBar tab="code" project={project} />
      <div className="flex min-h-0 flex-1">
        <aside className={`hidden w-[30%] max-w-[11rem] shrink-0 flex-col gap-1.5 border-r p-2 sm:flex ${c.sidebar}`}>
          <NewButton />
          <p className={`mt-1 flex items-center justify-between px-1 text-[8.5px] ${c.faint}`}>
            Project history
            <Folder size={9} aria-hidden />
          </p>
          <p className="flex items-center gap-1 px-1 text-[9.5px] text-white/75">
            <ChevronDown size={9} className={c.faint} aria-hidden />
            <Folder size={9} aria-hidden />
            Eury Test
            <Plus size={9} className={`ml-auto ${c.faint}`} aria-hidden />
          </p>
          {chats.map((chat, i) =>
            i === activeChat ? (
              <span
                key={chat}
                className="flex items-center gap-1.5 truncate rounded-md bg-white/[0.06] px-2 py-1 text-[9.5px] text-white/85"
              >
                <span className="h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                <span className="truncate">{chat}</span>
              </span>
            ) : (
              <span key={chat} className={`truncate px-2 py-1 text-[9.5px] ${c.muted}`}>
                {chat}
              </span>
            ),
          )}
          <SidebarUser />
        </aside>

        <div className={`flex min-w-0 flex-1 flex-col ${c.window}`}>
          <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden px-3 pt-3 sm:px-6">{children}</div>
          {footer}
        </div>
      </div>
    </>
  );
}

function Thought({ seconds, ran }: { seconds: string; ran?: boolean }) {
  return (
    <p className={`flex items-center gap-1 text-[9px] ${c.muted}`}>
      <ChevronDown size={9} aria-hidden />
      {ran ? `Ran ${seconds}` : `Thought for ${seconds}`}
    </p>
  );
}

function CodeScreen() {
  return (
    <CodeLayout
      project="Eury Demo App"
      chats={["JavaScript to TypeScript Convert…", "API error handling pass"]}
      activeChat={0}
      footer={
        <Composer
          placeholder="Ask Eury to change this project…"
          mode="Auto"
          model="Gemini 4 Argon"
        />
      }
    >
      <UserMessage time="Mar 12, 2026 at 11:14 AM">conver js to ts</UserMessage>
      <Thought seconds="16 commands" ran />
      <p className={`max-w-[92%] text-[10.5px] leading-[1.5] ${c.text}`}>
        I&apos;ll review the project&apos;s JavaScript files and build setup to identify what needs converting to
        TypeScript.
      </p>
      <p className={`max-w-[92%] text-[10.5px] font-medium leading-[1.5] ${c.text}`}>
        Converted all 7 JavaScript source files to TypeScript.
      </p>
      <ul className={`max-w-[92%] space-y-1 pl-3.5 text-[10px] leading-[1.45] text-white/80 [list-style:disc]`}>
        <li>Added tsconfig, build scripts, and updated package.json for typecheck</li>
        <li>Renamed routes and components to .ts / .tsx with strict typing</li>
        <li>Verified production build and start commands</li>
      </ul>
      <ReplyMeta model="Gemini 4 Argon" time="Mar 12, 2026 at 11:16 AM" />
    </CodeLayout>
  );
}

function OpenProjectScreen() {
  return (
    <CodeLayout
      chats={["create a portfolio for me", "add dark mode toggle"]}
      footer={<Composer placeholder="Ask about Eury Test, or describe a change…" mode="Agent" model="Gemini 3.7 Flash" />}
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-2 pb-2 text-center">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
          <FolderOpen size={14} aria-hidden />
        </span>
        <p className="text-[12px] font-semibold text-white/90">Eury Test</p>
        <p className={`font-mono text-[8.5px] ${c.muted}`}>~/projects/eury-test · main</p>
        <div className={`mt-1 w-full max-w-[17rem] rounded-lg border text-left font-mono text-[8.5px] ${c.field}`}>
          {[
            ["app/", "12 files"],
            ["components/", "18 files"],
            ["package.json", "deps ready"],
          ].map(([name, meta]) => (
            <p key={name} className="flex items-center justify-between border-b border-white/[0.05] px-2.5 py-1 text-white/70 last:border-b-0">
              {name}
              <span className={c.faint}>{meta}</span>
            </p>
          ))}
        </div>
        <p className="flex items-center gap-1 text-[8.5px] text-emerald-400/90">
          <Check size={9} aria-hidden />
          Project indexed · 214 files
        </p>
      </div>
    </CodeLayout>
  );
}

function PlanScreen() {
  return (
    <CodeLayout
      chats={["add login with email", "create a portfolio for me"]}
      activeChat={0}
      footer={<Composer placeholder="" mode="Plan" model="Claude Sonnet 4.5" />}
    >
      <UserMessage time="Nov 24, 2026 at 6:10 PM">
        add login with email to <span className="text-accent">@app/</span>
      </UserMessage>
      <Thought seconds="3.1s" />
      <p className={`text-[10.5px] ${c.text}`}>Here’s the plan — nothing changes until you approve:</p>
      <ol className="max-w-[90%] space-y-1">
        {[
          "Add /login page with email + password form",
          "Create auth API route and session helper",
          "Protect /dashboard and redirect guests",
          "Write tests for sign-in and sign-out",
        ].map((stepText, i) => (
          <li key={stepText} className={`flex gap-2 rounded-md border px-2.5 py-1 text-[9.5px] text-white/80 ${c.field}`}>
            <span className="font-mono text-accent">{i + 1}.</span>
            {stepText}
          </li>
        ))}
      </ol>
      <span className="w-fit rounded-md bg-accent px-2.5 py-1 text-[9px] font-medium text-white">Build this plan</span>
    </CodeLayout>
  );
}

function ReviewScreen() {
  return (
    <CodeLayout
      chats={["add login with email", "create a portfolio for me"]}
      activeChat={0}
      footer={<Composer placeholder="Ask for changes…" mode="Build" model="Claude Sonnet 4.5" />}
    >
      <p className={`text-[10.5px] ${c.text}`}>Step 2 done — 3 files changed. Review before applying:</p>
      <div className={`overflow-hidden rounded-lg border ${c.field}`}>
        <div className={`flex items-center justify-between border-b px-2.5 py-1 font-mono text-[9px] ${c.border}`}>
          <span className="text-white/80">app/api/auth/route.ts</span>
          <span>
            <span className="text-emerald-400/90">+24</span> <span className="text-red-400/80">−3</span>
          </span>
        </div>
        <div className="font-mono text-[8.5px] leading-[1.6]">
          <p className="bg-red-500/10 px-2.5 text-red-300/80">− return NextResponse.json(null)</p>
          <p className="bg-emerald-500/10 px-2.5 text-emerald-300/90">+ const user = await verifyEmail(body)</p>
          <p className="bg-emerald-500/10 px-2.5 text-emerald-300/90">+ await createSession(user.id)</p>
          <p className="bg-emerald-500/10 px-2.5 text-emerald-300/90">+ return NextResponse.json({"{ ok: true }"})</p>
        </div>
        <div className={`flex items-center justify-between border-t px-2.5 py-1 font-mono text-[8.5px] ${c.border} ${c.muted}`}>
          <span>lib/session.ts · app/login/page.tsx</span>
          <span className="flex gap-1.5 font-sans">
            <span className="rounded border border-white/15 px-1.5 py-px text-white/70">Reject</span>
            <span className="rounded bg-accent px-1.5 py-px text-white">Accept all</span>
          </span>
        </div>
      </div>
      <ReplyMeta model="Claude Sonnet 4.5" time="Nov 24, 2026 at 6:12 PM" />
    </CodeLayout>
  );
}

function ShipScreen() {
  return (
    <CodeLayout
      chats={["add login with email", "create a portfolio for me"]}
      activeChat={0}
      footer={
        <div className={`shrink-0 border-t bg-[#0f0f11] px-3 py-2 font-mono text-[8.5px] leading-[1.65] sm:px-4 ${c.border}`}>
          <p className={`mb-1 flex items-center gap-1.5 text-[8px] uppercase tracking-wider ${c.faint}`}>
            <SquareTerminal size={9} aria-hidden />
            Terminal
          </p>
          <p className={c.muted}>$ pnpm test</p>
          <p className="text-emerald-400/90">✓ 18 passed · auth, session, login</p>
          <p className={c.muted}>$ git commit -m &quot;add email login&quot; &amp;&amp; git push</p>
          <p className="text-accent">→ main · pushed 3 files</p>
        </div>
      }
    >
      <p className={`text-[10.5px] ${c.text}`}>All 4 steps done. Tests pass — ready to push.</p>
      <div className={`max-w-[88%] rounded-lg border divide-y divide-white/[0.06] font-mono text-[9px] ${c.field}`}>
        {["app/login/page.tsx", "app/api/auth/route.ts", "lib/session.ts"].map((file) => (
          <p key={file} className="flex items-center justify-between px-2.5 py-1 text-white/70">
            {file}
            <Check size={9} className="text-emerald-400/90" aria-hidden />
          </p>
        ))}
      </div>
      <ReplyMeta model="Claude Sonnet 4.5" time="Nov 24, 2026 at 6:14 PM" />
    </CodeLayout>
  );
}

const SETTINGS_NAV: Array<{ label: string; icon: typeof User; active?: boolean }> = [
  { label: "Profile", icon: User },
  { label: "Personalization", icon: Sparkles },
  { label: "Workspace", icon: SlidersHorizontal, active: true },
  { label: "Billing", icon: CreditCard },
  { label: "Privacy", icon: Shield },
  { label: "Account", icon: LogOut },
];

const SETTINGS_APP_NAV: Array<{ label: string; icon: typeof User }> = [
  { label: "Desktop", icon: Monitor },
  { label: "Capabilities", icon: Puzzle },
  { label: "Time and focus", icon: Clock },
  { label: "Memory & Context", icon: Brain },
  { label: "MCP servers", icon: Server },
  { label: "Extensions", icon: Blocks },
];

function SettingsScreen() {
  return (
    <>
      <TopBar tab="code" project="Eury Test" />
      <div className="relative flex min-h-0 flex-1 bg-[#121214]">
        <div className="absolute inset-0 bg-black/45" aria-hidden />
        <div className="absolute inset-x-[4%] inset-y-[7%] flex overflow-hidden rounded-xl border border-white/10 bg-[#1c1c20] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)] sm:inset-x-[9%]">
          <nav className={`hidden w-[34%] shrink-0 flex-col gap-0.5 overflow-hidden border-r p-2 sm:flex ${c.border} bg-[#19191c]`}>
            <span className={`mb-1 flex items-center gap-1.5 rounded-md border px-2 py-1 text-[9px] ${c.field} ${c.faint}`}>
              <Search size={9} aria-hidden />
              Search settings
            </span>
            {SETTINGS_NAV.map(({ label, icon: Icon, active }) => (
              <span
                key={label}
                className={`flex items-center gap-1.5 rounded-md px-2 py-[3px] text-[9.5px] ${
                  active ? "bg-white/[0.08] text-white/90" : "text-white/60"
                }`}
              >
                <Icon size={9} aria-hidden />
                {label}
              </span>
            ))}
            <p className={`mt-1.5 px-2 text-[7.5px] uppercase tracking-wider ${c.faint}`}>Application</p>
            {SETTINGS_APP_NAV.map(({ label, icon: Icon }) => (
              <span key={label} className="flex items-center gap-1.5 px-2 py-[3px] text-[9.5px] text-white/60">
                <Icon size={9} aria-hidden />
                {label}
              </span>
            ))}
          </nav>

          <div className="min-w-0 flex-1 p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-semibold text-white/90">Workspace</p>
              <X size={11} className={c.muted} aria-hidden />
            </div>
            <p className="mt-2.5 text-[10px] font-medium text-white/85">Workspace defaults</p>
            <p className={`text-[8.5px] ${c.muted}`}>Applied when you start a new chat or code session.</p>

            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div>
                <p className="mb-1 text-[9px] text-white/75">Default model</p>
                <span className={`flex items-center justify-between rounded-md border px-2 py-1.5 text-[9.5px] text-white/85 ${c.field}`}>
                  Gemini 3.7 Flash — google
                  <ChevronDown size={9} className={c.muted} aria-hidden />
                </span>
              </div>
              <div>
                <p className="mb-1 text-[9px] text-white/75">Default reasoning effort</p>
                <div className="grid grid-cols-3 gap-1">
                  {["Low", "Medium", "High"].map((level, i) => (
                    <span
                      key={level}
                      className={`rounded-md border py-1.5 text-center text-[9px] ${
                        i === 0 ? "border-accent/60 bg-accent/15 text-accent" : `${c.field} text-white/70`
                      }`}
                    >
                      {level}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-3 text-[9px] text-white/75">Inference backend</p>
            <p className={`mt-0.5 text-[8.5px] leading-snug ${c.muted}`}>
              Eury compresses prompts and shows % tokens saved. Direct Routing sends requests to the model without
              Eury compression.
            </p>
            <div className="mt-1.5 grid grid-cols-2 gap-1.5">
              <span className={`rounded-md border py-1.5 text-center text-[9.5px] text-white/70 ${c.field}`}>Eury</span>
              <span className="rounded-md border border-accent/60 bg-accent/15 py-1.5 text-center text-[9.5px] text-accent">
                Direct Routing
              </span>
            </div>
            <p className="mt-2.5 flex items-center gap-1 text-[9px] text-accent">
              Advanced
              <ChevronDown size={9} aria-hidden />
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

const SCREENS: Record<EuryDesktopScreen, () => ReactNode> = {
  home: HomeScreen,
  code: CodeScreen,
  settings: SettingsScreen,
  open: OpenProjectScreen,
  plan: PlanScreen,
  review: ReviewScreen,
  ship: ShipScreen,
};

const desktopStageShell =
  "site-eury-desktop-stage hero-ide-shell relative h-full w-full min-h-0 overflow-hidden rounded-[1.05rem] border border-white/10 bg-[#161619] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)]";

export function EuryDesktopScreens({
  screen,
  className = "",
  flush = false,
}: {
  screen: EuryDesktopScreen;
  className?: string;
  /** Edge-to-edge inside a parent card that already has its own rounding and border. */
  flush?: boolean;
}) {
  const Screen = SCREENS[screen];
  return (
    <div className={`h-full w-full ${className}`}>
      <Frame flush={flush}>
        <Screen />
      </Frame>
    </div>
  );
}

/** Dark Mac-style bezel for marketing sections (modes, stories, how-it-works). */
export function EuryDesktopMarketingStage({
  screen,
  className = "",
}: {
  screen: EuryDesktopScreen;
  className?: string;
}) {
  return (
    <div className={`${desktopStageShell} ${className}`}>
      <EuryDesktopScreens screen={screen} flush className="h-full min-h-0" />
    </div>
  );
}
