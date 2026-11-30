"use client";

import type { ReactNode } from "react";
import {
  ArrowLeft,
  Database,
  FileText,
  LayoutGrid,
  PanelLeftClose,
  Plus,
  Search,
  SlidersHorizontal,
  Trash2,
  ArrowUpDown,
  Workflow,
  Users,
} from "lucide-react";
import {
  appSurfacePreviewScale,
  type AppSurfacePreviewVariant,
} from "@/features/site/work/app-surface-preview-scale";

export const shell = {
  root: "bg-[#141418] text-[#e8eaef]",
  sidebar: "border-white/10 bg-[#1c1c22]",
  main: "bg-[#141418]",
  border: "border-white/10",
  muted: "text-white/45",
  label: "text-white/35",
  title: "text-[#f2f3f5]",
  chip: "border-white/12 bg-white/[0.04] text-white/70",
  input: "border-white/12 bg-[#141418] text-white/35",
  card: "border-white/10 bg-[#1c1c22]",
  activeNav: "bg-accent/15 font-medium text-accent",
  nav: "text-white/55",
  btn: "bg-accent text-white",
  iconBg: "bg-accent/15 text-accent",
  footerCard: "border-white/10 bg-[#1c1c22]",
  badge: "bg-white/10 text-white/55",
  upgrade: "border-white/12 text-white/70",
  run: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
};

