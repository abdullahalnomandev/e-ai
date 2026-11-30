"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Menu, Search, X } from "lucide-react";
import { useLocalizedPath } from "@/shared/components/LocaleProvider";
import { EuryLogo } from "@/shared/components/EuryLogo";
import ThemeToggle from "@/shared/components/ThemeToggle";
import {
  DOC_PAGES,
  DOC_SECTIONS,
  docHref,
  pageForPathname,
  type DocPageMeta,
} from "../lib/nav";

type SearchHit = { key: string; title: string; context: string; href: string };

/** Pages and the headings inside them, filtered by what was typed. */
function searchDocs(
  query: string,
  localizedPath: (path: string) => string,
): SearchHit[] {
  const needle = query.trim().toLowerCase();
  const hits: SearchHit[] = [];
  for (const page of DOC_PAGES) {
    const pageHref = docHref(localizedPath, page);
    const pageMatches =
      !needle ||
      page.title.toLowerCase().includes(needle) ||
      page.description.toLowerCase().includes(needle);
    if (pageMatches) {
      hits.push({ key: page.path || "welcome", title: page.title, context: page.description, href: pageHref });
    }
    if (!needle) continue;
    for (const heading of page.headings) {
      if (heading.title.toLowerCase().includes(needle)) {
        hits.push({
          key: `${page.path}#${heading.id}`,
          title: heading.title,
          context: page.title,
          href: `${pageHref}#${heading.id}`,
        });
      }
    }
  }
  return hits.slice(0, 12);
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const localizedPath = useLocalizedPath();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const hits = useMemo(() => searchDocs(query, localizedPath), [query, localizedPath]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const go = (hit: SearchHit | undefined) => {
    if (!hit) return;
    onClose();
    window.location.assign(hit.href);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/40 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Search the docs"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-theme bg-background shadow-2xl">
        <div className="flex items-center gap-3 border-b border-theme px-4">
          <Search size={16} className="text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") onClose();
              else if (event.key === "ArrowDown") {
                event.preventDefault();
                setIndex((current) => Math.min(current + 1, hits.length - 1));
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setIndex((current) => Math.max(current - 1, 0));
              } else if (event.key === "Enter") go(hits[index]);
            }}
            placeholder="Search docs…"
            aria-label="Search docs"
            className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
          />
          <kbd className="rounded border border-theme px-1.5 py-0.5 text-[11px] text-muted">Esc</kbd>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2">
          {hits.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-muted">Nothing matches “{query}”.</li>
          ) : (
            hits.map((hit, position) => (
              <li key={hit.key}>
                <button
                  type="button"
                  onMouseEnter={() => setIndex(position)}
                  onClick={() => go(hit)}
                  className={`flex w-full cursor-pointer flex-col items-start rounded-lg px-3 py-2 text-left ${
                    position === index ? "bg-accent/10" : ""
                  }`}
                >
                  <span className="text-sm font-medium">{hit.title}</span>
                  <span className="text-xs text-muted">{hit.context}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

function Sidebar({ page, onNavigate }: { page: DocPageMeta; onNavigate?: () => void }) {
  const localizedPath = useLocalizedPath();
  return (
    <nav aria-label="Docs" className="flex flex-col gap-8">
      {DOC_SECTIONS.map((section) => (
        <div key={section.title}>
          <p className="mb-3 text-[13px] font-medium text-muted-dim">{section.title}</p>
          <ul className="flex flex-col">
            {section.pages.map((item) => {
              const active = item.path === page.path;
              return (
                <li key={item.path || "welcome"}>
                  <Link
                    href={docHref(localizedPath, item)}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`block py-[7px] text-[15px] leading-5 transition-colors ${
                      active ? "font-medium text-accent" : "text-foreground/80 hover:text-foreground"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/** "On this page": the headings of the current page, the one being read lit. */
function OnThisPage({ page }: { page: DocPageMeta }) {
  const [active, setActive] = useState<string | null>(page.headings[0]?.id ?? null);

  useEffect(() => {
    const elements = page.headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-80px 0px -65% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [page]);

  if (page.headings.length < 2) return null;
  return (
    <aside className="hidden w-56 shrink-0 xl:block">
      <div className="sticky top-24">
        <p className="mb-3 text-[13px] font-medium text-muted-dim">On this page</p>
        <ul className="flex flex-col gap-1 border-l border-theme">
          {page.headings.map((heading) => (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                className={`-ml-px block border-l py-1 text-sm transition-colors ${
                  heading.level === 3 ? "pl-6" : "pl-3"
                } ${
                  active === heading.id
                    ? "border-accent font-medium text-accent"
                    : "border-transparent text-muted hover:text-foreground"
                }`}
              >
                {heading.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function PrevNext({ page }: { page: DocPageMeta }) {
  const localizedPath = useLocalizedPath();
  const position = DOC_PAGES.indexOf(page);
  const previous = position > 0 ? DOC_PAGES[position - 1] : null;
  const next = position < DOC_PAGES.length - 1 ? DOC_PAGES[position + 1] : null;
  if (!previous && !next) return null;
  const card = "group flex flex-1 flex-col gap-1 rounded-xl border border-theme p-4 transition-colors hover:border-accent/50";
  return (
    <div className="mt-12 flex flex-col gap-3 border-t border-theme pt-6 sm:flex-row">
      {previous ? (
        <Link href={docHref(localizedPath, previous)} className={card}>
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <ArrowLeft size={12} /> Previous
          </span>
          <span className="text-sm font-medium group-hover:text-accent">{previous.title}</span>
        </Link>
      ) : (
        <span className="flex-1" />
      )}
      {next ? (
        <Link href={docHref(localizedPath, next)} className={`${card} sm:items-end sm:text-right`}>
          <span className="flex items-center gap-1.5 text-xs text-muted">
            Next <ArrowRight size={12} />
          </span>
          <span className="text-sm font-medium group-hover:text-accent">{next.title}</span>
        </Link>
      ) : (
        <span className="flex-1" />
      )}
    </div>
  );
}

export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const localizedPath = useLocalizedPath();
  const page = pageForPathname(pathname);
  const [drawer, setDrawer] = useState(false);
  const [searching, setSearching] = useState(false);

  const closeDrawer = useCallback(() => setDrawer(false), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearching(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="docs-root min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-theme bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[90rem] items-center gap-5 px-4 sm:px-6">
          <button
            type="button"
            className="cursor-pointer rounded-lg p-1.5 text-muted hover:text-foreground lg:hidden"
            aria-label="Open navigation"
            onClick={() => setDrawer(true)}
          >
            <Menu size={18} />
          </button>
          <Link href={localizedPath("/")} className="flex items-center gap-2" aria-label="Eury home">
            <EuryLogo size={26} className="h-[26px] w-[26px]" priority />
            <span className="text-base font-bold tracking-tight">Eury</span>
          </Link>
          <span className="hidden h-5 w-px bg-[var(--border)] sm:block" aria-hidden="true" />
          <Link
            href={localizedPath("/docs")}
            className="relative hidden text-sm font-medium text-accent sm:block after:absolute after:-bottom-[17px] after:left-0 after:h-0.5 after:w-full after:bg-accent"
          >
            Docs
          </Link>

          <button
            type="button"
            onClick={() => setSearching(true)}
            className="mx-auto hidden h-9 w-full max-w-sm cursor-pointer items-center gap-2 rounded-full border border-theme px-3.5 text-sm text-muted transition-colors hover:border-accent/50 md:flex"
            aria-label="Search docs"
          >
            <Search size={14} />
            <span className="flex-1 text-left">Search docs…</span>
            <kbd className="rounded border border-theme px-1.5 text-[11px]">⌘K</kbd>
          </button>

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <button
              type="button"
              onClick={() => setSearching(true)}
              className="cursor-pointer rounded-lg p-1.5 text-muted hover:text-foreground md:hidden"
              aria-label="Search docs"
            >
              <Search size={18} />
            </button>
            <ThemeToggle />
            <Link
              href={localizedPath("/login")}
              className="rounded-full border border-theme px-4 py-1.5 text-sm font-medium transition-colors hover:border-accent/50 hover:text-accent"
            >
              Sign in
            </Link>
          </div>
        </div>
      </header>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="absolute inset-0 bg-black/40" onClick={closeDrawer} />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw] overflow-y-auto border-r border-theme bg-background p-5">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm font-semibold">Documentation</span>
              <button
                type="button"
                className="cursor-pointer rounded-lg p-1.5 text-muted hover:text-foreground"
                aria-label="Close navigation"
                onClick={closeDrawer}
              >
                <X size={18} />
              </button>
            </div>
            <Sidebar page={page} onNavigate={closeDrawer} />
          </div>
        </div>
      )}

      <div className="mx-auto flex max-w-[90rem] gap-10 px-4 sm:px-6">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto py-10 pr-4">
            <Sidebar page={page} />
          </div>
        </aside>

        <main className="min-w-0 flex-1 py-10 lg:py-16">
          <article className="mx-auto max-w-3xl">
            <p className="mb-3 text-sm text-muted">
              {DOC_SECTIONS.find((section) => section.pages.includes(page))?.title}
            </p>
            <h1 className="text-[2.25rem] font-semibold leading-tight tracking-tight">{page.title}</h1>
            <div className="docs-prose mt-4 text-base">{children}</div>
            <PrevNext page={page} />
          </article>
        </main>

        <OnThisPage key={page.path} page={page} />
      </div>

      {searching && <SearchDialog onClose={() => setSearching(false)} />}
    </div>
  );
}
