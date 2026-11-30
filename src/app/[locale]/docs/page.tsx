import Link from "next/link";
import { Bullets, DocH2, Lede, P } from "@/features/docs/components/DocBlocks";

export default async function WelcomeDocsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const to = (path: string) => `/${locale}/docs${path}`;
  return (
    <>
      <Lede>
        Eury is one workspace for working with the best AI models: chat, write code, compare answers
        and bring your team along, on the web or on your desktop.
      </Lede>

      <DocH2 id="what-is-eury">What is Eury</DocH2>
      <P>
        Eury puts models from OpenAI, Anthropic, Google, xAI and other providers behind a single
        account. You choose the model that fits the task, switch between them mid-conversation, and
        pay for what you use at each model&apos;s published price, with no separate subscription per
        vendor.
      </P>

      <DocH2 id="where-eury-runs">Where Eury runs</DocH2>
      <Bullets
        items={[
          <>
            <strong>Web:</strong> chat, Code, Compare, Projects and Avatars in the browser.
          </>,
          <>
            <strong>Desktop:</strong> the same chat plus a coding agent that works on the files in
            your own folders, with a built-in browser, diffs and an editor.
          </>,
        ]}
      />

      <DocH2 id="what-you-can-do">What you can do</DocH2>
      <Bullets
        items={[
          <>
            <strong>Chat</strong> with any available model. Answers use Markdown, with key terms in
            bold, lists, tables and links to their sources.
          </>,
          <>
            <strong>Attach files</strong> that the model you picked can read: pictures, PDFs,
            documents, audio and more.
          </>,
          <>
            <strong>Code</strong> with an agent that reads your project, edits files and shows you the
            diff before you accept it.
          </>,
          <>
            <strong>Compare</strong> how different models answer the same question, side by side.
          </>,
          <>
            <strong>Organize</strong> work into Projects and share it with your team.
          </>,
        ]}
      />

      <DocH2 id="next-steps">Next steps</DocH2>
      <P>
        New here? Follow the{" "}
        <Link href={to("/quickstart")} className="text-accent underline underline-offset-2">
          Quickstart
        </Link>
        . Want to know what it costs? See{" "}
        <Link href={to("/models-pricing")} className="text-accent underline underline-offset-2">
          Models &amp; Pricing
        </Link>
        . To see what is new, read the{" "}
        <Link href={to("/changelog")} className="text-accent underline underline-offset-2">
          Changelog
        </Link>
        .
      </P>
    </>
  );
}
