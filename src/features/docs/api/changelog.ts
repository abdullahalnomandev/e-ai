import { backendFetch, throwIfNotOk } from "@/shared/lib/backend/client";

export type ChangelogKind = "new" | "improved" | "fixed";

/** A published line of the Changelog, as the public docs read it. */
export type ChangelogEntry = {
  id: string;
  kind: ChangelogKind;
  title: string;
  body: string;
  publishedAt: string;
};

/** A desktop release that has notes. */
export type ReleaseNote = {
  id: string;
  version: string;
  notes: string;
  isCurrent: boolean;
  releasedAt: string;
};

export async function fetchChangelog(): Promise<ChangelogEntry[]> {
  const response = await backendFetch("/changelog", { method: "GET" });
  await throwIfNotOk(response);
  return (await response.json()) as ChangelogEntry[];
}

export async function fetchReleaseNotes(): Promise<ReleaseNote[]> {
  const response = await backendFetch("/changelog/release-notes", { method: "GET" });
  await throwIfNotOk(response);
  return (await response.json()) as ReleaseNote[];
}
