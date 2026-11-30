/** One-line story for each featured slide — matches carousel order and real product flow. */
export const WORK_PRODUCT_PREVIEW: Record<
  string,
  { step: string; caption: string; mode: "chat" | "coding" | "compare" }
> = {
  "eury-ai": {
    step: "01",
    caption: "Chat in one thread — switch GPT, Claude, Gemini, and more without losing history",
    mode: "chat",
  },
  "model-compare": {
    step: "02",
    caption: "Send one prompt — answers appear side by side, then continue in chat",
    mode: "compare",
  },
  "projects-memory": {
    step: "03",
    caption: "Projects keep instructions and memory across every new chat",
    mode: "chat",
  },
  "eury-code": {
    step: "04",
    caption: "Eury Desktop on your machine — Ask, Plan, and Agent with the same account",
    mode: "coding",
  },
  "eury-vscode-extension": {
    step: "05",
    caption: "VS Code or Cursor — Eury in the activity bar, 50+ models, same credits as the web app",
    mode: "coding",
  },
  workflows: {
    step: "06",
    caption: "Workflows — visual agentic steps, triggers, and coding engines on your plan",
    mode: "coding",
  },
  collab: {
    step: "07",
    caption: "Collab — invite teammates to shared projects and org knowledge",
    mode: "chat",
  },
};