export function AppPreviewUserFooter({
  plan = "Free",
  variant = "embed",
}: {
  plan?: string;
  variant?: AppSurfacePreviewVariant;
}) {
  const s = appSurfacePreviewScale(variant);
  const avatar = variant === "marketing" ? "h-9 w-9 text-[11px]" : "h-7 w-7 text-[10px]";

  return (
    <div className={`app-surface-footer mt-auto border-t ${shell.border} ${s.footerPad}`}>
      <div className={`flex items-center gap-2.5 rounded-xl border ${shell.footerCard} px-2.5 py-2`}>
        <span className={`flex shrink-0 items-center justify-center rounded-full font-semibold ${shell.btn} ${avatar}`}>
          AA
        </span>
        <div className="min-w-0 flex-1">
          <p className={`truncate font-medium ${shell.title} ${s.footerName}`}>Abdullah Al Noman</p>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
            <span className={`rounded px-1.5 py-px font-medium ${shell.badge} ${s.footerBadge}`}>{plan}</span>
            <span className={`rounded-md border px-1.5 py-px font-medium ${shell.upgrade} ${s.footerBadge}`}>
              Upgrade
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AppPreviewSidebarShell({
  title,
  children,
  plan,
  variant = "embed",
}: {
  title: string;
  children: ReactNode;
  plan?: string;
  variant?: AppSurfacePreviewVariant;
}) {
  const s = appSurfacePreviewScale(variant);
  return (
    <aside
      className={`app-surface-sidebar flex h-full min-h-0 shrink-0 flex-col self-stretch border-r ${shell.sidebar} ${s.sidebar}`}
    >
      <div className={`flex items-center justify-between gap-2 border-b ${shell.border} ${s.headerPad}`}>
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          <ArrowLeft size={s.iconMd} className={`shrink-0 ${shell.muted}`} aria-hidden />
          <span className={`min-w-0 truncate font-semibold ${shell.title} ${s.sideTitle}`}>{title}</span>
        </div>
        <PanelLeftClose size={s.iconMd} className={`shrink-0 ${shell.label}`} aria-hidden />
      </div>
      <div className={`flex min-h-0 flex-1 flex-col gap-2 overflow-hidden ${s.sidePad} ${s.nav} ${shell.nav}`}>
        {children}
      </div>
      <AppPreviewUserFooter plan={plan} variant={variant} />
    </aside>
  );
}

const NavItem = ({
  label,
  active,
  icon: Icon,
  iconSize = 11,
}: {
  label: string;
  active?: boolean;
  icon: typeof LayoutGrid;
  iconSize?: number;
}) => (
  <p
    className={`app-surface-nav-item flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors ${active ? shell.activeNav : shell.nav
      }`}
  >
    <Icon size={iconSize} className="shrink-0 opacity-85" aria-hidden />
    <span className="min-w-0 truncate">{label}</span>
  </p>
);

export type AgenticSystemsScene = "empty" | "library" | "data" | "run";

const AGENTIC_SYSTEMS = [
  { name: "PR review pipeline", folder: "Client — Acme", running: false },
  { name: "Nightly changelog", folder: "Templates", running: false },
  { name: "Deploy checklist", folder: "Uncategorized", running: true },
];

function AgenticListToolbar({ variant = "embed" }: { variant?: AppSurfacePreviewVariant }) {
  const s = appSurfacePreviewScale(variant);
  const chip = `app-surface-chip flex items-center gap-1.5 rounded-lg border px-2 py-1 ${shell.chip} ${s.chip}`;
  const primaryBtn = `app-surface-btn-primary shrink-0 rounded-lg px-3 py-1.5 font-medium ${shell.btn} ${s.btn}`;

  if (variant === "marketing") {
    return (
      <div className={`app-surface-toolbar space-y-3 border-b ${shell.border} pb-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className={`font-semibold ${shell.title} ${s.h2}`}>All agentic systems</h2>
          <span className={primaryBtn}>+ Create agentic system</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className={chip}>
            <SlidersHorizontal size={s.iconSm} aria-hidden />
            All
          </span>
          <span className={chip}>
            <ArrowUpDown size={s.iconSm} aria-hidden />
            Name: A–Z
          </span>
          <span className={`${chip} min-w-[7rem] flex-1 sm:flex-none`}>
            <Search size={s.iconSm} aria-hidden />
            Search
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 border-b ${shell.border} pb-2`}>
      <h2 className={`mr-auto font-semibold ${shell.title} ${s.h2}`}>All agentic systems</h2>
      <span className={chip}>
        <SlidersHorizontal size={s.iconSm} aria-hidden />
        All
      </span>
      <span className={chip}>
        <ArrowUpDown size={s.iconSm} aria-hidden />
        Name: A–Z
      </span>
      <span className={chip}>
        <Search size={s.iconSm} aria-hidden />
        Search
      </span>
      <span className={primaryBtn}>+ Create agentic system</span>
    </div>
  );
}

function AgenticSidebar({
  scene,
  variant = "embed",
}: {
  scene: AgenticSystemsScene;
  variant?: AppSurfacePreviewVariant;
}) {
  const s = appSurfacePreviewScale(variant);
  const templatesActive = scene === "library" || scene === "run";
  const dataActive = scene === "data";
  const isEmpty = scene === "empty";

  return (
    <AppPreviewSidebarShell
      title="Agentic Systems"
      plan={isEmpty ? "Free" : "Pro"}
      variant={variant}
    >
      <p className={`px-1 ${shell.label} ${s.label}`}>Agentic systems</p>
      <NavItem
        label="All"
        active={scene === "empty" || ((scene === "library" || scene === "run") && !dataActive)}
        icon={LayoutGrid}
        iconSize={s.iconSm}
      />
      <NavItem label="Uncategorized" icon={LayoutGrid} iconSize={s.iconSm} />
      <NavItem label="Templates" active={templatesActive && !isEmpty} icon={LayoutGrid} iconSize={s.iconSm} />
      <NavItem label="Trash" icon={Trash2} iconSize={s.iconSm} />
      <p className={`mt-2 px-1 ${shell.label} ${s.label}`}>Data</p>
      <NavItem label="Data structures" active={dataActive} icon={Database} iconSize={s.iconSm} />
      <NavItem label="Data stores" icon={Database} iconSize={s.iconSm} />
      <div className="mt-2 flex items-center justify-between px-1">
        <span className={`text-[max(8px,0.95cqw)] font-semibold uppercase tracking-wider ${shell.label}`}>
          Folders
        </span>
        <Plus size={11} className={shell.muted} aria-hidden />
      </div>
      {!isEmpty ? <p className={`rounded-md px-1.5 py-1 ${shell.activeNav}`}>Client — Acme</p> : null}
    </AppPreviewSidebarShell>
  );
}

/** Hub Agentic Systems app (dark) — scenes match in-product navigation. */
export function AgenticSystemsMarketingPreview({
  className = "",
  scene = "empty",
  variant = "embed",
}: {
  className?: string;
  scene?: AgenticSystemsScene;
  variant?: AppSurfacePreviewVariant;
}) {
  const showRun = scene === "run";
  const s = appSurfacePreviewScale(variant);
  const marketingClass = variant === "marketing" ? " app-surface-preview--marketing" : "";

  return (
    <div
      className={`app-surface-preview app-surface-preview--dark flex h-full min-h-0 w-full flex-col overflow-hidden text-left antialiased ${shell.root}${marketingClass} ${className}`}
    >
      <div className="flex min-h-0 flex-1 items-stretch overflow-hidden">
        <AgenticSidebar scene={scene} variant={variant} />

        <div className={`app-surface-main flex min-w-0 flex-1 flex-col ${s.mainPad} ${shell.main}`}>
          <AgenticListToolbar variant={variant} />

          {scene === "empty" ? (
            <div className="app-surface-empty flex flex-1 flex-col items-center justify-center gap-3 px-4 py-10 text-center">
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/30 shadow-[0_12px_40px_-16px_color-mix(in_srgb,var(--accent)_55%,transparent)] ${shell.iconBg}`}
              >
                <Workflow size={s.iconLg} strokeWidth={1.5} aria-hidden />
              </span>
              <p className={`max-w-sm leading-snug ${shell.muted} ${variant === "marketing" ? "text-[14px]" : s.body}`}>
                No agentic systems yet. Create one to get started.
              </p>
              <span className={`app-surface-btn-primary rounded-lg px-4 py-2 font-medium ${shell.btn} ${s.btn}`}>
                + Create agentic system
              </span>
            </div>
          ) : null}

          {scene === "data" ? (
            <div className="mt-3 flex flex-1 flex-col gap-2">
              <p className={`text-[max(10px,1.1cqw)] font-medium ${shell.title}`}>Data structures</p>
              <p className={`text-[max(9px,1.05cqw)] leading-relaxed ${shell.muted}`}>
                Typed shapes your steps read and write — JSON schema, tables, and variables shared across systems.
              </p>
              <div className={`mt-1 space-y-1.5 rounded-xl border p-2 ${shell.card}`}>
                {["ReleaseContext", "RepoDiff", "ChecklistItem"].map((row) => (
                  <div
                    key={row}
                    className={`flex items-center justify-between rounded-lg border px-2 py-1.5 ${shell.input}`}
                  >
                    <span className={`text-[max(9px,1.05cqw)] ${shell.title}`}>{row}</span>
                    <span className={`font-mono text-[8px] ${shell.muted}`}>schema</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {scene === "library" || scene === "run" ? (
            <div className="mt-2 grid flex-1 gap-1.5 content-start">
              {AGENTIC_SYSTEMS.map((sys) => (
                <div key={sys.name} className={`flex items-center gap-2 rounded-lg border px-2 py-2 ${shell.card}`}>
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${shell.iconBg}`}>
                    <Workflow size={14} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className={`truncate text-[max(10px,1.1cqw)] font-medium ${shell.title}`}>{sys.name}</p>
                    <p className={`truncate text-[max(8px,0.95cqw)] ${shell.muted}`}>{sys.folder}</p>
                  </div>
                  {showRun && sys.running ? (
                    <span className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[8px] font-medium ${shell.run}`}>
                      Running
                    </span>
                  ) : (
                    <span className={`shrink-0 text-[8px] ${shell.muted}`}>Idle</span>
                  )}
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export type CollabScene = "empty" | "create" | "project" | "edit";

/** Hub Collab app (dark). */
export function CollabMarketingPreview({
  className = "",
  scene = "empty",
  variant = "embed",
}: {
  className?: string;
  scene?: CollabScene;
  variant?: AppSurfacePreviewVariant;
}) {
  const s = appSurfacePreviewScale(variant);
  const marketingClass = variant === "marketing" ? " app-surface-preview--marketing" : "";
  const projects =
    scene === "project" || scene === "edit"
      ? [
        { name: "Acme — Q4 launch", active: true },
        { name: "Internal playbooks", active: false },
      ]
      : [];

  return (
    <div
      className={`app-surface-preview app-surface-preview--dark flex h-full min-h-0 w-full flex-col overflow-hidden text-left antialiased ${shell.root}${marketingClass} ${className}`}
    >
      <div className="flex min-h-0 flex-1 items-stretch overflow-hidden">
        <AppPreviewSidebarShell title="Collab" plan="Free" variant={variant}>
          <div className="flex items-center justify-between px-1">
            <span className={`${shell.label} ${s.label}`}>Projects</span>
            <Plus size={s.iconSm} className={shell.muted} aria-hidden />
          </div>
          {projects.length ? (
            projects.map((p) => (
              <p key={p.name} className={`rounded-md px-1.5 py-1 ${p.active ? shell.activeNav : shell.nav}`}>
                {p.name}
              </p>
            ))
          ) : (
            <p className={`px-1.5 py-2 text-[max(9px,1.05cqw)] ${shell.muted}`}>No projects yet</p>
          )}
          {scene === "edit" ? (
            <p className={`mt-2 flex items-center gap-1 rounded-md px-1.5 py-1 ${shell.nav}`}>
              <Users size={10} aria-hidden />3 members
            </p>
          ) : null}
        </AppPreviewSidebarShell>

        <div className={`app-surface-main flex min-w-0 flex-1 flex-col ${s.mainPad} ${shell.main}`}>
          <h2 className={`font-semibold ${shell.title} ${s.h2}`}>Projects</h2>
          <p className={`mt-2 max-w-lg ${shell.muted} ${s.body}`}>
            Create a project, then add documents or upload files. Open any document to edit with your team.
          </p>

          {scene === "empty" || scene === "create" ? (
            <div className="app-surface-empty flex flex-1 flex-col items-center justify-center py-8">
              <div
                className={`w-full max-w-md rounded-2xl border px-5 py-5 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.65)] ${shell.card}`}
              >
                <p className={`mb-4 text-center ${shell.muted} ${variant === "marketing" ? "text-[13px]" : s.body}`}>
                  {scene === "create" ? "Name your first shared project" : "No projects yet. Create one above to get started."}
                </p>
                <div className={`flex flex-col gap-2 sm:flex-row sm:items-center ${variant === "marketing" ? "" : ""}`}>
                  <span
                    className={`min-w-0 flex-1 rounded-lg border px-3 py-2 text-left ${shell.input} ${s.input} ${scene === "create" ? shell.title : ""}`}
                  >
                    {scene === "create" ? "Acme — Q4 launch" : "Project name"}
                  </span>
                  <span className={`app-surface-btn-primary shrink-0 rounded-lg px-3 py-2 text-center font-medium ${shell.btn} ${s.btn}`}>
                    + New project
                  </span>
                </div>
              </div>
            </div>
          ) : null}

          {scene === "project" ? (
            <div className="mt-3 flex flex-1 flex-col gap-1.5">
              <p className={`text-[max(9px,1.05cqw)] font-medium ${shell.title}`}>Documents</p>
              {["Product brief.md", "Release notes.md", "Client feedback.pdf"].map((doc) => (
                <div key={doc} className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${shell.card}`}>
                  <FileText size={12} className={shell.muted} aria-hidden />
                  <span className={`text-[max(9px,1.05cqw)] ${shell.title}`}>{doc}</span>
                </div>
              ))}
              <span className={`mt-1 w-fit rounded-md border border-dashed px-2 py-1 text-[max(8px,0.95cqw)] ${shell.chip}`}>
                + Add document
              </span>
            </div>
          ) : null}

          {scene === "edit" ? (
            <div className={`mt-3 flex flex-1 flex-col overflow-hidden rounded-xl border ${shell.card}`}>
              <div className={`border-b px-3 py-2 ${shell.border}`}>
                <p className={`text-[max(10px,1.1cqw)] font-medium ${shell.title}`}>Release notes.md</p>
                <p className={`text-[max(8px,0.95cqw)] ${shell.muted}`}>Editing with team · synced</p>
              </div>
              <div className={`space-y-1 px-3 py-2 text-[max(9px,1.05cqw)] leading-relaxed ${shell.muted}`}>
                <p className={shell.title}>## Ship checklist</p>
                <p>- QA sign-off on staging</p>
                <p>- Update changelog in repo</p>
                <p className="text-accent/90">▌</p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}