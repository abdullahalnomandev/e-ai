"use client";

import { useEffect, useState } from "react";
import { fetchChangelog, fetchReleaseNotes, type ChangelogEntry, type ReleaseNote } from "@/features/docs/api/changelog";
import { SimpleMarkdown } from "./SimpleMarkdown";
import { Callout } from "./DocBlocks";

type Loaded<T> = { state: "loading" } | { state: "error" } | { state: "ready"; data: T };

function useLoaded<T>(load: () => Promise<T>): Loaded<T> {
  const [value, setValue] = useState<Loaded<T>>({ state: "loading" });
  useEffect(() => {
    let cancelled = false;
    load()
      .then((data) => !cancelled && setValue({ state: "ready", data }))
      .catch(() => !cancelled && setValue({ state: "error" }));
    return () => {
      cancelled = true;
    };
    // `load` is a module-level function.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return value;
}

function Loading() {
  return <div className="my-5 h-32 animate-pulse rounded-xl border border-theme bg-black/[0.03] dark:bg-white/[0.04]" aria-busy="true" />;
}

const KIND_STYLE: Record<ChangelogEntry["kind"], { label: string; className: string }> = {
  new: { label: "New", className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  improved: { label: "Improved", className: "bg-sky-500/10 text-sky-600 dark:text-sky-400" },
  fixed: { label: "Fixed", className: "bg-amber-500/10 text-amber-700 dark:text-amber-400" },
};

const dayOf = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/** The Changelog: published entries, newest first, the date in the margin like a timeline. */
export function ChangelogDocs() {
  const loaded = useLoaded(fetchChangelog);

  if (loaded.state === "loading") return <Loading />;
  if (loaded.state === "error") return <Callout>The changelog could not be loaded just now. Refresh the page to try again.</Callout>;
  if (loaded.data.length === 0) return <Callout>Nothing has been published yet.</Callout>;

  return (
    <div>
      {loaded.data.map((entry, index) => {
        const date = dayOf(entry.publishedAt);
        const sameDay = index > 0 && dayOf(loaded.data[index - 1].publishedAt) === date;
        const kind = KIND_STYLE[entry.kind] ?? KIND_STYLE.new;
        return (
          <article
            key={entry.id}
            className="grid gap-x-10 gap-y-3 border-t border-theme py-7 first:border-t-0 first:pt-0 sm:grid-cols-[8.5rem_1fr]"
          >
            <div className="flex flex-row items-center gap-3 text-sm text-muted sm:flex-col sm:items-start sm:gap-2 sm:pt-3">
              {!sameDay && <span>{date}</span>}
              <span className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-medium ${kind.className}`}>{kind.label}</span>
            </div>
            <div className="min-w-0">
              <h2 className="text-[1.9rem] font-medium leading-tight tracking-tight">{entry.title}</h2>
              {entry.body && (
                <div className="docs-notes mt-3">
                  <SimpleMarkdown text={entry.body} />
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

/** Release notes: a timeline of the desktop releases that have notes, newest first. */
export function ReleaseNotesDocs() {
  const loaded = useLoaded(fetchReleaseNotes);

  if (loaded.state === "loading") return <Loading />;
  if (loaded.state === "error") return <Callout>The release notes could not be loaded just now. Refresh the page to try again.</Callout>;
  if (loaded.data.length === 0) return <Callout>No release notes have been published yet.</Callout>;

  return (
    <ol className="relative ml-1.5">
      {loaded.data.map((release: ReleaseNote) => (
        <li key={release.id} className="relative border-l border-theme pb-9 pl-8 last:border-l-transparent last:pb-0">
          <span
            className={`absolute -left-[6px] top-[5px] size-[11px] rounded-full border bg-background ${
              release.isCurrent ? "border-accent bg-accent" : "border-[var(--muted-dim)]"
            }`}
            aria-hidden="true"
          />
          <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
            <span>Desktop</span>
            <span aria-hidden="true">·</span>
            <time dateTime={release.releasedAt}>{dayOf(release.releasedAt)}</time>
            {release.isCurrent && (
              <span className="ml-1 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">Current</span>
            )}
          </p>
          <h2 id={`v${release.version}`} className="mt-2 scroll-mt-24 text-[1.9rem] font-medium leading-tight tracking-tight">
            {release.version}
          </h2>
          <div className="docs-notes mt-4">
            <SimpleMarkdown text={release.notes} />
          </div>
        </li>
      ))}
    </ol>
  );
}
