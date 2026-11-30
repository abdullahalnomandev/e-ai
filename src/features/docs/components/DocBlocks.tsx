import type { ReactNode } from "react";
import { Info } from "lucide-react";

/** A section heading with an anchor the "on this page" rail and search link to. */
export function DocH2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="group mb-2 mt-0 scroll-mt-24 text-[1.5rem] font-semibold leading-snug tracking-tight">
      <a href={`#${id}`} className="no-underline">
        {children}
        <span className="ml-2 text-base text-muted-dim opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">
          #
        </span>
      </a>
    </h2>
  );
}

export function DocH3({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h3 id={id} className="mb-1.5 mt-5 scroll-mt-24 text-lg font-semibold">
      {children}
    </h3>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-base leading-[1.7] text-foreground">{children}</p>;
}

/** The opening paragraph of a page: slightly larger, calmer. */
export function Lede({ children }: { children: ReactNode }) {
  return <p className="mb-0 text-[1.0625rem] leading-7 text-foreground/80">{children}</p>;
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="my-3 flex gap-3 rounded-xl border border-theme bg-black/[0.025] p-3.5 text-[15px] leading-6 text-foreground/80 dark:bg-white/[0.04]">
      <Info size={16} className="mt-0.5 shrink-0" />
      <div>{children}</div>
    </div>
  );
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mb-3 list-disc space-y-1.5 pl-5 text-base leading-[1.65] text-foreground marker:text-muted-dim">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export function Steps({ steps }: { steps: { title: string; body: ReactNode }[] }) {
  return (
    <ol className="mb-3 flex flex-col gap-3">
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-3">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-theme text-[11px] font-semibold text-accent">
            {index + 1}
          </span>
          <div>
            <p className="text-[15px] font-medium leading-snug">{step.title}</p>
            <div className="mt-0.5 text-[15px] leading-6 text-foreground/75">{step.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** A table that scrolls on its own rather than stretching the page. */
export function DocTable({
  head,
  rows,
  caption,
}: {
  head: string[];
  rows: ReactNode[][];
  caption?: string;
}) {
  return (
    <div className="my-3 overflow-x-auto rounded-xl border border-theme">
      <table className="w-full min-w-[34rem] border-collapse text-left text-[15px]">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-black/[0.035] text-[13px] text-muted dark:bg-white/[0.05]">
          <tr>
            {head.map((label) => (
              <th key={label} scope="col" className="whitespace-nowrap px-5 py-3 font-normal">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-theme">
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`px-5 py-4 align-top ${cellIndex === 0 ? "font-semibold" : "text-foreground"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
