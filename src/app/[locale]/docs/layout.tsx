import type { Metadata } from "next";
import { DocsShell } from "@/features/docs/components/DocsShell";

export const metadata: Metadata = {
  title: "Eury Docs",
  description: "Guides, pricing and release notes for Eury.",
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <DocsShell>{children}</DocsShell>;
}
