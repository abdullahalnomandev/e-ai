/**
 * The docs' table of contents, in one place: the sidebar, the search, the
 * "on this page" rail and the previous/next links all read it, so a page and its
 * headings cannot drift apart. A heading listed here must be rendered with the
 * same `id` by that page's content.
 */
export type DocHeading = { id: string; title: string; level?: 2 | 3 };

export type DocPageMeta = {
  /** Path under `/docs`; the welcome page is the empty string. */
  path: string;
  title: string;
  description: string;
  headings: DocHeading[];
};

export type DocSection = { title: string; pages: DocPageMeta[] };

export const DOC_SECTIONS: DocSection[] = [
  {
    title: "Get started",
    pages: [
      {
        path: "",
        title: "Welcome",
        description: "What Eury is and where to begin.",
        headings: [
          { id: "what-is-eury", title: "What is Eury" },
          { id: "where-eury-runs", title: "Where Eury runs" },
          { id: "what-you-can-do", title: "What you can do" },
          { id: "next-steps", title: "Next steps" },
        ],
      },
      {
        path: "quickstart",
        title: "Quickstart",
        description: "Send your first message in a few minutes.",
        headings: [
          { id: "create-an-account", title: "Create an account" },
          { id: "start-a-chat", title: "Start a chat" },
          { id: "pick-a-model", title: "Pick a model" },
          { id: "attach-files", title: "Attach files" },
          { id: "get-the-desktop-app", title: "Get the desktop app" },
          { id: "keep-an-eye-on-usage", title: "Keep an eye on usage" },
        ],
      },
      {
        path: "models-pricing",
        title: "Models & Pricing",
        description: "Plans, included usage and the price of every model.",
        headings: [
          { id: "plans", title: "Plans" },
          { id: "included-usage", title: "Included usage" },
          { id: "models", title: "Models" },
          { id: "teams", title: "Teams" },
          { id: "running-out-of-credit", title: "Running out of credit" },
          { id: "faq", title: "FAQ" },
        ],
      },
    ],
  },
  {
    title: "Updates",
    pages: [
      {
        path: "changelog",
        title: "Changelog",
        description: "What changed in Eury, newest first.",
        headings: [],
      },
      {
        path: "release-notes",
        title: "Release notes",
        description: "What is in each desktop release.",
        headings: [],
      },
    ],
  },
];

export const DOC_PAGES: DocPageMeta[] = DOC_SECTIONS.flatMap((section) => section.pages);

export function docHref(localizedPath: (path: string) => string, page: DocPageMeta): string {
  return localizedPath(page.path ? `/docs/${page.path}` : "/docs");
}

/** The page for a pathname such as `/en/docs/quickstart`, or the welcome page. */
export function pageForPathname(pathname: string): DocPageMeta {
  const afterDocs = pathname.split("/docs")[1] ?? "";
  const path = afterDocs.replace(/^\/+|\/+$/g, "");
  return DOC_PAGES.find((page) => page.path === path) ?? DOC_PAGES[0];
}
