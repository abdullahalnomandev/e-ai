import Link from "next/link";
import { Callout, DocH2, Lede, P, Steps } from "@/features/docs/components/DocBlocks";

export default async function QuickstartPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <>
      <Lede>Create an account, pick a model and send your first message.</Lede>

      <DocH2 id="create-an-account">Create an account</DocH2>
      <P>
        <Link href={`/${locale}/register`} className="text-accent underline underline-offset-2">
          Sign up
        </Link>{" "}
        for a free account. Every account starts on the Free plan with included usage, so you can try Eury before you
        pay anything.
      </P>

      <DocH2 id="start-a-chat">Start a chat</DocH2>
      <Steps
        steps={[
          { title: "Open Chat", body: "Choose New chat in the sidebar." },
          { title: "Write your message", body: "Press Enter to send, Shift+Enter for a new line." },
          {
            title: "Read the answer",
            body: "Replies stream in as they are written. Use Stop at any time to end one early.",
          },
        ]}
      />

      <DocH2 id="pick-a-model">Pick a model</DocH2>
      <P>
        The model picker in the message box lists every model available to you. Reasoning models can
        also offer an effort setting, and some models offer a larger context window. Each model has
        its own price; see{" "}
        <Link href={`/${locale}/docs/models-pricing#models`} className="text-accent underline underline-offset-2">
          Models &amp; Pricing
        </Link>
        .
      </P>

      <DocH2 id="attach-files">Attach files</DocH2>
      <P>
        The attach button offers only what the selected model can read. If a model accepts no
        attachments, the button and the microphone are hidden; switch to a model that does, and they
        appear.
      </P>
      <Callout>
        Voice input records audio and sends it as an attachment, so it is available only on models
        that accept audio.
      </Callout>

      <DocH2 id="get-the-desktop-app">Get the desktop app</DocH2>
      <P>
        The desktop app signs in with the same account, so your plan and usage carry over. It adds a
        coding agent that works in your own folders, a built-in browser, and a diff view you can open
        in the built-in editor, VS Code or Cursor.
      </P>

      <DocH2 id="keep-an-eye-on-usage">Keep an eye on usage</DocH2>
      <P>
        Your included usage and what you have spent are shown under Settings, in Usage. Eury tells you
        when your credit is running low and when it has run out, so a request never fails without
        explanation.
      </P>
    </>
  );
}
