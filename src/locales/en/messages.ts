import type { MarketingPricingPlanCopy } from "@/features/pricing/lib/plans";
import { blogPosts } from "./blog-posts";
import { featuresPage } from "./features-page";

const comparison = {
  title: "Stop Paying for Multiple AI Subscriptions.",
  titleAccent: "",
  titleAccentLine2: "",
  subtitle:
    "Why pay for multiple AI tools when you can access 50+ AI models in one place? Eury brings your favorite AI models together in one affordable workspace, helping you save money, work smarter, and do more.",
  columns: {
    feature: "Feature",
    them: "Separate AI Tools",
    themShort: "Them",
  },
  rows: [
    { label: "Monthly Cost", them: "$60–$80+", us: "Starting at $4" },
    { label: "AI Providers", them: "Separate subscriptions for each provider", us: "50+ AI models in one place" },
    { label: "Payment Options", them: "International payment methods", us: "Convenient local payment options" },
    { label: "Chat History", them: "Scattered across different apps", us: "Unified chat history" },
    { label: "Switching Models", them: "Switch between different platforms", us: "Switch models with one click" },
    { label: "Pricing Approach", them: "Standard global pricing", us: "Affordable, locally focused pricing" },
    { label: "User Experience", them: "Multiple apps and accounts", us: "One unified workspace" },
  ],
};

const en = {
  site: {
    name: "Eury AI",
    tagline: "The AI Workspace for Modern Teams",
    description:
      "One affordable subscription for GPT, Claude, Gemini, DeepSeek, Grok, and more — with secure checkout via Stripe, PayPal, and Helcim.",
    email: "info@hub.eury.ai",
    location: "",
    seoKeywords: [
      "AI workspace",
      "multi-model AI",
      "ChatGPT alternative",
      "Claude Gemini GPT",
      "AI subscription",
      "Eury AI",
    ],
  },
  navLinks: [
    { label: "Features", href: "#features" },
    { label: "Providers", href: "#models" },
    { label: "Pricing", href: "#pricing" },
    { label: "Compare", href: "/compare" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    badge: "All leading models · One subscription",
    headline: "One Subscription.",
    headlineLine2: "Every Leading",
    headlineAccent: "AI Model.",
    subtext:
      "Leading AI models in one workspace — chat, code, and documents with GPT, Claude, Gemini, DeepSeek, and more.\n\nOne Workspace. Multiple AI Models. Unlimited Possibilities.",
    primaryCta: "Let's start",
    desktopDownloadCta: "Desktop Download",
    extensionDownloadCta: "Extension",
    secondaryCta: "View Pricing",
  },
  aiModels: ["GPT", "Claude", "Gemini", "DeepSeek", "Grok"],
  stats: [
    { value: "50+", label: "AI models in one workspace" },
    { value: "99.9%", label: "platform uptime" },
    { value: "<2s", label: "average response time" },
  ],
  problems: [
    {
      step: "01",
      title: "Too many subscriptions",
      panelLabel: "Too many subscriptions",
      description: "ChatGPT Plus, Claude Pro, and Gemini Advanced each cost $20+/month — adding up fast.",
    },
    {
      step: "02",
      title: "Chat and code live apart",
      panelLabel: "Chat vs IDE",
      description:
        "Browser chat and a separate coding IDE mean re-uploading files, re-explaining context, and paying twice.",
    },
    {
      step: "03",
      title: "Guesswork between models",
      panelLabel: "Model compare",
      description:
        "You pick one model and hope it's right — no side-by-side compare, and projects live in another tool.",
    },
    {
      step: "04",
      title: "One Eury workspace",
      panelLabel: "Eury AI workspace",
      description:
        "Multi-model chat, Model Compare, Projects & Memory, and Eury Desktop — one account and one credit balance.",
    },
  ],
  whyChooseUs: [
    {
      title: "One subscription",
      description: "Access multiple AI providers instead of paying for each separately",
    },
    {
      title: "Affordable pricing",
      description: "Plans designed for students, freelancers, and teams worldwide",
    },
    {
      title: "Flexible billing",
      description: "Pay with Stripe, PayPal, or Helcim — checkout in minutes",
    },
    {
      title: "Premium interface",
      description: "A modern workspace that feels as polished as world-class AI products",
    },
    {
      title: "Fast performance",
      description: "Low-latency responses optimized for everyday productivity",
    },
    {
      title: "Unified history",
      description: "One chat history across models — pick up where you left off",
    },
    {
      title: "Future-ready",
      description: "New models added over time, included in your plan",
    },
    {
      title: "Built for you",
      description: "Designed for developers, students, creators, and businesses everywhere",
    },
  ],
  features: [
    {
      title: "AI Chat",
      description: "Converse with any leading model from a single, beautiful interface",
    },
    {
      title: "AI Coding Assistant",
      description: "Generate, explain, and refactor code across languages and frameworks",
    },
    {
      title: "Document Chat",
      description: "Upload PDFs and ask questions — get answers grounded in your files",
    },
    {
      title: "Excel Analysis",
      description: "Analyze spreadsheets, extract insights, and automate data tasks",
    },
    {
      title: "Image Understanding",
      description: "Upload images and get descriptions, analysis, and creative ideas",
    },
    {
      title: "Web Search",
      description: "Research topics with AI-powered search and cited, up-to-date answers",
    },
    {
      title: "Prompt Library",
      description: "Save and reuse your best prompts across projects and models",
    },
    {
      title: "File Upload",
      description: "Bring documents, code, and data into your workspace instantly",
    },
    {
      title: "Export Conversations",
      description: "Download and share your chats whenever you need them",
    },
  ],
  models: [
    {
      name: "GPT",
      provider: "OpenAI",
      modelNames: [
        "GPT-5",
        "GPT-5 mini",
        "GPT-5 nano",
        "GPT-4.1",
        "GPT-4o",
        "o4-mini",
        "o3",
        "GPT Image",
      ],
      description: "Versatile reasoning, writing, and coding — ideal for everyday tasks and creative work.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    },
    {
      name: "Claude",
      provider: "Anthropic",
      modelNames: [
        "Claude Opus 4.6",
        "Claude Sonnet 4.6",
        "Claude Opus 4.5",
        "Claude Sonnet 4.5",
        "Claude Haiku 4.5",
      ],
      description: "Long-context analysis, thoughtful writing, and careful reasoning for complex work.",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80",
    },
    {
      name: "Gemini",
      provider: "Google",
      modelNames: [
        "Gemini 3 Pro",
        "Gemini 3 Flash",
        "Gemini 2.5 Pro",
        "Gemini 2.5 Flash",
        "Gemini 2.5 Flash-Lite",
        "Nano Banana",
      ],
      description: "Multimodal intelligence for research, documents, and fast general-purpose tasks.",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    },
    {
      name: "DeepSeek",
      provider: "DeepSeek",
      modelNames: [
        "DeepSeek V3.2",
        "DeepSeek V3.2-Speciale",
        "DeepSeek R1-0528",
        "DeepSeek R1",
        "DeepSeek Coder V3",
      ],
      description: "Strong coding and technical problem-solving at a fraction of the usual cost.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    },
    {
      name: "Grok",
      provider: "xAI",
      modelNames: ["Grok 4.7", "Grok 4.6", "Grok 4.5", "Grok 4.20", "Grok 4.1", "Grok 4"],
      description: "Real-time aware assistant for fast answers, brainstorming, and exploration.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    },
    {
      name: "50+ models",
      provider: "Future models",
      modelNames: ["GPT", "Claude", "Gemini", "DeepSeek", "Grok", "Llama", "Mistral", "Qwen"],
      description:
        "50+ models across OpenAI, Anthropic, Google, DeepSeek, xAI, and more — with new models added regularly under one subscription.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    },
  ],
  pricingPlans: [
    {
      id: "free",
      name: "Free",
      description: "Try Eury and explore core AI capabilities",
      features: ["Access to base models", "Basic chat history"],
      cta: "Start free",
      highlighted: false,
    },
    {
      id: "student",
      name: "Student",
      description: "For school, college, university students and beginners",
      features: [
        "GPT, Claude, Gemini, DeepSeek & Grok",
        "Document & Excel analysis",
        "Image understanding",
        "Web search",
      ],
      cta: "Go Student",
      highlighted: false,
    },
    {
      id: "standard",
      name: "Standard",
      description: "Everyday AI for freelancers and solo professionals",
      features: [
        "Everything in Student",
        "Higher monthly AI credit",
        "All premium models included",
        "Web search & file uploads",
      ],
      cta: "Go Standard",
      highlighted: false,
    },
    {
      id: "pro",
      name: "Pro",
      description: "More usage and faster limits for heavy solo work",
      features: ["Everything in Standard", "Higher monthly AI credit", "Priority model routing", "Advanced exports"],
      cta: "Go Pro",
      highlighted: true,
    },
    {
      id: "ultra",
      name: "Ultra",
      description: "Maximum personal limits before team billing",
      features: ["Everything in Pro", "Highest personal AI credit", "Fastest priority queue"],
      cta: "Go Ultra",
      highlighted: false,
    },
    {
      id: "teams",
      name: "Business",
      description: "For agencies, startups, and organizations",
      features: [
        "Everything in Ultra",
        "Team collaboration",
        "Organization knowledge files",
        "Per-seat billing",
        "Priority support",
      ],
      cta: "Get Business",
      highlighted: true,
    },
  ] satisfies readonly MarketingPricingPlanCopy[],
  comparison,
  howItWorks: {
    label: "How it works",
    title: "Up and running in",
    titleAccent: "under a minute",
    description:
      "No credit card. No complicated setup. Just sign up and start working with the world's best AI models.",
    steps: [
      {
        step: "01",
        title: "Create your free account",
        description: "Sign up in seconds with your email. Upgrade anytime when you need more models and limits.",
      },
      {
        step: "02",
        title: "Pick any AI model",
        description:
          "Choose GPT, Claude, Gemini, DeepSeek, or Grok — and switch between them anytime, even mid-conversation.",
      },
      {
        step: "03",
        title: "Create without limits",
        description: "Chat, code, analyze files, research, and write — all from one beautiful, unified workspace.",
      },
    ],
  },
  demoChats: [
    {
      model: "GPT",
      color: "#a34054",
      prompt: "Write a punchy launch tweet for our new AI app.",
      response:
        "🚀 Meet Eury — every leading AI model, one subscription. Chat, code & create with GPT, Claude & Gemini. Your AI workspace just got an upgrade. ✨",
    },
    {
      model: "Claude",
      color: "#ff7247",
      prompt: "Summarize this 18-page contract into 3 key points.",
      response:
        "Here are the essentials: 1) The term runs 24 months with auto-renewal. 2) Either party may exit with 30 days' notice. 3) Liability is capped at 12 months of fees. Want me to flag any risky clauses?",
    },
    {
      model: "Gemini",
      color: "#38bdf8",
      prompt: "Plan a 3-day Lisbon trip on a student budget.",
      response:
        "Day 1: Alfama walk + sunset at Miradouro da Senhora do Monte. Day 2: Belém landmarks and time by the river. Day 3: Sintra day trip by train. Stay in hostels (~$35/night) to keep it affordable!",
    },
    {
      model: "DeepSeek",
      color: "#a78bfa",
      prompt: "Refactor this loop to be faster and cleaner.",
      response:
        "Swap the nested loop for a hash map — that drops it from O(n²) to O(n). I've also used a list comprehension for readability. Here's the optimized version with comments explaining each change.",
    },
    {
      model: "Grok",
      color: "#f472b6",
      prompt: "What's trending in AI this week?",
      response:
        "Big week: new open-weight models are closing the gap with frontier labs, on-device AI is getting real, and agentic tools are everywhere. Want a deeper dive on any of these?",
    },
  ],
  useCases: {
    label: "Who it's for",
    title: "Built for how",
    titleAccent: "you work",
    description: "Whether you're studying, shipping code, creating content, or running a team — Eury adapts to you.",
    items: [
      {
        title: "Students",
        description:
          "Research faster, understand hard topics, and ace assignments — on a budget that fits student life.",
        perk: "From $4/mo",
      },
      {
        title: "Developers",
        description: "Generate, debug, and refactor code across the best models without ever switching tools.",
        perk: "50+ models",
      },
      {
        title: "Creators & Freelancers",
        description: "Write, brainstorm, and produce client-winning content — all from one fast workspace.",
        perk: "Unlimited ideas",
      },
      {
        title: "Businesses & Teams",
        description: "Give your whole team affordable, unified AI access and watch productivity climb.",
        perk: "Scales with you",
      },
    ],
  },
  savings: {
    label: "Value for money",
    title: "Four subscriptions worth of AI.",
    titleAccent: "One small price.",
    description:
      "Paying for ChatGPT Plus, Claude Pro, and Gemini Advanced separately drains your wallet fast. Eury bundles every leading model into one affordable plan — so you get more and pay far less.",
    oldWay: {
      heading: "Paying for each tool",
      items: [
        { name: "ChatGPT Plus", price: "$20/mo" },
        { name: "Claude Pro", price: "$20/mo" },
        { name: "Gemini Advanced", price: "$20/mo" },
        { name: "Grok / Perplexity", price: "$20/mo" },
      ],
      total: "$78+ / month",
    },
    euryWay: {
      heading: "The Eury way",
      price: "$4",
      period: "/ month",
      note: "Every leading model included",
      perks: [
        "GPT, Claude, Gemini, DeepSeek & Grok",
        "Stripe, PayPal, or Helcim checkout",
        "One workspace, one shared history",
        "New models added — free, forever",
      ],
    },
    highlight: {
      percent: "94%",
      percentCaption: "cheaper than buying each tool on its own",
      yearly: "$1,000+",
      yearlyCaption: "saved every single year",
    },
  },
  whyWin: {
    label: "Why Eury wins",
    title: "Choose Eury, and you're",
    titleAccent: "already ahead.",
    description:
      "This isn't another thin AI wrapper. It's the smartest, most affordable way to put every leading model to work — designed for how you actually create, code, and build.",
    cta: {
      title: "Ready to win with AI?",
      subtitle: "Start free today. Upgrade anytime. Cancel whenever you like.",
      primary: "Start Free",
      secondary: "View Pricing",
    },
  },
  trustItems: [
    { label: "Privacy-first", description: "Your data stays secure and is never sold" },
    { label: "Encrypted", description: "Industry-standard encryption in transit and at rest" },
    { label: "Cancel anytime", description: "No lock-in — upgrade, downgrade, or cancel freely" },
    { label: "Secure payments", description: "Stripe · PayPal · Helcim" },
  ],
  testimonials: [
    {
      quote: "I cancelled two international subscriptions. Eury gives me Claude and GPT for less than one of them.",
      name: "Rahim Khan",
      role: "Freelance Developer",
    },
    {
      quote: "Finally one bill for every model I use. The interface feels as polished as anything global.",
      name: "Sadia Ahmed",
      role: "Content Writer",
    },
    {
      quote: "Switching models mid-conversation saved me hours on a client project. One workspace, no tab chaos.",
      name: "Tanvir Hassan",
      role: "Startup Founder",
    },
    {
      quote: "As a student, the Starter plan is affordable and covers everything I need for assignments.",
      name: "Nusrat Jahan",
      role: "CS Student",
    },
  ],
  faqs: [
    {
      question: "Which AI models are included?",
      answer:
        "Depending on your plan, you get access to GPT, Claude, Gemini, DeepSeek, Grok, and new models as we add them. Switch between them instantly from one interface.",
    },
    {
      question: "How do payments work?",
      answer:
        "We offer a simple and secure payment process. Just choose your preferred payment method and complete your purchase in a few easy steps.",
    },
    {
      question: "Can I cancel anytime?",
      answer: "Yes. You can cancel, upgrade, or downgrade your plan at any time with no long-term commitment.",
    },
    {
      question: "Do you store my chats?",
      answer:
        "Your conversations are stored securely so you can access history across sessions. We do not sell your data to third parties.",
    },
    {
      question: "Is my data private?",
      answer:
        "We use encryption and follow privacy best practices. Your files and messages are treated with care and never used to train models without consent.",
    },
    {
      question: "Can I upload documents?",
      answer:
        "Yes. Pro plans support PDF analysis, Excel uploads, image understanding, and more — all within your workspace.",
    },
    {
      question: "Will more AI models be added?",
      answer: "Absolutely. We continuously add new providers so your subscription becomes more valuable over time.",
    },
    {
      question: "Is there a free plan?",
      answer: "Yes. Start free to explore Eury, then upgrade when you need more messages, models, and features.",
    },
  ],
  product: {
    seo: {
      title: "Eury AI — The AI Workspace for Modern Teams",
      description:
        "Explore Eury AI: one subscription for GPT, Claude, Gemini, DeepSeek, and Grok — chat, code, compare models, and manage projects in a single workspace.",
      keywords: ["Eury AI platform", "AI workspace demo", "multi-model chat", "Eury Desktop IDE", "AI pricing"],
    },
    serviceCapabilities: ["One workspace", "Switch models anytime", "Built for daily work"],
    flowCaption: "Flow",
    services: [
      {
        title: "Eury AI",
        description:
          "The core web workspace: chat with GPT, Claude, Gemini, DeepSeek, and Grok in one thread — switch models without losing context.",
        capabilities: ["Multi-model chat", "Shared history", "Files in-thread"],
        flowNodes: ["Chat", "Models", "Thread", "Reply"],
      },
      {
        title: "One Account",
        description:
          "One subscription and one credit balance across Eury AI, Desktop, the VS Code extension, and apps — upgrade once, spend everywhere, one invoice.",
        capabilities: ["One subscription", "Shared credits", "All products"],
        flowNodes: ["Account", "Plan", "Credits", "All products"],
      },
      {
        title: "Coding Engines",
        description:
          "Specialized coding engines for agentic edits, completions, and reviews — Jeus, Claude Code and Codex in one workspace.",
        capabilities: ["Jeus", "Claude Code", "Codex"],
        flowNodes: ["Prompt", "Jeus", "Review & Edit", "Execution"],
      },
      {
        title: "Inference Backends",
        description:
          "Type a direct prompt in the same chat — send it through Eury cloud (50+ models) or to Ollama on your machine. Switch paths without a new app or UI.",
        capabilities: ["Direct prompt", "Eury cloud", "Ollama local"],
        flowNodes: ["Direct prompt", "Eury", "Token Optimization", "Reply"],
      },
      {
        title: "Model Compare",
        description:
          "Send one prompt and read answers side by side — pick the best response, then continue in your main chat.",
        capabilities: ["One prompt", "Side-by-side", "Keep the winner"],
        flowNodes: ["Model", "Compare", "Review"],
      },
      {
        title: "Projects & Memory",
        description:
          "Project work per client or team initiative. Pin chats, write standing instructions (tone, format, rules), and save memories so the next session — solo or shared on Teams — starts with your text and context, not a blank slate.",
        capabilities: ["Solo & team projects", "Standing instructions", "Saved memories"],
        flowNodes: ["Folder", "Instructions", "Memory", "Find"],
      },
      {
        title: "Files & Documents",
        description:
          "Upload PDFs, spreadsheets, images, and code for models to read in the same thread — and generate new images, slide decks, and file exports from chat when your plan supports it.",
        capabilities: ["Upload & read", "Generate images", "Presentations"],
        flowNodes: ["Upload", "Parse", "Generate", "Export"],
      },
      {
        title: "Eury Desktop",
        description:
          "AI powered Desktop App on your machine — Agent, Plan, and Ask, edits, tab completion, built-in terminal and git, and full access to your project files on macOS, Windows, and Linux.",
        capabilities: ["Integrated terminal", "Agent mode", "Local files"],
        flowNodes: ["Open repo", "Terminal", "Agent edit", "Ship"],
      },
    ],
    headlines: {
      problem: { primary: "AI shouldn't be", accent: "this hard to access" },
      features: { primary: "From chat", accent: "to ship" },
      models: {
        primary: "Every ecosystem",
        accent: "Every model",
        accentLine2: "Every layer",
      },
      work: { primary: "The Eury", accent: "platform" },
      why: { primary: "Your Smarter Way to", accent: "Work with AI" },
      modelsGallery: { primary: "Switch provider &", accent: "model instantly" },
      contact: { primary: "Start your AI", accent: "workspace today" },
      about: { primary: "One workspace", accent: "for every model" },
    },
    systemLayers: [
      {
        label: "USER",
        desc: "You and your team — developers, students, freelancers, and organisations working in one Eury workspace.",
      },
      {
        label: "WORKSPACE",
        desc: "The screen you work in — chat, coding, model compare, avatars, and projects without switching apps.",
      },
      {
        label: "APPLICATION",
        desc: "How you open Eury — web, Eury Desktop, or the editor extension — one account everywhere.",
      },
      {
        label: "PLAN & CREDITS",
        desc: "What you're allowed to use — your plan unlocks models and monthly AI allowance; credits show what's left. Eury only runs a model when you're covered, so usage stays predictable.",
      },
      {
        label: "DATA",
        desc: "What Eury stores for you — conversations, uploads, project instructions, and memories in one secure place.",
      },
      {
        label: "MODEL PICKER",
        desc: "Which AI answers next — GPT, Claude, Gemini, DeepSeek, Grok, and 50+ more, per message in the same thread.",
      },
      {
        label: "SYNC & HISTORY",
        desc: "Your work stays connected — same threads, credits, uploads, and projects on web, desktop, and the editor extension without starting over.",
      },
    ],
    systems: {
      layerLabel: "Layer {current} / {total}",
      modelsAria: "AI models included in Eury",
      stackIntro:
        "Scroll to walk the stack — from the people using Eury down through the workspace, apps, plan, data, models, and synced history.",
      readDown: "Start at the top (who uses Eury); each step down is what powers the layer above.",
    },
    work: {
      label: "Product surfaces",
      description:
        "Chat, code, compare, and projects — one subscription and one workspace, built for how you actually use AI.",
      moreWork: "Explore more",
      visitLive: "Download",
      openInEury: "Open in Eury",
      scrollHint: "Scroll · Drag · ← →",
      live: "Live",
      showLess: "Show less",
      showMore: "Show {count} more",
      featuredCarouselLabel: "Featured products",
      prevProduct: "Previous product",
      nextProduct: "Next product",
      viewCaseStudy: "Learn more",
      backToWork: "All products",
      statusProprietary: "Proprietary",
      statusInternal: "Internal",
      products: [
        {
          slug: "eury-ai",
          category: "Workspace",
          title: "Eury AI",
          tagline: "Every leading model in one chat — shared history, one subscription.",
          description:
            "The core Eury web workspace: switch between GPT, Claude, Gemini, DeepSeek, and Grok without losing context. Chat, upload files, run projects, and keep everything in one thread-aware UI.",
          stack: ["Multi-model routing", "GPT", "Claude", "Gemini"],
          results: ["50+ models in one workspace", "One subscription instead of many"],
        },
        {
          slug: "eury-code",
          category: "Tools",
          title: "Eury Desktop",
          tagline:
            "Cursor-class code editing on your machine — powered by the same advanced AI models available in Eury AI.",
          description:
            "A VS Code–based desktop IDE with agent mode, inline edits, plan mode, tab completion, and full filesystem access — powered by the same Eury account and model lineup.",
          stack: ["Desktop IDE", "Agent tools", "Multi-model", "Local FS"],
          results: ["One plan for web + desktop"],
        },
        {
          slug: "eury-vscode-extension",
          category: "Tools",
          title: "Eury Extension for VS Code",
          tagline: "VS Code & Cursor sidebar — same login, credits, and 50+ models as the web workspace.",
          description:
            "Install from your editor marketplace: chat about the file you have open, switch models in the sidebar, and use the same Eury account and credit balance as hub.eury.ai — no second subscription.",
          stack: ["VS Code · Cursor", "50+ models", "Shared credits"],
          results: ["One login for web & editor", "Upgrade path to Eury Desktop"],
        },
        {
          slug: "model-compare",
          category: "Workspace",
          title: "Model Compare",
          tagline: "One prompt, multiple models — pick the best answer fast.",
          description:
            "Send a single message and see how different models respond in parallel columns. Ideal for benchmarking tone, speed, and quality before you commit in a long thread.",
          stack: ["Parallel inference", "Workspace sync"],
          results: [],
        },
        {
          slug: "projects-memory",
          category: "Workspace",
          title: "Projects & Memory",
          tagline: "Folders, context, and memories that follow you across chats.",
          description:
            "Group conversations by users, attach standing instructions, and let Eury remember preferences so every new chat starts informed.",
          stack: ["Projects", "Memory", "Search"],
          results: [],
        },
        {
          slug: "workflows",
          category: "Apps",
          title: "Agentic Systems",
          tagline: "Visual agentic workflows — triggers, steps, and tools on the same credits as chat.",
          description:
            "Compose multi-step automations inside Eury: run coding engines, route models per step, and scale active workflows with your plan from Student through Teams.",
          stack: ["Agentic workflows", "Coding engines", "Triggers"],
          results: ["Repeatable runs without leaving Eury"],
        },
        {
          slug: "collab",
          category: "Apps",
          title: "Collab",
          tagline: "Real-time shared projects — invite teammates, align context, ship from one workspace.",
          description:
            "The Collab app in your Eury account: join shared projects, sync org knowledge, and collaborate on chats and files — on Teams with per-seat billing.",
          stack: ["Teams plan", "Shared projects", "Org knowledge"],
          results: ["Build together without account sprawl"],
        },
      ],
    },
    faqContact: {
      prefix: "Can't find your answer?",
      link: "Contact us",
    },
    pricing: {
      payWith: "Pay with",
      cancelAnytime: "Cancel anytime.",
    },
  },
  sections: {
    problem: {
      label: "The problem",
      title: "AI shouldn't be this hard to access",
      description:
        "Today, getting the best AI means juggling multiple expensive subscriptions, international payments, and disconnected tools.",
    },
    whyChooseUs: {
      label: "Why Choose Eury AI?",
      title: "Your Smarter Way to",
      titleAccent: "Work with AI",
      description:
        "Access multiple leading AI models through one affordable subscription. Enjoy a powerful, all-in-one workspace designed to simplify your workflow, boost productivity, and help you get more done with AI.",
    },
    euryFlow: {
      label: "Eury Flow",
      title: "Built for how you actually work.",
      titleAccent: "",
      description:
        "Chat with leading models, compare replies, and edits with preferable coding engine and selected inference backend, in one thread.\n\nSame login, credits, and history on web and desktop app.",
    },
    features: {
      label: "Features",
      title: "What you have",
      titleAccent: "in Eury",
      subtitle:
        "The Eury AI workspace after sign-in — multi-model chat and Compare, plus Study, Creative Studio, and Social Media Manager.",
      seeAllCta: "See all features",
      routingMoreModels: "+45 more in picker",
      compareModelsNote: "3 of 50+ models",
      cards: [
        {
          id: "routing",
          title: "Multi-model chat",
          description:
            "The core Eury AI thread: pick Auto or any of 50+ models per message, with shared history and credits — the same picker as the signed-in workspace.",
          layout: "wide",
        },
        {
          id: "compare",
          title: "Model Compare",
          description:
            "Workspace Compare mode: one prompt, parallel columns, keep the winner in your main chat — same credits as everyday chat.",
          layout: "wide",
        },
        {
          id: "study",
          title: "Eury AI Study",
          description:
            "Learn, practice, and prepare in one place — a tutor that explains, generators for quizzes and exams, and a solver for math.",
          layout: "compact",
          items: [
            "AI Personal Tutor",
            "MCQ Generator",
            "Quiz & Exam Generator",
            "AI Math Solver",
            "School/College Presentation",
          ],
        },
        {
          id: "creative-studio",
          title: "Eury AI Creative Studio",
          description:
            "Generate images and video from a prompt, then refine them with an editor — your visuals in one studio, on the same credits.",
          layout: "compact",
          items: ["AI Image Generator", "AI Video Generator", "AI Image Editor"],
        },
        {
          id: "social-media",
          title: "Eury AI Social Media Manager",
          description:
            "Plan your content end to end: write posts, organize a calendar, schedule publishing, and see how each post performs.",
          layout: "compact",
          items: ["Post Generator", "Content Calendar", "Post Scheduler", "Social Media Analytics"],
        },
      ],
    },
    platformProducts: {
      label: "Platform",
      title: "Open any",
      titleAccent: "Eury product",
      description:
        "Hover a row to preview the live UI — workspace, desktop, extension, and apps on one account. Same credits everywhere.",
      viewAll: "Explore full platform",
    },
    systems: {
      label: "Platform stack",
      description:
        "Each layer builds on the one below — your workspace runs on apps, your plan and data, then model choice and history that follows you everywhere.",
    },
    models: {
      label: "Providers",
      title: "Switch providers instantly",
      modelsMoreLabel: "+ more",
      description:
        "Use the right AI for each task without leaving your workspace or paying for separate subscriptions.",
    },
    pricing: {
      label: "Pricing",
      title: "Powerful AI.",
      titleAccent: "Affordable Pricing",
      titleAccentLine2: "No Hidden Fees.",
      description: "No hidden fees. Pay online. Start free and upgrade when you're ready.",
      /** Optional bold line shown under the description (legacy — prefer taglineTags). */
      tagline: "",
      taglineTags: ["Start Free", "Upgrade Anytime", "Pay Online"],
      audienceIndividual: "Individual",
      audienceEnterprise: "Business",
      billingMonthly: "Monthly",
      billingYearly: "Yearly",
      billingYearlyBadge: "",
      enterpriseSeatBadge: "Pro for every seat",
      enterpriseSeatHeadline: "Everyone on Pro, one bill",
      enterpriseTotalForSeats: "Total for {count} seats: {amount}",
      enterprisePerSeatNote: "{amount} per seat",
      customPlanLabel: "Custom",
      customPlanTitle: "A plan made for your organisation",
      customPlanDescription:
        "Need something bigger or different? Email us what you need and we'll reply with a plan and price for you.",
      customPlanHero: "Let's talk",
      customPlanEmailCta: "Contact us by email",
      customPlanContactFormCta: "Contact form",
      customPlanEmailHint: "In your email, tell us",
      customPlanEmailTopics: [
        "How many people will use Eury",
        "How many credits and what daily limits you need",
        "Which models and tools your team uses most",
        "How you would like to be billed",
      ],
      customPlanReplyNote: "We usually reply within 3–7 business days.",
      agenticWorkflowCompareLabel: "Agentic workflows",
      paidCompareFeatures: [
        "Token Optimization Control",
        "Token Usage",
        "Inference Backend Customization",
        "Coding Engine Customization",
        "Ollama Access",
      ],
      payToday: {
        badge: "What you pay today",
        toolsCount: "{count} tools",
        prompt: "Which AI models do you use?",
        free: "Free",
        more: "{count} more",
        total: "Total",
        totalFootnote: "{logins} separate logins · {bills} bills to track",
        perMonth: "/month",
        euryHint: "Eury: one login, 50+ models, one bill — from your plan on the right.",
        close: "Close savings calculator",
      },
    },
    compare: {
      label: "Compare plans",
      title: comparison.title,
      titleAccent: comparison.titleAccent,
      titleAccentLine2: comparison.titleAccentLine2,
      description: comparison.subtitle,
      tagline: "",
      plansTitle: "Find the Right Plan for Your Needs.",
      plansTitleAccent: "",
      plansTitleAccentLine2: "",
      plansDescription:
        "Explore our subscription plans, compare features, and choose the best option for your workflow. Enjoy transparent pricing, convenient local payment methods, and the flexibility to upgrade anytime.",
      plansTagline: "Simple Pricing. Flexible Plans. No Hidden Fees.",
    },
    testimonials: {
      label: "Testimonials",
      title: "What early users say",
      description: "Feedback from early users worldwide — real stories about saving time and money.",
    },
    trust: {
      label: "Trust & security",
      title: "Built with your privacy in mind",
      description: "We take security seriously so you can focus on getting work done.",
    },
    faq: {
      label: "FAQ",
      title: "Common questions",
      description: "Quick answers about models, payments, privacy, and plans.",
    },
    contact: {
      label: "Get started",
      title: "Start your AI workspace today",
      description: "Join developers, students, and creators worldwide. Start free — upgrade anytime when you're ready.",
    },
    about: {
      label: "Company",
      description:
        "We built Eury AI so you can stop paying for separate subscriptions and switching between apps. One workspace, every leading model, checkout that works worldwide.",
      readMore: "About us",
    },
  },
  legalPages: {
    features: featuresPage,
    privacy: {
      meta: {
        title: "Privacy Policy — Eury AI",
        description:
          "How Eury AI collects, uses, stores, and protects your information when you visit our website or use our services.",
      },
      label: "Terms & Policies",
      title: "Privacy Policy",
      effectiveDate: "Effective Date: October 20, 2026",
      intro:
        'Eury AI ("we," "our," or "us") respects your privacy. This Privacy Policy explains how we collect, use, store, and protect your information when you visit our website or use our services.',
      backToHome: "Back to Eury",
      sections: [
        {
          id: "information-we-collect",
          title: "1. Information We Collect",
          paragraphs: [
            "We may collect information you provide directly, such as your name, email address, account details, messages, and other information you submit through our website.",
            "We may also collect technical information automatically, including your IP address, browser type, device information, pages visited, and website usage data.",
            "If you use AI-powered features, the information you submit, including prompts and uploaded content, may be processed to provide the requested service.",
          ],
        },
        {
          id: "how-we-use-information",
          title: "2. How We Use Your Information",
          paragraphs: ["We use information to:"],
          bullets: [
            "Provide and improve Eury AI services.",
            "Create and manage user accounts.",
            "Respond to inquiries and provide support.",
            "Maintain security and prevent misuse.",
            "Analyze website performance and troubleshoot issues.",
            "Send important service updates and, where permitted, marketing communications.",
            "Comply with applicable legal obligations.",
          ],
        },
        {
          id: "information-sharing",
          title: "3. Information Sharing",
          paragraphs: [
            "We may share information with trusted service providers that help us operate Eury AI, including hosting providers, AI model providers, analytics services, payment processors, and customer support tools.",
            "These providers may process information as necessary to deliver their services, subject to applicable agreements and legal requirements.",
            "We may also disclose information when required by law or necessary to protect our rights, users, or services.",
            "We do not sell personal information for monetary consideration. Where applicable law treats certain advertising or data-sharing activities as a sale or sharing of personal information, we will provide the required disclosures and choices.",
          ],
        },
        {
          id: "ai-services",
          title: "4. AI Services and Submitted Content",
          paragraphs: [
            "Information submitted to Eury AI may be processed by our systems and relevant third-party AI providers to generate responses and deliver requested features.",
            "Please avoid submitting passwords, payment card details, or other highly sensitive information unless a feature specifically requires it.",
            "The handling of submitted content by third-party AI providers depends on the providers we use and their applicable terms and data-processing practices.",
          ],
        },
        {
          id: "cookies-and-analytics",
          title: "5. Cookies and Analytics",
          paragraphs: [
            "We may use cookies and similar technologies to maintain website functionality, remember preferences, understand usage, and improve our services.",
            "Where required, we will obtain consent before using non-essential cookies or tracking technologies.",
            "Please see our Cookie Policy for further information.",
          ],
        },
        {
          id: "data-retention-and-security",
          title: "6. Data Retention and Security",
          paragraphs: [
            "We retain personal information only for as long as reasonably necessary to provide our services, meet legitimate business needs, resolve disputes, and comply with legal obligations.",
            "We use reasonable technical and organizational safeguards to protect information. However, no method of electronic storage or transmission is completely secure.",
          ],
        },
        {
          id: "your-privacy-rights",
          title: "7. Your Privacy Rights",
          paragraphs: [
            "Depending on your location and applicable law, you may have the right to access, correct, delete, or obtain a copy of your personal information, withdraw consent, or object to certain processing activities.",
            "To exercise your rights or ask a privacy-related question, contact us using the details below. We will respond in accordance with applicable law.",
          ],
        },
        {
          id: "childrens-privacy",
          title: "8. Children's Privacy",
          paragraphs: [
            "Eury AI is not intended for children under 13, and we do not knowingly collect their personal information in violation of applicable law.",
            "If you believe a child has provided personal information to us unlawfully, contact us so we can review and address the matter.",
          ],
        },
        {
          id: "third-party-services",
          title: "9. Third-Party Services",
          paragraphs: [
            "Our website may link to third-party websites or integrate external services. We are not responsible for the independent privacy practices of those services. Please review their privacy policies when using them.",
          ],
        },
        {
          id: "changes",
          title: "10. Changes to This Policy",
          paragraphs: [
            "We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date.",
          ],
        },
        {
          id: "contact",
          title: "11. Contact Us",
          paragraphs: ["For privacy questions or requests, contact:"],
          links: [
            { label: "Website", href: "https://hub.eury.ai", text: "https://hub.eury.ai" },
            { label: "Email", href: "mailto:info@hub.eury.ai", text: "info@hub.eury.ai" },
          ],
        },
      ],
    },
    terms: {
      meta: {
        title: "Terms of Service — Eury AI",
        description: "Terms governing your access to and use of Eury AI websites, tools, and related digital services.",
      },
      label: "Terms & Policies",
      title: "Terms of Service",
      effectiveDate: "Effective Date: October 20, 2026",
      intro:
        "Welcome to Eury AI. By accessing or using our website and services, you agree to these Terms of Service. If you do not agree, please discontinue use of our services.",
      backToHome: "Back to Eury",
      sections: [
        {
          id: "use-of-services",
          title: "1. Use of Our Services",
          paragraphs: [
            "Eury AI provides AI-powered tools and related digital services. You agree to use these services lawfully and responsibly.",
            "You must not use Eury AI to:",
          ],
          bullets: [
            "Violate applicable laws or the rights of others.",
            "Attempt unauthorized access to our systems or accounts.",
            "Distribute malware, spam, or harmful content.",
            "Interfere with the security or operation of our services.",
            "Misuse our services to generate or distribute unlawful content.",
            "Copy, scrape, or exploit our services in violation of applicable law or our restrictions.",
          ],
        },
        {
          id: "accounts",
          title: "2. Accounts",
          paragraphs: [
            "If an account is required, you are responsible for providing accurate information and maintaining the confidentiality of your login credentials.",
            "You are responsible for activities conducted through your account, except where applicable law provides otherwise. Please notify us if you suspect unauthorized access.",
            "We may suspend or restrict accounts involved in serious misuse or violations of these Terms, subject to applicable law.",
          ],
        },
        {
          id: "account-location-policy",
          title: "3. Eury Geo-Location & Account Usage Policy",
          paragraphs: [
            "Eury accounts must only be accessed and used within their designated or authorized country. Sharing account credentials with individuals residing in other countries or allowing account access from outside the authorized region is strictly prohibited.",
            "Any violation of this policy will be considered a breach of Eury’s Terms of Service and may result in immediate account suspension or permanent termination without prior notice.",
            "By creating or using an Eury account, users agree to comply with this policy.",
          ],
        },
        {
          id: "ai-generated-content",
          title: "4. AI-Generated Content",
          paragraphs: [
            "Eury AI may generate text, suggestions, summaries, images, or other outputs depending on the features offered.",
            "AI-generated content may be inaccurate, incomplete, outdated, or misleading. You are responsible for reviewing outputs before relying on or using them.",
            "Do not treat AI-generated content as professional medical, legal, financial, or other expert advice without appropriate independent verification.",
            "You must ensure that your use of generated content complies with applicable laws and third-party rights.",
          ],
        },
        {
          id: "your-content",
          title: "5. Your Content",
          paragraphs: [
            "You retain the rights you hold in content you submit to Eury AI.",
            "You grant us permission to process that content as reasonably necessary to operate the services, respond to your requests, maintain security, and provide the features you use, subject to our Privacy Policy and applicable law.",
            "You represent that you have the necessary rights to submit your content.",
          ],
        },
        {
          id: "intellectual-property",
          title: "6. Intellectual Property",
          paragraphs: [
            "Eury AI's website, branding, logos, software, designs, and original materials are owned by or licensed to Eury AI and are protected by applicable intellectual property laws.",
            "You may not copy, distribute, modify, or commercially exploit our intellectual property without authorization, except where permitted by law.",
            "Rights in AI-generated outputs may depend on applicable law, the tools used, and any additional terms that apply to those tools.",
          ],
        },
        {
          id: "payments-and-subscriptions",
          title: "7. Payments and Subscriptions",
          paragraphs: [
            "If we offer paid services, the applicable prices, billing terms, subscription renewals, cancellation procedures, and refund conditions will be presented at the time of purchase or in a separate policy.",
            "You agree to provide accurate payment information and authorize applicable charges.",
            "Any cancellation or refund rights required by law remain unaffected by these Terms.",
          ],
        },
        {
          id: "third-party-services",
          title: "8. Third-Party Services",
          paragraphs: [
            "Our services may rely on or link to third-party platforms, AI model providers, payment processors, or other external services.",
            "Those services may have separate terms and privacy policies. We are not responsible for independent third-party services except as required by applicable law.",
          ],
        },
        {
          id: "service-availability",
          title: "9. Service Availability",
          paragraphs: [
            "We may update, modify, suspend, or discontinue features from time to time.",
            "To the extent permitted by law, we do not guarantee that our services will always be uninterrupted, error-free, or available at all times.",
          ],
        },
        {
          id: "disclaimer-of-warranties",
          title: "10. Disclaimer of Warranties",
          paragraphs: [
            'To the maximum extent permitted by applicable law, Eury AI services are provided on an "AS IS" and "AS AVAILABLE" basis.',
            "We disclaim warranties to the extent legally permitted, including implied warranties of accuracy, availability, and fitness for a particular purpose.",
            "Nothing in these Terms excludes a warranty or consumer right that cannot legally be excluded.",
          ],
        },
        {
          id: "limitation-of-liability",
          title: "11. Limitation of Liability",
          paragraphs: [
            "To the maximum extent permitted by applicable law, Eury AI will not be liable for indirect, incidental, special, or consequential losses arising from the use of our services.",
            "Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by law.",
          ],
        },
        {
          id: "changes",
          title: "12. Changes to These Terms",
          paragraphs: [
            "We may update these Terms periodically. Updated versions will be published on this page with a revised effective date.",
            "Where required by law, we will provide notice of material changes or obtain your agreement.",
          ],
        },
        {
          id: "governing-law",
          title: "13. Governing Law",
          paragraphs: [
            "These Terms are subject to applicable laws and regulations. Any governing law or dispute-resolution provisions applicable to your use of Eury AI will be applied subject to mandatory legal protections and consumer rights.",
          ],
        },
        {
          id: "contact",
          title: "14. Contact Us",
          paragraphs: ["For questions about these Terms, contact:"],
          links: [
            { label: "Website", href: "https://hub.eury.ai", text: "https://hub.eury.ai" },
            { label: "Email", href: "mailto:info@hub.eury.ai", text: "info@hub.eury.ai" },
          ],
        },
      ],
    },
    cookies: {
      meta: {
        title: "Cookie Policy — Eury AI",
        description:
          "How Eury AI uses cookies and similar technologies on our website, and how you can manage your preferences.",
      },
      label: "Terms & Policies",
      title: "Cookie Policy",
      effectiveDate: "Effective Date: October 20, 2026",
      intro:
        "This Cookie Policy explains how Eury AI uses cookies and similar technologies when you visit our website.",
      backToHome: "Back to Eury",
      sections: [
        {
          id: "what-are-cookies",
          title: "1. What Are Cookies?",
          paragraphs: [
            "Cookies are small text files stored on your device when you visit a website. They help websites operate, remember preferences, and understand how visitors interact with their pages.",
          ],
        },
        {
          id: "how-we-use-cookies",
          title: "2. How We Use Cookies",
          paragraphs: ["Depending on the features enabled on our website, we may use the following types of cookies:"],
          bullets: [
            "Essential Cookies: Required for core functionality, security, account access, and essential website operations.",
            "Functional Cookies: Help remember your preferences and improve your browsing experience.",
            "Analytics Cookies: Help us understand website traffic, usage patterns, and performance.",
            "Marketing Cookies: May be used to measure advertising effectiveness or support personalized advertising where applicable.",
          ],
          trailingParagraphs: [
            "We only use the categories and technologies that are actually implemented on our website.",
          ],
        },
        {
          id: "third-party-cookies",
          title: "3. Third-Party Cookies",
          paragraphs: [
            "Some third-party services, such as analytics tools, AI integrations, embedded content providers, or advertising platforms, may use cookies or similar technologies when integrated into our website.",
            "Their use of information is governed by their own policies and applicable requirements.",
          ],
        },
        {
          id: "managing-preferences",
          title: "4. Managing Your Preferences",
          paragraphs: [
            "You can manage available cookie preferences through our website's cookie settings, where provided.",
            "Where required by applicable law, we will obtain consent before using non-essential cookies or similar technologies.",
            "You may also manage or delete cookies through your browser settings. Disabling certain cookies may affect website functionality.",
            "Where applicable law provides additional privacy rights, you may exercise them through our privacy controls or by contacting us.",
          ],
        },
        {
          id: "data-and-privacy",
          title: "5. Data and Privacy",
          paragraphs: [
            "Information collected through cookies may include device details, IP addresses, browsing activity, and interaction data.",
            "We use this information for the purposes described in our Privacy Policy and retain it only as reasonably necessary for those purposes, subject to applicable legal requirements.",
          ],
        },
        {
          id: "changes",
          title: "6. Changes to This Policy",
          paragraphs: [
            "We may update this Cookie Policy to reflect changes in our technologies, services, or legal obligations. Updates will be published on this page with a revised effective date.",
          ],
        },
        {
          id: "contact",
          title: "7. Contact Us",
          paragraphs: ["For questions about cookies or privacy, contact:"],
          links: [
            { label: "Website", href: "https://hub.eury.ai", text: "https://hub.eury.ai" },
            { label: "Email", href: "mailto:info@hub.eury.ai", text: "info@hub.eury.ai" },
          ],
        },
      ],
    },
    refund: {
      meta: {
        title: "Refund Policy — Eury AI",
        description: "How cancellation and refunds work for Eury AI subscriptions and credit packs.",
      },
      label: "Terms & Policies",
      title: "Refund Policy",
      effectiveDate: "Effective Date: October 20, 2026",
      intro: "How cancellation and refunds work for Eury AI subscriptions and credit packs.",
      backToHome: "Back to Eury",
      sections: [
        {
          id: "subscriptions",
          title: "1. Subscriptions",
          paragraphs: [
            "Paid plans renew until you cancel. Cancel from billing settings and you keep access until the end of the period you already paid for.",
            "We do not refund the unused part of a period that has already started, except where the law requires it.",
          ],
        },
        {
          id: "credit-packs",
          title: "2. Credit packs",
          paragraphs: [
            "Credit top-ups are spent as you use the product.",
            "Unused credit can be refunded within 14 days of purchase if none of that pack has been used. A pack that has been partly used is not refunded.",
          ],
        },
        {
          id: "how-to-ask",
          title: "3. How to ask",
          paragraphs: [
            "Write to us from the email on your account and include the payment date.",
            "We reply within 5 business days. Approved refunds go back to the original payment method.",
          ],
        },
        {
          id: "contact",
          title: "4. Contact Us",
          paragraphs: ["For refund requests and billing questions, contact:"],
          links: [
            { label: "Website", href: "https://hub.eury.ai", text: "https://hub.eury.ai" },
            { label: "Email", href: "mailto:info@hub.eury.ai", text: "info@hub.eury.ai" },
          ],
        },
      ],
    },
    acceptableUse: {
      meta: {
        title: "Acceptable Use Policy — Eury AI",
        description: "Rules for responsible use of Eury AI websites, workspaces, and AI-powered features.",
      },
      label: "Terms & Policies",
      title: "Acceptable Use Policy",
      effectiveDate: "Effective Date: October 20, 2026",
      intro:
        "This Acceptable Use Policy describes how you may use Eury AI and what conduct is prohibited. It supplements our Terms of Service and applies to all visitors, account holders, and collaborators.",
      backToHome: "Back to Eury",
      sections: [
        {
          id: "scope",
          title: "1. Scope",
          paragraphs: [
            "This policy applies to the Eury AI website, applications, APIs, and any related services we provide (collectively, the “Services”).",
            "If you use Eury AI on behalf of an organization, you are responsible for ensuring that your organization’s use complies with this policy.",
          ],
        },
        {
          id: "permitted-use",
          title: "2. Permitted Use",
          paragraphs: [
            "You may use the Services for lawful business, educational, creative, and personal purposes consistent with our Terms of Service and applicable law.",
            "You are responsible for reviewing AI-generated outputs before relying on them and for ensuring your use respects third-party rights.",
          ],
        },
        {
          id: "prohibited-conduct",
          title: "3. Prohibited Conduct",
          paragraphs: ["You must not use the Services to:"],
          bullets: [
            "Violate applicable laws, regulations, or export controls.",
            "Infringe intellectual property, privacy, or other rights of others.",
            "Harass, threaten, defame, or discriminate against individuals or groups.",
            "Generate, distribute, or facilitate malware, spam, phishing, or fraudulent schemes.",
            "Attempt unauthorized access, probe, or disrupt our systems or other users’ accounts.",
            "Circumvent usage limits, rate limits, billing controls, or security measures.",
            "Scrape, crawl, or bulk-extract data from the Services except as expressly permitted.",
          ],
        },
        {
          id: "prohibited-content",
          title: "4. Prohibited Content and AI Uses",
          paragraphs: ["You must not submit prompts, files, or other content—or use outputs—in ways that:"],
          bullets: [
            "Sexualize minors or facilitate child sexual abuse material.",
            "Promote violence, terrorism, or credible threats of harm.",
            "Facilitate illegal weapons, drugs, or other regulated goods where prohibited.",
            "Create non-consensual intimate imagery or deceptive impersonation intended to harm.",
            "Enable surveillance, stalking, or doxxing without lawful authority and consent.",
            "Generate content primarily intended to deceive voters, regulators, or the public in bad faith.",
          ],
          trailingParagraphs: [
            "We may block, filter, or refuse processing for content that violates this policy or poses safety risk, subject to applicable law.",
          ],
        },
        {
          id: "enterprise-and-teams",
          title: "5. Teams and Enterprise Use",
          paragraphs: [
            "Administrators may impose additional rules for their workspace. Where organizational policies conflict with this policy, the stricter requirement applies to users within that organization unless applicable law requires otherwise.",
            "Share access credentials only with authorized users and revoke access when roles change.",
          ],
        },
        {
          id: "enforcement",
          title: "6. Enforcement",
          paragraphs: [
            "We may investigate suspected violations, remove or restrict content, throttle or suspend accounts, and cooperate with law enforcement where required.",
            "Serious or repeated violations may result in permanent termination. We will consider context and applicable law when taking action.",
          ],
        },
        {
          id: "reporting",
          title: "7. Reporting Concerns",
          paragraphs: [
            "To report abuse, security issues, or policy violations, contact us using the details below. Include relevant URLs, timestamps, and a description of the concern.",
          ],
        },
        {
          id: "changes",
          title: "8. Changes to This Policy",
          paragraphs: [
            "We may update this policy to reflect product changes, legal requirements, or safety practices. Updates will be posted on this page with a revised effective date.",
          ],
        },
        {
          id: "contact",
          title: "9. Contact Us",
          paragraphs: ["For questions about acceptable use, contact:"],
          links: [
            { label: "Website", href: "https://hub.eury.ai", text: "https://hub.eury.ai" },
            { label: "Email", href: "mailto:info@hub.eury.ai", text: "info@hub.eury.ai" },
          ],
        },
      ],
    },
    contact: {
      meta: {
        title: "Contact Us — Eury AI",
        description:
          "Get in touch with Eury AI for product questions, support, sales, partnerships, and privacy requests.",
      },
      label: "Contact",
      title: "Talk with",
      titleAccent: "our team",
      effectiveDate: "",
      intro:
        "Questions about Eury AI, your account, or working with us? Reach out directly or send a message — we are happy to help.",
      backToHome: "Back to Eury",
      heroBadge: "Human support",
      heroPanelSectionLabel: "Response time",
      heroPanelStatLabel: "Typical reply",
      heroPanelTitle: "1–2",
      heroPanelTitleUnit: "business days",
      formAnchorCta: "Send a message",
      channelsTitle: "Direct channels",
      topicsGridTitle: "Common topics",
      responseNote: "We typically respond within one to two business days.",
      ctaKicker: "Prefer self-serve?",
      ctaHeadline: "Start free",
      ctaHeadlineAccent: "in the workspace",
      ctaDescription: "Open an account in minutes — upgrade when you need Pro or Teams.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      websiteLabel: "Website",
      formTitle: "Send a message",
      formLead: "Tell us what you need. Submitting opens your email app with the details prefilled to our team inbox.",
      formFields: {
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Email address",
        emailPlaceholder: "you@company.com",
        phoneLabel: "Phone",
        phonePlaceholder: "Optional",
        topicLabel: "Topic",
        topicPlaceholder: "Select a topic",
        topicOptions: [
          { value: "general", label: "General question" },
          { value: "billing", label: "Billing & payments" },
          { value: "account", label: "Account & login" },
          { value: "technical", label: "Technical support" },
          { value: "desktop_extension", label: "Eury Desktop & Extension" },
          { value: "business_team", label: "Business & team plans" },
          { value: "partnerships", label: "Partnerships" },
          { value: "privacy", label: "Privacy & data request" },
          { value: "feedback", label: "Feedback & feature request" },
          { value: "other", label: "Other" },
        ],
        messageLabel: "Message",
        messagePlaceholder: "How can we help?",
        submit: "Send message",
        termsPrefix: "By contacting us, you agree to our",
        terms: "Terms",
        and: "and",
        privacy: "Privacy Policy",
        mailtoSubjectFallback: "Contact",
      },
      topics: [
        {
          title: "Product support",
          description: "Account, billing, and how to use features in the workspace.",
        },
        {
          title: "Sales & teams",
          description: "Plans for teams, volume, and getting your organization onboard.",
        },
        {
          title: "Partnerships",
          description: "Integrations, resellers, and other ways to work with Eury AI.",
        },
        {
          title: "Privacy requests",
          description: "Access, correction, or deletion requests under our Privacy Policy.",
        },
      ],
      sections: [],
    },
    providers: {
      meta: {
        title: "AI Providers — Eury AI",
        description:
          "Explore OpenAI, Anthropic, Google, DeepSeek, xAI, and more — every provider available in your Eury workspace, in one subscription.",
      },
      label: "Providers",
      title: "Every provider, one workspace",
      intro:
        "Pick a provider to see models, strengths, and how each lab fits into your Eury workspace — one subscription, no separate accounts.",
      backToHome: "Back to Eury",
      navTitle: "Browse by provider",
      modelsLabel: "Models",
      strengthsLabel: "Best for",
      comingSoonTitle: "More providers on the way",
      viewProviderCta: "View provider",
      exploreCta: "Open model gallery",
      workspaceCta: "Start free",
      sections: [],
    },
    providerPages: {
      openai: {
        meta: {
          title: "OpenAI — GPT models in Eury AI",
          description:
            "Use OpenAI GPT models inside Eury AI for writing, coding, reasoning, and image workflows — no separate ChatGPT subscription.",
        },
        label: "AI provider",
        title: "OpenAI & GPT",
        titleAccent: "inside Eury",
        intro:
          "The models teams reach for first — now in the same workspace as Claude, Gemini, and the rest. One account, shared projects, and billing you already understand.",
        backToProviders: "All providers",
        backToHome: "Back to Eury",
        facts: [
          { value: "8+", label: "OpenAI models on Eury" },
          { value: "1×", label: "Workspace for every provider" },
          { value: "Pro+", label: "Multimodal on eligible plans" },
        ],
        capabilitiesTitle: "Built for real work",
        capabilitiesLead:
          "From quick replies to production code — GPT on Eury is wired into chat, compare, and Eury Desktop.",
        capabilities: [
          {
            title: "Writing & reasoning",
            description: "Drafts, summaries, and step-by-step analysis without leaving your thread.",
          },
          {
            title: "Code & automation",
            description: "Generate, refactor, and debug with GPT alongside tab-complete in Eury Desktop.",
          },
          {
            title: "Vision & images",
            description: "Understand uploads and create images where your plan includes multimodal features.",
          },
        ],
        highlightsTitle: "Why teams pick GPT on Eury",
        highlightsLead: "Stay on one platform instead of juggling separate subscriptions and copy-paste between apps.",
        highlights: [
          {
            title: "One thread, many models",
            description: "Start with GPT, then compare or hand off to Claude or Gemini in the same project.",
          },
          {
            title: "Built for builders",
            description: "Agent flows and routine edits in Eury Desktop are tuned for fast GPT iterations.",
          },
          {
            title: "Clear usage",
            description: "Switch models from the menu anytime — usage rolls into your Eury plan credits.",
          },
        ],
        modelsLabel: "Available models",
        modelsHeadline: "OpenAI models in Eury",
        modelsLead:
          "Pick the right GPT for the task — availability follows your plan and what we enable in the model menu.",
        strengthsLabel: "Best for",
        previewLabel: "Conversation preview",
        modelTags: ["Reasoning", "Writing", "Code"],
        catalogModels: [
          {
            name: "GPT-5",
            badge: "Flagship",
            description:
              "OpenAI’s current generation for coding, agents, and hard reasoning — multimodal chat in your Eury thread.",
            tags: ["Reasoning", "Code", "Agents"],
          },
          {
            name: "GPT-5 mini",
            badge: "Fast",
            description: "Lower latency and lighter usage for drafts, support replies, and quick iterations at scale.",
            tags: ["Speed", "Value", "Chat"],
          },
          {
            name: "o4-mini",
            badge: "Reasoning",
            description:
              "Efficient reasoning for math, planning, and harder prompts when you want deliberate step-by-step answers.",
            tags: ["Reasoning", "Analysis", "Planning"],
          },
          {
            name: "GPT-4.1",
            badge: "Balanced",
            description: "Strong everyday writing, coding, and tool use — a dependable workhorse across projects.",
            tags: ["Writing", "Code", "Chat"],
          },
          {
            name: "GPT Image",
            badge: "Creative",
            description: "Generate and refine images from chat where your plan includes OpenAI image capabilities.",
            tags: ["Images", "Design", "Creative"],
          },
        ],
        exploreCta: "Open model gallery",
        workspaceCta: "Start free",
        ctaKicker: "Get started",
        ctaHeadline: "Use GPT in",
        ctaHeadlineAccent: "one AI workspace",
        ctaDescription: "Create a free account and switch to OpenAI from the model menu in seconds.",
      },
      anthropic: {
        meta: {
          title: "Anthropic — Claude in Eury AI",
          description:
            "Use Claude in Eury AI for long-context analysis, careful writing, and complex reasoning — alongside every other model in one subscription.",
        },
        label: "AI provider",
        title: "Anthropic & Claude",
        titleAccent: "inside Eury",
        intro:
          "Thoughtful, long-context models for analysis and drafting — in the same threads and projects as GPT, Gemini, and more.",
        backToProviders: "All providers",
        backToHome: "Back to Eury",
        facts: [
          { value: "Claude", label: "Long-context flagship" },
          { value: "200K+", label: "Context on supported tiers" },
          { value: "1×", label: "Workspace for every provider" },
        ],
        capabilitiesTitle: "Built for depth",
        capabilitiesLead:
          "When you need careful reads, structured analysis, and polished prose — Claude fits naturally into Eury chat and compare.",
        capabilities: [
          {
            title: "Long documents",
            description: "Summarize, extract, and reason across large uploads without switching tools.",
          },
          {
            title: "Careful drafting",
            description: "Tone-aware writing for policies, client comms, and nuanced explanations.",
          },
          {
            title: "Analysis & review",
            description: "Compare Claude’s take with GPT or Gemini side by side in one workspace.",
          },
        ],
        highlightsTitle: "Why teams use Claude on Eury",
        highlightsLead: "Keep Anthropic’s strengths without a separate Claude subscription or export loop.",
        highlights: [
          {
            title: "Same projects, new model",
            description: "Open a thread with GPT, continue with Claude — history and context stay organized.",
          },
          {
            title: "Compare with confidence",
            description: "Run parallel answers when stakes are high or wording matters.",
          },
          {
            title: "Plan-aware access",
            description: "Claude is available on eligible Eury plans with usage tracked in one place.",
          },
        ],
        modelsLabel: "Available models",
        modelsHeadline: "Anthropic models in Eury",
        modelsLead:
          "Choose the Claude variant that fits your task — availability follows your plan and the model menu.",
        strengthsLabel: "Best for",
        previewLabel: "Conversation preview",
        modelTags: ["Long context", "Analysis", "Careful drafts"],
        catalogModels: [
          {
            name: "Claude Opus 4.6",
            badge: "Flagship",
            description: "Anthropic’s strongest tier for long agent runs, coding, and the hardest knowledge work.",
            tags: ["Agents", "Reasoning", "Quality"],
          },
          {
            name: "Claude Sonnet 4.6",
            badge: "Balanced",
            description: "Best mix of speed and intelligence for writing, coding, computer use, and daily production.",
            tags: ["Writing", "Code", "Analysis"],
          },
          {
            name: "Claude Haiku 4.5",
            badge: "Fast",
            description: "Quick turns for summaries, classification, routing, and high-volume chat.",
            tags: ["Speed", "Value", "Chat"],
          },
        ],
        exploreCta: "Open model gallery",
        workspaceCta: "Start free",
        ctaKicker: "Get started",
        ctaHeadline: "Use Claude in",
        ctaHeadlineAccent: "one AI workspace",
        ctaDescription: "Sign up free and pick Anthropic from the model menu when you need depth and care.",
      },
      google: {
        meta: {
          title: "Google — Gemini in Eury AI",
          description:
            "Use Google Gemini in Eury AI for multimodal research, documents, and fast general tasks — unified with GPT, Claude, and more.",
        },
        label: "AI provider",
        title: "Google & Gemini",
        titleAccent: "inside Eury",
        intro:
          "Multimodal intelligence for research and everyday work — switch to Gemini without leaving your Eury workspace.",
        backToProviders: "All providers",
        backToHome: "Back to Eury",
        facts: [
          { value: "Gemini", label: "Multimodal family" },
          { value: "Docs", label: "PDFs, slides & uploads" },
          { value: "1×", label: "Workspace for every provider" },
        ],
        capabilitiesTitle: "Research-ready",
        capabilitiesLead:
          "Gemini shines when files, images, and the open web meet your questions — all from Eury chat.",
        capabilities: [
          {
            title: "Multimodal inputs",
            description: "Ask about images, screenshots, and attachments in the same conversation.",
          },
          {
            title: "Document workflows",
            description: "Digest long PDFs and decks; pull facts into summaries and tables.",
          },
          {
            title: "Fast general tasks",
            description: "Brainstorm, outline, and iterate quickly alongside other models.",
          },
        ],
        highlightsTitle: "Why teams pick Gemini on Eury",
        highlightsLead: "Google’s models where you already chat, code, and compare — no extra browser tab.",
        highlights: [
          {
            title: "Unified uploads",
            description: "Use the same file pipeline as the rest of your Eury threads.",
          },
          {
            title: "Easy handoffs",
            description: "Start research on Gemini, finish polish with Claude or GPT in one project.",
          },
          {
            title: "Simple billing",
            description: "Gemini usage counts toward your Eury credits — one invoice.",
          },
        ],
        modelsLabel: "Available models",
        modelsHeadline: "Google models in Eury",
        modelsLead: "Pick the Gemini variant for your workflow — tied to your plan and enabled models.",
        strengthsLabel: "Best for",
        previewLabel: "Conversation preview",
        modelTags: ["Multimodal", "Research", "Documents"],
        catalogModels: [
          {
            name: "Gemini 3 Pro",
            badge: "Flagship",
            description:
              "Google’s latest reasoning and multimodal flagship — agentic tasks, coding, and deep research.",
            tags: ["Multimodal", "Agents", "Research"],
          },
          {
            name: "Gemini 3 Flash",
            badge: "Fast",
            description: "High-volume chat and coding with strong price-performance and low latency.",
            tags: ["Speed", "Chat", "Code"],
          },
          {
            name: "Gemini 2.5 Flash",
            badge: "Value",
            description: "Efficient multimodal work for documents, screenshots, and everyday questions.",
            tags: ["Documents", "Multimodal", "Value"],
          },
          {
            name: "Gemini 2.5 Pro",
            badge: "Reasoning",
            description: "Deep reasoning and longer context for complex analysis and structured outputs.",
            tags: ["Reasoning", "Planning", "Analysis"],
          },
        ],
        exploreCta: "Open model gallery",
        workspaceCta: "Start free",
        ctaKicker: "Get started",
        ctaHeadline: "Use Gemini in",
        ctaHeadlineAccent: "one AI workspace",
        ctaDescription: "Create a free account and select Google from the model picker in seconds.",
      },
      deepseek: {
        meta: {
          title: "DeepSeek — coding models in Eury AI",
          description:
            "Use DeepSeek in Eury AI for strong technical problem-solving and coding at great value — next to GPT, Claude, and Gemini.",
        },
        label: "AI provider",
        title: "DeepSeek",
        titleAccent: "inside Eury",
        intro:
          "Technical models tuned for code and debugging — ideal when you want capable answers without burning through credits.",
        backToProviders: "All providers",
        backToHome: "Back to Eury",
        facts: [
          { value: "Code", label: "First-class strength" },
          { value: "Value", label: "Efficient for heavy use" },
          { value: "1×", label: "Workspace for every provider" },
        ],
        capabilitiesTitle: "Engineering focus",
        capabilitiesLead: "From stack traces to refactors — DeepSeek is a go-to when the task is technical.",
        capabilities: [
          {
            title: "Debugging",
            description: "Paste errors and logs; get targeted fixes and explanations.",
          },
          {
            title: "Implementation help",
            description: "Scaffold features, APIs, and tests with clear, concise output.",
          },
          {
            title: "Compare before merge",
            description: "Line up DeepSeek with GPT in compare mode before you ship.",
          },
        ],
        highlightsTitle: "Why developers use DeepSeek on Eury",
        highlightsLead: "A strong second opinion for code — without another vendor account.",
        highlights: [
          {
            title: "Eury Desktop friendly",
            description: "Pair DeepSeek answers with tab-complete and agent flows in the same repo.",
          },
          {
            title: "Cost-conscious runs",
            description: "Great for high-volume iteration on technical prompts.",
          },
          {
            title: "One model menu",
            description: "Switch to DeepSeek mid-thread when the task turns technical.",
          },
        ],
        modelsLabel: "Available models",
        modelsHeadline: "DeepSeek models in Eury",
        modelsLead: "Technical models for coding and analysis — availability follows your Eury plan.",
        strengthsLabel: "Best for",
        previewLabel: "Conversation preview",
        modelTags: ["Technical", "Value", "Debugging"],
        catalogModels: [
          {
            name: "DeepSeek V3.2",
            badge: "General",
            description:
              "Open successor with agentic tool use — everyday coding, analysis, and technical chat at strong value.",
            tags: ["Code", "Agents", "Value"],
          },
          {
            name: "DeepSeek R1-0528",
            badge: "Reasoning",
            description: "Updated reasoning model with improved benchmarks, JSON output, and function calling.",
            tags: ["Reasoning", "Math", "Tools"],
          },
          {
            name: "DeepSeek V3.2-Speciale",
            badge: "Frontier",
            description: "Maximum reasoning depth for competition-grade math, code, and research-style tasks.",
            tags: ["Frontier", "Reasoning", "Research"],
          },
        ],
        exploreCta: "Open model gallery",
        workspaceCta: "Start free",
        ctaKicker: "Get started",
        ctaHeadline: "Use DeepSeek in",
        ctaHeadlineAccent: "one AI workspace",
        ctaDescription: "Start free and choose DeepSeek from the model list for your next coding session.",
      },
      xai: {
        meta: {
          title: "xAI — Grok in Eury AI",
          description:
            "Use Grok from xAI in Eury AI for fast answers, brainstorming, and exploration — with every other provider one click away.",
        },
        label: "AI provider",
        title: "xAI & Grok",
        titleAccent: "inside Eury",
        intro:
          "Quick, exploratory intelligence for brainstorming and fast turns — Grok lives beside GPT, Claude, and Gemini in Eury.",
        backToProviders: "All providers",
        backToHome: "Back to Eury",
        facts: [
          { value: "Grok", label: "Fast assistant" },
          { value: "Explore", label: "Brainstorm & iterate" },
          { value: "1×", label: "Workspace for every provider" },
        ],
        capabilitiesTitle: "Speed & exploration",
        capabilitiesLead: "When you want rapid ideas and punchy answers, Grok is a natural pick in the same chat UI.",
        capabilities: [
          {
            title: "Fast answers",
            description: "Short cycles for FAQs, definitions, and quick clarifications.",
          },
          {
            title: "Brainstorming",
            description: "Generate angles, titles, and campaign ideas without context switching.",
          },
          {
            title: "Light research",
            description: "Explore topics quickly, then deepen with Gemini or Claude if needed.",
          },
        ],
        highlightsTitle: "Why teams try Grok on Eury",
        highlightsLead: "Experiment with xAI’s models without committing to yet another standalone app.",
        highlights: [
          {
            title: "Instant switching",
            description: "Jump from Grok to GPT or Claude when the task changes.",
          },
          {
            title: "Shared history",
            description: "Keep exploratory chats in projects alongside production work.",
          },
          {
            title: "Included access",
            description: "Grok is available on eligible plans with unified usage tracking.",
          },
        ],
        modelsLabel: "Available models",
        modelsHeadline: "xAI models in Eury",
        modelsLead: "Grok variants for fast chat and exploration — per your plan and model menu.",
        strengthsLabel: "Best for",
        previewLabel: "Conversation preview",
        modelTags: ["Fast answers", "Brainstorm", "Explore"],
        catalogModels: [
          {
            name: "Grok 4.7",
            badge: "Flagship",
            description:
              "xAI’s latest frontier model for coding, agentic work, and knowledge tasks — with native tool use.",
            tags: ["Code", "Agents", "Chat"],
          },
          {
            name: "Grok 4.6",
            badge: "Agents",
            description: "Tuned for long-running agents and sustained multi-step workflows in the same workspace.",
            tags: ["Agents", "Planning", "Explore"],
          },
          {
            name: "Grok 4.5",
            badge: "Code",
            description: "Strong implementation and refactoring help when the task is deeply technical.",
            tags: ["Code", "Debug", "Speed"],
          },
        ],
        exploreCta: "Open model gallery",
        workspaceCta: "Start free",
        ctaKicker: "Get started",
        ctaHeadline: "Use Grok in",
        ctaHeadlineAccent: "one AI workspace",
        ctaDescription: "Create a free account and select xAI from the model menu to start exploring.",
      },
    },
    about: {
      meta: {
        title: "About Us — Eury AI",
        description:
          "Learn why we built Eury AI — one affordable workspace for GPT, Claude, Gemini, DeepSeek, Grok, and the way modern teams work with AI.",
        keywords: [
          "about Eury AI",
          "AI workspace company",
          "multi-model AI platform",
          "GPT Claude Gemini workspace",
          "Eury AI mission",
        ],
      },
      label: "Company",
      title: "About Eury",
      titleAccent: "built for how you work",
      intro:
        "We built Eury AI so you can stop paying for separate subscriptions and switching between apps. One workspace, every leading model, checkout that works worldwide.",
      backToHome: "Back to Eury",
      exploreCta: "Explore the product",
      workspaceCta: "Start free",
      missionTitle: "Our mission",
      missionLead:
        "Make world-class AI accessible in a single product — chat, code, compare, and projects — without the cost and clutter of a dozen tools.",
      journeyTitle: "Why we exist",
      journeyLead: "The same story on our homepage — fragmented tools, one place to do your best work.",
      exploreTitle: "Explore the product",
      exploreLinks: [
        { title: "Features", description: "Chat, code, analysis, and more.", href: "/#features" },
        { title: "AI models", description: "Switch providers in one click.", href: "/#systems" },
        { title: "Pricing", description: "Start free, upgrade when you're ready.", href: "/pricing" },
        { title: "Compare", description: "See how Eury stacks up.", href: "/compare" },
      ],
      ctaKicker: "Get started",
      ctaHeadline: "Ready to work in",
      ctaHeadlineAccent: "one AI workspace?",
      ctaDescription: "Join developers, students, and teams worldwide. Start free — upgrade anytime.",
      sections: [],
    },
    viewPricing: {
      meta: {
        title: "Pricing — Eury AI",
        description:
          "Compare Free, Pro, Pro+, Ultra, and Teams plans. One subscription for GPT, Claude, Gemini, DeepSeek, Grok, and more — with Stripe, PayPal, and Helcim checkout.",
        keywords: [
          "Eury AI pricing",
          "AI subscription plans",
          "GPT Claude plans",
          "AI workspace pricing",
          "Teams AI billing",
        ],
      },
      label: "Pricing",
      title: "Powerful AI",
      titleAccent: "Affordable Pricing",
      titleAccentLine2: "No Hidden Fees",
      intro:
        "Start free, then upgrade when you need more models, speed, and workspace features. No hidden fees — cancel or change plans anytime.",
      navPlans: "Plans",
      navCompare: "Compare",
      navFaq: "FAQ",
      plansKicker: "Choose your plan",
      plansCta: "View plans",
      highlights: [
        {
          title: "Every leading model",
          description: "Switch between GPT, Claude, Gemini, DeepSeek, Grok, and more from one workspace.",
        },
        {
          title: "Global checkout",
          description: "Pay with Stripe, PayPal, or Helcim — built for teams worldwide, not just US cards.",
        },
        {
          title: "Cancel anytime",
          description: "Upgrade, downgrade, or cancel with no long-term lock-in. Your data stays in your account.",
        },
        {
          title: "Built for privacy",
          description: "Encryption and sensible defaults so you can focus on work, not vendor sprawl.",
        },
      ],
      ctaKicker: "Get started",
      ctaHeadline: "Pick a plan and",
      ctaHeadlineAccent: "start in minutes",
      ctaDescription: "Create a free account, explore the workspace, and upgrade when you're ready.",
    },
    compare: {
      meta: {
        title: "Compare — Eury AI vs separate AI tools",
        description:
          "See how one Eury AI workspace stacks up against juggling ChatGPT, Claude, Gemini, and more — cost, models, payments, and team workflow in one place.",
        keywords: [
          "compare AI tools",
          "Eury AI vs ChatGPT",
          "multi-model AI comparison",
          "AI workspace vs subscriptions",
          "consolidate AI apps",
        ],
      },
      label: "Compare",
      title: "One workspace",
      titleAccent: "beats the stack",
      intro:
        "Stop paying for four subscriptions and copying context between apps. Eury unifies leading models, chat history, and checkout in a single product.",
      tableCta: "See the comparison",
      tableKicker: "Side by side",
      savingsLabel: "Typical monthly spend",
      savingsHeadline: "Save $50+",
      highlightsTitle: "Why teams switch",
      highlightsLead: "The same advantages you get on day one — not a laundry list of integrations.",
      highlights: [
        {
          title: "One bill, every model",
          description: "GPT, Claude, Gemini, DeepSeek, and Grok in one interface — switch in a click.",
        },
        {
          title: "Unified history",
          description: "Stop losing threads across apps. Search and continue work in one workspace.",
        },
        {
          title: "Faster workflows",
          description: "Compare models, run code, and analyze files without exporting between tools.",
        },
        {
          title: "Flexible plans",
          description: "Start free, scale to Pro or Teams, and change plans without lock-in.",
        },
      ],
      pricingBandLabel: "Ready to consolidate?",
      pricingBandTitle: "Transparent plans for every stage",
      pricingBandDescription: "See Free through Teams pricing and pick what fits your workload.",
      pricingCta: "View pricing",
      ctaKicker: "Get started",
      ctaHeadline: "Replace the stack with",
      ctaHeadlineAccent: "one workspace",
      ctaDescription: "Create a free account and switch models in seconds — upgrade when you need more.",
    },
    blog: {
      meta: {
        title: "Blog — Eury AI",
        description:
          "Product updates, AI workflow tips, and stories from teams building with GPT, Claude, Gemini, and more in one workspace.",
        keywords: [
          "Eury AI blog",
          "AI workflow guides",
          "multi-model chat tips",
          "Eury Desktop articles",
          "AI product updates",
        ],
      },
      label: "Blog",
      title: "Ideas for",
      titleAccent: "modern AI teams",
      intro:
        "Deep dives on Eury AI — switching models in chat, compare mode, Pro document uploads, Eury Desktop, Teams billing, and checkout with Stripe, PayPal, or Helcim. Written for the same product you use at / and in the dashboard.",
      featuredLabel: "Featured",
      digestKicker: "Editor's pick",
      gridTitleLine1: "Stories &",
      gridTitleAccent: "guides",
      latestLabel: "Latest articles",
      readArticle: "Read article",
      readMinutes: "min read",
      backToBlog: "All articles",
      categories: [
        { id: "all", label: "All" },
        { id: "product", label: "Product" },
        { id: "workflow", label: "Workflow" },
        { id: "engineering", label: "Engineering" },
      ],
      posts: blogPosts.map((post) => ({ ...post, body: [...post.body] })),
      topicsTitle: "What we write about",
      topicsLead: "Guides tied to real Eury features — chat, compare, pricing, providers, and Eury Desktop.",
      topics: [
        {
          title: "Workspace & models",
          description: "Model menu, provider pages, compare, and switching without losing threads.",
          categoryId: "workflow",
        },
        {
          title: "Plans & checkout",
          description: "Free → Pro → Teams, Stripe/PayPal/Helcim, and when to upgrade.",
          categoryId: "product",
        },
        {
          title: "Build & ship",
          description: "Documents, exports, Eury Desktop, and team knowledge in one account.",
          categoryId: "engineering",
        },
      ],
      onThisPage: "On this page",
      exploreTitle: "Explore Eury",
      exploreViewPricing: "View pricing",
      exploreCompare: "Compare plans",
      exploreHome: "Product tour",
      ctaKicker: "Get started",
      ctaHeadline: "Put the ideas",
      ctaHeadlineAccent: "into practice",
      ctaDescription: "Create a free workspace and try the workflows we write about — upgrade when you're ready.",
    },
    help: {
      meta: {
        title: "Help Center — Eury AI",
        description:
          "Answers about Eury AI plans, models, billing, privacy, and how to get support when you need a hand.",
      },
      label: "Help",
      title: "Help Center",
      intro:
        "Browse quick links and FAQs below. Content stays in sync with what you see on the main site — when we update answers, they show up here too.",
      backToHome: "Back to Eury",
      quickLinksTitle: "Popular topics",
      quickLinks: [
        {
          title: "Contact support",
          description: "Billing, account access, and product questions.",
          href: "/contact",
        },
        {
          title: "Plans & pricing",
          description: "Compare Free, Pro, and Business options.",
          href: "/pricing",
        },
        {
          title: "All FAQs on the homepage",
          description: "Jump to the full FAQ section on the marketing site.",
          href: "/#faq",
        },
        {
          title: "Privacy & data",
          description: "How we handle your information.",
          href: "/privacy",
        },
        {
          title: "Terms of service",
          description: "Rules for using Eury AI.",
          href: "/terms",
        },
        {
          title: "Documentation",
          description: "Guides and reference for the product.",
          href: "__docs__",
        },
      ],
      faqTitle: "Frequently asked questions",
      faqDescription: "The same questions and answers as on our homepage FAQ — updated in one place.",
      contactPrefix: "Still need help?",
      contactLink: "Contact us",
    },
  },
  vscodeExtension: {
    navLabel: "VS Code",
    section: {
      label: "VS Code extension",
      title: "Bring Eury AI Into",
      titleAccent: "VS Code",
      description:
        "Install the Eury AI extension directly from the Visual Studio Code Marketplace. Access multiple leading AI models, get intelligent coding assistance, and work more efficiently without leaving your editor.",
      bullets: [
        "One Eury plan: Your subscription and shared credits apply in VS Code — same models and limits as the web workspace, no second subscription.",
        "Multiple AI Models: Switch between GPT, Claude, Gemini, and other leading models directly from the VS Code sidebar.",
        "AI-Powered Coding: Use inline chat, and file-aware answers to get assistance with your code.",
        "Your Familiar Environment: Themes, keybindings, settings, and extensions stay as you configured them — Eury adds AI without changing how VS Code feels.",
      ],
      tagline: "Your Favorite Code Editor. Your AI-Powered Workspace.",
      installCta: "Install in VS Code",
      learnCta: "Explore Eury Extension",
      desktopNote: "Need agent mode, terminal, and full filesystem access outside VS Code?",
      desktopLink: "Explore Eury Desktop",
    },
  },
  vscodeExtensionPage: {
    meta: {
      title: "Eury Extension — AI in your code editor",
      description:
        "Install the Eury extension — multi-model AI in VS Code, Cursor, and other compatible editors with the same Eury account as the web workspace.",
      keywords: ["Eury extension", "editor extension", "AI coding", "Cursor extension", "IDE extension"],
    },
    title: "Eury for your editor",
    subtitle:
      "Same models and billing as the web app. Chat from the sidebar without leaving the editor you already use.",
    desktopCta: "Explore Eury Desktop",
    features: [
      "One subscription and shared credits in the editor",
      "Multi-model sidebar with workspace-aware context",
      "Install from your editor's extension marketplace",
      "Upgrade to Eury Desktop on the same plan when you need a full IDE",
    ],
    nav: {
      why: "Why Extension",
      features: "Features",
      howItWorks: "How it works",
      faq: "FAQ",
      install: "Install",
      backToEury: "Eury AI",
    },
    hero: {
      badge: "Editor Extension · Works with Your IDE",
      headline: "Bring the Power of AI",
      headlineLine2: "Directly Into",
      headlineAccent: "Your Code Editor.",
      subtext:
        "Stop switching between browser tabs to access AI tools. Integrate Eury AI directly into your preferred code editor and enjoy seamless access to multiple leading AI models.\n\nYour IDE. Your AI Workspace. Everything in One Place.",
      primaryCta: "Install extension",
      secondaryCta: "Why Eury Extension",
      stats: [
        { value: "1", label: "plan across Eury products" },
        { value: "50+", label: "models in the sidebar" },
        { value: "Same", label: "credits as the workspace" },
      ],
    },
    whyChoose: {
      label: "Why Extension",
      title: "Your models and credits",
      titleAccent: "follow you into the editor.",
      subtitle:
        "No second subscription — the extension uses the same Eury workspace, billing, and model lineup as the web app.",
      items: [
        {
          title: "One subscription everywhere",
          description:
            "The extension draws from the same plan and credit pool as Eury AI, Desktop, and apps — no separate editor bill.",
          wide: true,
        },
        {
          title: "Switch models instantly",
          description: "Switch GPT, Claude, Gemini, and more from the sidebar.",
          wide: false,
        },
        {
          title: "File-aware answers",
          description: "Ask about the file you have open — no browser tab juggling.",
          wide: false,
        },
        {
          title: "Keep your setup",
          description: "Keep your themes, keybindings, and the extensions you already rely on.",
          wide: false,
        },
      ],
    },
    featuresSection: {
      label: "Features",
      title: "Built for daily",
      titleAccent: "coding in your editor.",
      subtitle: "Sidebar chat, one-click install, and a path to Eury Desktop when you need agent mode.",
      previewLabel: "Extension preview",
      cards: [
        {
          title: "One plan, shared credits",
          description:
            "Your Eury subscription and credit balance work in the editor — access the same models and limits as hub.eury.ai.",
          tags: ["Subscription", "Credits"],
        },
        {
          title: "Multi-model sidebar",
          description: "Switch GPT, Claude, Gemini, and more from the editor sidebar without a browser tab.",
          tags: ["Models", "Sidebar"],
        },
        {
          title: "Marketplace install",
          description:
            "Install from your editor's extension marketplace in one click — VS Code, Cursor, and compatible editors.",
          tags: ["Install", "Editors"],
        },
        {
          title: "Upgrade to Eury Desktop",
          description:
            "Need agent mode, terminal, and full filesystem tools? Move to the desktop IDE on the same plan.",
          tags: ["Desktop", "Optional"],
        },
      ],
      callout:
        "The extension is the lightweight entry — Eury Desktop is there when you want a full IDE on the same subscription.",
    },
    howItWorks: {
      label: "How it works",
      title: "From install",
      titleAccent: "to first chat.",
      description: "Install once, sign in with Eury, and start asking questions about your repo.",
      livePreview: "Live in your editor",
      steps: [
        {
          step: "01",
          title: "Install",
          description:
            "Search for “Eury” in your editor's extension marketplace (VS Code, Cursor, VSCodium, and other compatible editors).",
          features: ["Marketplace", "One click", "Your editor"],
        },
        {
          step: "02",
          title: "Connect your plan",
          description:
            "Link the extension to your Eury account so your subscription, credits, and model access apply in the editor.",
          features: ["Your plan", "Shared credits", "Same models"],
        },
        {
          step: "03",
          title: "Chat",
          description: "Open the Eury sidebar, pick a model, and ask about the file you are editing.",
          features: ["Sidebar", "Multi-model", "File context"],
        },
        {
          step: "04",
          title: "Upgrade (optional)",
          description: "Need terminal, agent mode, or full filesystem access? Move to Eury Desktop on the same plan.",
          features: ["Eury Desktop", "Agent mode", "Optional"],
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Extension questions",
      description: "Quick answers about install, billing, and how the extension relates to Eury Desktop.",
      contact: "Still stuck?",
      contactLink: "Contact us",
      items: [
        {
          question: "Is the extension included in my Eury subscription?",
          answer:
            "Yes. The editor extension uses the same Eury account and model access as the web workspace — no separate extension subscription.",
        },
        {
          question: "Which editors are supported?",
          answer:
            "Any editor that can install the Eury extension from a supported marketplace — including VS Code, Cursor, VSCodium, Windsurf, and other VS Code–compatible editors.",
        },
        {
          question: "How is this different from Eury Desktop?",
          answer:
            "The extension adds AI to the editor you already use. Eury Desktop is a full IDE with agent mode, integrated terminal, and deeper filesystem tools — same account, different surface.",
        },
        {
          question: "Where do I install from?",
          answer: "Use Install extension on this page, or open your editor's Extensions panel and search for Eury.",
        },
      ],
    },
    cta: {
      title: "Add Eury to your editor today",
      subtitle: "Install in one click — same models, same account, same credits.",
      note: "Prefer a full IDE? Eury Desktop includes agent mode and terminal access.",
    },
  },
  workflowsPage: {
    meta: {
      title: "Agentic Systems — visual workflows in Eury",
      description:
        "Build multi-step agentic workflows inside Eury: triggers, coding engines, and model routing on the same credits as chat — scale with your plan from Student through Teams.",
      keywords: ["agentic workflows", "Eury automations", "AI workflows", "coding engines", "multi-step agents"],
    },
    companionCta: "Explore Collab",
    companionHref: "/collab",
    nav: {
      why: "Why Agentic Systems",
      features: "Features",
      howItWorks: "How it works",
      faq: "FAQ",
      cta: "Get started",
      backToEury: "Eury AI",
    },
    hero: {
      badge: "Eury Apps · Agentic Systems",
      headline: "Multi-step automations",
      headlineLine2: "in the same hub",
      headlineAccent: "you already use.",
      subtext:
        "Open Apps → Agentic Systems for the real product UI: All agentic systems, Data structures, Templates, and + Create agentic system — same credits and models as chat.",
      primaryCta: "Open in workspace",
      secondaryCta: "Why teams use it",
      stats: [
        { value: "5+", label: "active systems on Student" },
        { value: "Same", label: "credits as chat" },
        { value: "Apps", label: "sidebar · one login" },
      ],
    },
    features: [
      "Sidebar: All, Templates, Data structures, Data stores, Folders",
      "Toolbar filters, search, and + Create agentic system",
      "Route models and coding engines per step",
      "Active system limits scale with your plan tier",
    ],
    featuresSection: {
      label: "Features",
      title: "The hub app",
      titleAccent: "for agentic runs.",
      subtitle:
        "Not a bolt-on — Agentic Systems lives in Eury Apps with the same dark shell, navigation, and billing as the workspace you sign into every day.",
      callout: "Need shared projects with teammates? Pair Agentic Systems with Collab on Teams.",
    },
    hubSection: {
      label: "Eury workspace",
      title: "Open from sidebar",
      titleAccent: "Apps → Agentic Systems.",
      description:
        "Agentic Systems is not a separate product login — it lives in the hub next to chat. Open Apps in the left sidebar, choose Agentic Systems, and you land on the list view your team sees in production.",
      bullets: [
        "Apps menu lists Agentic Systems and Collab beside your chats",
        "Back arrow returns you to the hub without losing session",
        "Same account, models, and billing as workspace chat",
      ],
      primaryCta: "Sign in to workspace",
      footnote: "Shipping with teammates?",
      appsLink: "Explore Collab",
      appsPath: "/collab",
    },
    surfaceBands: [
      {
        label: "Data in the app",
        title: "Data structures",
        titleAccent: "and data stores.",
        description:
          "The sidebar Data section matches the live app — define structures steps read/write, attach stores, and keep schemas reusable across agentic systems.",
        bullets: [
          "Data structures · Data stores in the left nav",
          "Typed fields shared across systems in a folder",
          "Organize client work under Folders (+)",
        ],
      },
      {
        label: "Systems list",
        title: "All agentic systems",
        titleAccent: "— filter, search, run.",
        description:
          "The main canvas shows every system with filters (All), sort (Name: A–Z), and Search — then + Create agentic system. Your plan sets how many can stay active at once (Student starts at 5).",
        bullets: [
          "Templates and Uncategorized match sidebar filters",
          "Coding engines and models per step in each system",
          "Running status on active pipelines",
        ],
      },
    ],
    whyChoose: {
      label: "Why Agentic Systems",
      title: "Repeatable pipelines",
      titleAccent: "without leaving Eury.",
      subtitle:
        "Compose triggers, steps, and tools on shared AI credits — the same account as chat, Desktop, and Extension.",
      items: [
        {
          title: "One workspace login",
          description: "Open from Apps in the sidebar. No second product URL or automation subscription.",
          wide: true,
        },
        {
          title: "Real hub navigation",
          description: "Templates, Uncategorized, Trash, Data — the same labels as in production.",
          wide: false,
        },
        {
          title: "Data structures",
          description: "Define schemas once; reuse across agentic systems in a folder.",
          wide: false,
        },
        {
          title: "Plan-aware scale",
          description: "Student starts at 5 active systems; each tier adds more concurrent pipelines.",
          wide: false,
        },
      ],
    },
    howItWorks: {
      label: "How it works",
      title: "What you tap",
      titleAccent: "after sign-in.",
      description: "Follow the real Agentic Systems UI from Apps in the sidebar through create, data, and run.",
      livePreview: "Agentic Systems UI",
      stepStatus: ["No agentic systems yet", "All agentic systems", "Data structures", "Deploy checklist — Running"],
      steps: [
        {
          step: "01",
          title: "Open Apps",
          description:
            "Sign in to the hub, open Apps in the sidebar, and choose Agentic Systems — the empty state reads “No agentic systems yet. Create one to get started.”",
          features: ["Apps", "Agentic Systems", "Hub"],
        },
        {
          step: "02",
          title: "Create & list",
          description:
            "Use + Create agentic system on the toolbar or empty state. Saved systems appear on All agentic systems with sort and search.",
          features: ["Create", "Templates", "Folders"],
        },
        {
          step: "03",
          title: "Add data",
          description: "Open Data structures or Data stores in the sidebar so steps share typed inputs and outputs.",
          features: ["Data structures", "Stores", "Schema"],
        },
        {
          step: "04",
          title: "Run",
          description:
            "Trigger runs from the system list — status shows Running while coding engines and models execute on your credits.",
          features: ["Engines", "Credits", "Triggers"],
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Agentic Systems questions",
      description: "Billing, limits, and how workflows relate to chat and Collab.",
      contact: "Need a hand?",
      contactLink: "Contact us",
      items: [
        {
          question: "Do workflows use the same credits as chat?",
          answer:
            "Yes. Each step consumes AI usage credit from your Eury account the same way chat and agents do — there is no separate automation subscription.",
        },
        {
          question: "How many workflows can I run?",
          answer:
            "Active workflow limits depend on your plan tier. Upgrade from Student through Pro+ to Teams when you need more concurrent systems.",
        },
        {
          question: "Can I use coding engines in a workflow?",
          answer:
            "Yes. Steps can call Eury coding engines for repo-aware tasks, combined with model steps in one graph.",
        },
        {
          question: "How does this work with Collab?",
          answer:
            "Collab is for shared projects and teammates. Agentic Systems automate repeat work — many teams use both on the same Eury workspace.",
        },
      ],
    },
    cta: {
      title: "Put your best flows on autopilot",
      subtitle: "Sign in to Eury and open Agentic Systems from Apps.",
      note: "New to Eury? Start free — upgrade when you need more active workflows.",
    },
  },
  collabPage: {
    meta: {
      title: "Collab — shared projects in Eury",
      description:
        "Invite teammates into shared Eury projects, sync org knowledge, and collaborate on chats and files — built for Teams plans with per-seat billing.",
      keywords: ["Eury Collab", "team workspace", "shared AI projects", "org knowledge", "Teams plan"],
    },
    companionCta: "Explore Agentic Systems",
    companionHref: "/workflows",
    nav: {
      why: "Why Collab",
      features: "Features",
      howItWorks: "How it works",
      faq: "FAQ",
      cta: "Get started",
      backToEury: "Eury AI",
    },
    hero: {
      badge: "Eury Apps · Collab",
      headline: "Shared projects",
      headlineLine2: "and documents",
      headlineAccent: "in Eury Apps.",
      subtext:
        "The Collab surface you see after sign-in: Projects sidebar, document uploads, + New project, and team editing — built for Teams with per-seat billing.",
      primaryCta: "Open in workspace",
      secondaryCta: "Why teams use it",
      stats: [
        { value: "Teams", label: "per-seat billing" },
        { value: "Docs", label: "per project" },
        { value: "Apps", label: "one hub login" },
      ],
    },
    features: [
      "Projects sidebar with + New project",
      "Upload files or add documents per project",
      "Open any doc to edit with teammates",
      "Org knowledge on Teams across projects",
    ],
    featuresSection: {
      label: "Features",
      title: "Collaboration",
      titleAccent: "where you already chat.",
      subtitle:
        "Collab opens full-screen from Apps with the same back affordance and session as Agentic Systems — invite members on your Teams plan.",
      callout: "Automate handoffs first? Explore Agentic Systems, then publish results in Collab.",
    },
    hubSection: {
      label: "Eury workspace",
      title: "Open from sidebar",
      titleAccent: "Apps → Collab.",
      description:
        "Collab opens full-screen from Apps with the same back affordance as Agentic Systems. You are still in one Eury session — Teams adds seats and shared project access.",
      bullets: [
        "Apps lists Collab under Agentic Systems",
        "Projects sidebar with + to add a project",
        "Copy on the page matches the in-app helper paragraph",
      ],
      primaryCta: "Sign in to workspace",
      footnote: "Automating handoffs?",
      appsLink: "Explore Agentic Systems",
      appsPath: "/workflows",
    },
    surfaceBands: [
      {
        label: "Projects list",
        title: "Documents",
        titleAccent: "per project.",
        description:
          "After you create a project, the main view lists documents and uploads — Product brief, release notes, PDFs — with + Add document, just like the hub Collab surface.",
        bullets: [
          "Projects sidebar selects active client space",
          "Open any document to edit with your team",
          "Org knowledge stays available across projects on Teams",
        ],
      },
      {
        label: "First project",
        title: "+ New project",
        titleAccent: "empty state.",
        description:
          "New workspaces see “No projects yet. Create one above to get started.” with Project name and + New project — identical strings to the production empty state.",
        bullets: [
          "Name field + New project button in the card",
          "Teams plan unlocks invites and shared seats",
          "Same models and credits as hub chat inside a project",
        ],
      },
    ],
    whyChoose: {
      label: "Why Collab",
      title: "One hub",
      titleAccent: "for the whole team.",
      subtitle:
        "Agencies and product teams keep client work inside Eury — shared context, files, and models without exporting chats.",
      items: [
        {
          title: "Shared projects",
          description: "Invite teammates by email; they sign in with Eury on your Teams seats.",
          wide: true,
        },
        {
          title: "Documents & uploads",
          description: "Briefs, release notes, and PDFs live in the project — not scattered drives.",
          wide: false,
        },
        {
          title: "Live editing",
          description: "Open a document and work together with the same AI models as hub chat.",
          wide: false,
        },
        {
          title: "Teams billing",
          description: "Per-seat pricing — add members as you grow on one invoice.",
          wide: false,
        },
      ],
    },
    howItWorks: {
      label: "How it works",
      title: "Collab UI",
      titleAccent: "step by step.",
      description: "From Apps → Collab through first project, documents, and live edit.",
      livePreview: "Collab UI",
      stepStatus: ["No projects yet", "Acme — Q4 launch", "Documents list", "Release notes.md · synced"],
      steps: [
        {
          step: "01",
          title: "Open Collab",
          description: "Apps → Collab. The Projects page shows the empty card until you create a project.",
          features: ["Apps", "Collab", "Projects"],
        },
        {
          step: "02",
          title: "+ New project",
          description: "Enter a name and tap + New project — the sidebar Projects list populates.",
          features: ["Project name", "New project", "Sidebar"],
        },
        {
          step: "03",
          title: "Add documents",
          description: "Upload or create docs in the project; they appear in the Documents list.",
          features: ["Upload", "Add document", "Files"],
        },
        {
          step: "04",
          title: "Edit together",
          description: "Open a doc (e.g. Release notes.md) — teammates edit with synced context and hub models.",
          features: ["Edit", "Members", "Chat"],
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Collab questions",
      description: "Plans, invites, and how Collab fits next to chat and workflows.",
      contact: "Questions about Teams?",
      contactLink: "Contact us",
      items: [
        {
          question: "Which plan includes Collab?",
          answer:
            "Collab is built for Teams plans with per-seat billing. Personal tiers focus on solo workspace features; upgrade when you need shared projects.",
        },
        {
          question: "Do invitees need their own subscription?",
          answer:
            "Teammates use seats on your Teams plan. They sign in with Eury accounts tied to your org — not separate unrelated subscriptions.",
        },
        {
          question: "Can we share org-wide knowledge files?",
          answer:
            "Yes. Org knowledge can sync across Collab projects so brand, policy, and reference docs stay consistent.",
        },
        {
          question: "How is Collab different from Agentic Systems?",
          answer:
            "Collab is for people working together on projects and files. Agentic Systems automate multi-step runs — many teams use both.",
        },
      ],
    },
    cta: {
      title: "Bring your team into one Eury project",
      subtitle: "Start on Teams or open Collab from Apps after you sign in.",
      note: "Solo on Free or Pro? You can still explore the workspace — upgrade when you need shared projects.",
    },
  },
  euryAiPage: {
    meta: {
      title: "Eury AI — every leading model in one chat workspace",
      description:
        "Chat with GPT, Claude, Gemini, DeepSeek, and Grok in one thread. Switch models mid-conversation, attach files, and keep shared history — on one subscription.",
      keywords: ["Eury AI", "multi-model chat", "AI workspace", "switch AI models", "GPT Claude Gemini"],
    },
    companionCta: "Explore Model Compare",
    companionHref: "/work/model-compare",
    nav: {
      why: "Why Eury AI",
      features: "Features",
      howItWorks: "How it works",
      faq: "FAQ",
      cta: "Get started",
      backToEury: "Eury AI",
    },
    hero: {
      badge: "Eury Workspace · Eury AI",
      headline: "Every leading model",
      headlineLine2: "in one chat,",
      headlineAccent: "on one subscription.",
      subtext:
        "The core Eury workspace: switch between GPT, Claude, Gemini, DeepSeek, and Grok mid-conversation, attach files, and keep one thread-aware history.",
      primaryCta: "Open workspace",
      secondaryCta: "Why Eury AI",
      stats: [
        { value: "50+", label: "models in one workspace" },
        { value: "1", label: "shared chat history" },
        { value: "Auto", label: "best-fit routing" },
      ],
    },
    features: [
      "Switch models mid-conversation without losing context",
      "Shared history across every provider",
      "PDFs, spreadsheets, and images read in-thread",
      "Pins, folders, and search across all chats",
    ],
    featuresSection: {
      label: "Features",
      title: "One thread.",
      titleAccent: "Every model.",
      subtitle:
        "Pick a model per message — or let Auto choose — and keep the conversation, files, and credits in one place.",
      callout: "Want to benchmark first? Try Model Compare, then keep the winner in your main chat.",
    },
    whyChoose: {
      label: "Why Eury AI",
      title: "Stop switching tabs.",
      titleAccent: "Start getting answers.",
      subtitle:
        "Developers, students, and freelancers use Eury AI to stop paying for four tools and copying prompts between them.",
      items: [
        {
          title: "Switch models mid-chat",
          description: "Start with Claude, continue with GPT — the whole thread comes with you.",
          wide: true,
        },
        {
          title: "One shared history",
          description: "Every provider writes to the same conversation store, searchable in one place.",
          wide: true,
        },
        {
          title: "Files in-thread",
          description: "Upload once; every model reads the same PDFs, sheets, and images.",
          wide: false,
        },
        {
          title: "Auto routing",
          description: "Let Eury pick the best-fit model per message when you do not want to choose.",
          wide: false,
        },
        {
          title: "One subscription",
          description: "Plans with local checkout — one bill instead of many.",
          wide: false,
        },
      ],
    },
    howItWorks: {
      label: "How it works",
      title: "Eury AI",
      titleAccent: "step by step.",
      description: "From a blank chat to switching models and reading your files in the same thread.",
      livePreview: "Eury AI",
      stepStatus: ["New chat", "Claude Sonnet selected", "Switched to GPT-4o", "Contract_v3.pdf attached"],
      steps: [
        {
          step: "01",
          title: "Start a chat",
          description: "Open Eury AI and ask anything — or tap a suggestion to begin.",
          features: ["New chat", "Suggestions", "Auto"],
        },
        {
          step: "02",
          title: "Pick a model",
          description: "Open the model picker and choose GPT, Claude, Gemini, DeepSeek, or Grok.",
          features: ["Model picker", "50+ models", "Best fit"],
        },
        {
          step: "03",
          title: "Switch mid-thread",
          description: "Change models whenever you like — the conversation and context stay intact.",
          features: ["Same thread", "Shared history", "No copy-paste"],
        },
        {
          step: "04",
          title: "Bring your files",
          description: "Attach a PDF or sheet; every model reads it from your Library in-thread.",
          features: ["Upload", "Library", "In-thread"],
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Eury AI questions",
      description: "Models, history, files, and how Eury AI fits with the rest of the platform.",
      contact: "Still curious?",
      contactLink: "Contact us",
      items: [
        {
          question: "Which models can I use?",
          answer:
            "GPT, Claude, Gemini, DeepSeek, and Grok families — 50+ models in total, on the same Eury account and credits.",
        },
        {
          question: "Do I lose context when I switch models?",
          answer:
            "No. Messages live in one thread, so the next model sees the same conversation and attachments you already built.",
        },
        {
          question: "Can I use the same account in my editor?",
          answer:
            "Yes. Eury Desktop and the VS Code extension use the same login, credits, and model lineup as the web workspace.",
        },
        {
          question: "How is this different from Model Compare?",
          answer:
            "Eury AI is your everyday thread. Model Compare sends one prompt to several models at once so you can pick the best answer first.",
        },
      ],
    },
    cta: {
      title: "Chat with every leading model today",
      subtitle: "Create a free account and open Eury AI in seconds.",
      note: "Already have an account? Sign in and pick up your last thread.",
    },
  },
  modelComparePage: {
    meta: {
      title: "Model Compare — one prompt, side-by-side answers",
      description:
        "Send one prompt to GPT, Claude, Gemini, and more in parallel columns. See where models agree, keep the best answer, and continue in your main chat.",
      keywords: ["Model Compare", "compare AI models", "side by side AI", "GPT vs Claude", "AI benchmark"],
    },
    companionCta: "Explore Projects & Memory",
    companionHref: "/work/projects-memory",
    nav: {
      why: "Why Compare",
      features: "Features",
      howItWorks: "How it works",
      faq: "FAQ",
      cta: "Get started",
      backToEury: "Eury AI",
    },
    hero: {
      badge: "Eury Workspace · Model Compare",
      headline: "One prompt,",
      headlineLine2: "every model,",
      headlineAccent: "one clear winner.",
      subtext:
        "Ask once and read GPT, Claude, and Gemini side by side. See where they agree, where they differ, and keep the best answer in your main chat.",
      primaryCta: "Try Compare",
      secondaryCta: "Why Model Compare",
      stats: [
        { value: "4", label: "models per prompt" },
        { value: "1", label: "prompt, parallel answers" },
        { value: "Same", label: "credits as chat" },
      ],
    },
    features: [
      "Compare two to four models on one prompt",
      "Parallel columns with agreement signals",
      "Keep the winner and continue in Chat",
      "Great for coding, writing, and research",
    ],
    featuresSection: {
      label: "Features",
      title: "Benchmark in seconds,",
      titleAccent: "commit with confidence.",
      subtitle:
        "Stop guessing which model fits the task. Compare tone, speed, and quality before you commit to a long thread.",
      callout: "Already know your model? Open Eury AI and keep chatting in one thread.",
    },
    whyChoose: {
      label: "Why Model Compare",
      title: "Pick the best answer,",
      titleAccent: "not the first one.",
      subtitle: "Different models shine at different tasks — Compare shows you which one before you invest.",
      items: [
        {
          title: "Side-by-side columns",
          description: "Every model answers the same prompt at once, so differences are obvious.",
          wide: true,
        },
        {
          title: "Agreement at a glance",
          description: "See shared points and where models diverge — flagged for you.",
          wide: true,
        },
        {
          title: "Keep the winner",
          description: "Send the best answer straight into your main Chat and keep going.",
          wide: false,
        },
        {
          title: "Any task",
          description: "Coding, writing, research, translation — compare on the work you actually do.",
          wide: false,
        },
        {
          title: "Same credits",
          description: "Compare uses the same credits and plan as chat — no separate add-on.",
          wide: false,
        },
      ],
    },
    howItWorks: {
      label: "How it works",
      title: "Model Compare",
      titleAccent: "step by step.",
      description: "From a blank compare chat to a winning answer in your main thread.",
      livePreview: "Model Compare",
      stepStatus: ["New compare chat", "3 models selected", "High agreement", "Claude kept as winner"],
      steps: [
        {
          step: "01",
          title: "Open Compare",
          description: "Switch the workspace to Compare mode and start a new compare chat.",
          features: ["Compare mode", "New chat", "Workspace"],
        },
        {
          step: "02",
          title: "Pick your models",
          description: "Choose up to four models and write the one prompt you want answered.",
          features: ["Up to 4", "One prompt", "Any model"],
        },
        {
          step: "03",
          title: "Read side by side",
          description: "Answers stream into parallel columns with an agreement summary underneath.",
          features: ["Parallel", "Agreement", "Differences"],
        },
        {
          step: "04",
          title: "Keep the winner",
          description: "Pick the best answer and continue the conversation in your main Chat.",
          features: ["Winner", "Continue", "Same thread"],
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Model Compare questions",
      description: "Models, credits, and how Compare works with the rest of Eury.",
      contact: "Need help choosing?",
      contactLink: "Contact us",
      items: [
        {
          question: "How many models can I compare?",
          answer: "Up to four models on a single prompt, side by side in parallel columns.",
        },
        {
          question: "Does Compare cost extra?",
          answer: "No. It uses the same credits as chat, so each model run counts like a normal message.",
        },
        {
          question: "Can I keep one answer and keep chatting?",
          answer: "Yes. Pick the winner and continue in your main Chat — the chosen answer comes with you as context.",
        },
        {
          question: "How is this different from switching models in Eury AI?",
          answer:
            "Switching models changes who answers next. Compare asks several models the same thing at once so you can judge them first.",
        },
      ],
    },
    cta: {
      title: "Find the best model for every prompt",
      subtitle: "Open Compare from your workspace and see the difference in seconds.",
      note: "New to Eury? Start free and try Compare on your own prompts.",
    },
  },
  projectMemoryPage: {
    meta: {
      title: "Projects & Memory — organized AI work that remembers",
      description:
        "Group chats by client or course, set standing instructions, and let Eury remember what matters so every new conversation starts informed.",
      keywords: ["AI projects", "AI memory", "standing instructions", "organized AI chats", "Eury Projects"],
    },
    companionCta: "Explore Eury AI",
    companionHref: "/work/eury-ai",
    nav: {
      why: "Why Projects & Memory",
      features: "Features",
      howItWorks: "How it works",
      faq: "FAQ",
      cta: "Get started",
      backToEury: "Eury AI",
    },
    hero: {
      badge: "Eury Workspace · Projects & Memory",
      headline: "Projects that",
      headlineLine2: "remember,",
      headlineAccent: "so every chat starts informed.",
      subtext:
        "Group conversations by users, add standing instructions, and let Eury keep key facts — tone, dates, preferences — across every new chat.",
      primaryCta: "Open Projects",
      secondaryCta: "Why Projects & Memory",
      stats: [
        { value: "∞", label: "chats per project" },
        { value: "Memory", label: "carried across sessions" },
        { value: "1", label: "place for context" },
      ],
    },
    features: [
      "Project folders with pinned chats",
      "Standing instructions applied to every chat",
      "Memories that carry across sessions",
      "Search, export, and share when you need to",
    ],
    featuresSection: {
      label: "Features",
      title: "Context that",
      titleAccent: "follows you.",
      subtitle:
        "Set instructions once and let memory fill in the rest. Every new chat in a project starts with what Eury already knows.",
      callout: "Prefer a single everyday thread? Open Eury AI and switch models as you go.",
    },
    whyChoose: {
      label: "Why Projects & Memory",
      title: "Stop repeating yourself.",
      titleAccent: "Start from context.",
      subtitle:
        "Freelancers, students, and teams keep client and course work organized — without re-explaining every time.",
      items: [
        {
          title: "Project folders",
          description: "One home per client, course, or product — with pinned chats and search.",
          wide: true,
        },
        {
          title: "Standing instructions",
          description: "Tone, rules, and guardrails apply to every chat in the project automatically.",
          wide: true,
        },
        {
          title: "Memory across chats",
          description: "Eury keeps key facts so new conversations do not start from zero.",
          wide: false,
        },
        {
          title: "Search everything",
          description: "Find any chat, file, or memory across your workspace history.",
          wide: false,
        },
        {
          title: "Export & share",
          description: "Take your work with you or share a project when collaboration calls for it.",
          wide: false,
        },
      ],
    },
    howItWorks: {
      label: "How it works",
      title: "Projects & Memory",
      titleAccent: "step by step.",
      description: "From an empty Projects page to chats that already know your context.",
      livePreview: "Projects & Memory",
      stepStatus: ["No projects yet", "Client — Acme", "4 memories saved", "Using 4 memories"],
      steps: [
        {
          step: "01",
          title: "Open Projects",
          description: "Start from the Projects page and create a project with + New project.",
          features: ["Projects", "New project", "Sidebar"],
        },
        {
          step: "02",
          title: "Add instructions",
          description: "Name it, write standing instructions, and turn on memory for the project.",
          features: ["Name", "Instructions", "Memory on"],
        },
        {
          step: "03",
          title: "Let memory build",
          description: "Eury saves key facts from your chats and instructions as editable memories.",
          features: ["Memories", "Editable", "Searchable"],
        },
        {
          step: "04",
          title: "Chat with context",
          description: "Every new chat in the project applies your instructions and memories automatically.",
          features: ["Applied", "New chats", "Any model"],
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Projects & Memory questions",
      description: "Privacy, control, and how projects and memory work together.",
      contact: "Questions about privacy?",
      contactLink: "Contact us",
      items: [
        {
          question: "What does memory remember?",
          answer:
            "Key facts from your chats and instructions — like tone, audience, or dates. You can view, edit, and delete every memory.",
        },
        {
          question: "Can I turn memory off?",
          answer: "Yes. Memory is a per-project toggle, so sensitive work can stay completely stateless.",
        },
        {
          question: "Do instructions apply to every chat?",
          answer: "Yes. Standing instructions are added to every conversation inside the project automatically.",
        },
        {
          question: "Can I share a project with my team?",
          answer:
            "Teams can use Collab for shared projects. Personal projects stay private to your account unless you export or share them.",
        },
      ],
    },
    cta: {
      title: "Give every project a memory",
      subtitle: "Create your first project and let Eury remember the rest.",
      note: "Free to start — organize as many projects as your plan allows.",
    },
  },
  euryCode: {
    meta: {
      title: "Eury Desktop — AI IDE for Modern Development",
      description:
        "A Cursor-like AI code editor with agent mode, inline edits, and every leading model — one affordable subscription with global checkout.",
      keywords: [
        "Eury Desktop",
        "AI code editor",
        "Cursor alternative",
        "AI IDE",
        "agent mode coding",
        "multi-model development",
      ],
    },
    nav: {
      why: "Why Eury Desktop",
      features: "Features",
      howItWorks: "How it works",
      compare: "Compare",
      faq: "FAQ",
      download: "Download",
      backToEury: "Eury AI",
      joinWaitlist: "Join waitlist",
    },
    homeSection: {
      label: "Eury Desktop",
      title: "Agent mode, terminal,",
      titleAccent: "full AI powered Desktop App",
      description:
        "Eury Desktop is a Cursor-class desktop app with multi-model AI, inline edits, and real filesystem access — one subscription and global checkout.",
      bullets: [
        "Agent mode across your repository with reviewable differences",
        "Integrated terminal, git, and extensions on macOS, Windows, and Linux",
        "Switch GPT, Claude, Gemini, and more without leaving the IDE",
        "Same Eury account and credits as the web workspace",
      ],
      exploreCta: "Explore Eury Desktop",
      downloadCta: "Download",
      extensionNote: "Prefer to stay in VS Code?",
      extensionLink: "Explore Eury Extension",
    },
    hero: {
      badge: "Desktop IDE · macOS, Windows & Linux",
      headline: "Every leading model.",
      headlineLine2: "One desktop IDE.",
      headlineAccent: "",
      subtext:
        "Eury Desktop gives you agent mode, inline edits, terminal, and 50+ AI models on your machine — not just chat in a tab. Same Eury plan, credits, and checkout as the web workspace.",
      highlights: ["Agent mode", "Inline edits", "Terminal & git", "One Eury plan"],
      primaryCta: "Download for your device",
      secondaryCta: "Features",
      stats: [
        { value: "50+", label: "AI models" },
        { value: "3", label: "platforms" },
        { value: "1", label: "subscription" },
      ],
    },
    whyChoose: {
      label: "Why Eury Desktop",
      title: "Everything you need to ship code",
      titleAccent: "without the global price tag.",
      subtitle:
        "From solo freelancers to startup teams — Eury Desktop gives you the same AI superpowers as Cursor, with straightforward pricing and one account.",
      items: [
        {
          title: "Cursor-level AI, local pricing",
          description:
            "Agent mode, inline Cmd+K edits, tab completion, and codebase context — the full AI IDE experience at a fraction of global subscription costs.",
          wide: true,
        },
        {
          title: "Simple global billing",
          description:
            "Subscribe with Stripe, PayPal, or Helcim. Transparent pricing — no surprise fees or juggling multiple tool invoices.",
          highlight: "From $4",
          highlightCaption: "per month · all models",
          wide: false,
        },
        {
          title: "Your machine, your workflow",
          description:
            "Full file system access, integrated terminal, git, and extensions — not a browser tab with limited context.",
          wide: false,
        },
        {
          title: "Ship features, not boilerplate",
          description:
            "Let the agent scaffold APIs, write tests, fix bugs, and refactor across files while you review every change.",
          wide: false,
        },
        {
          title: "Familiar VS Code experience",
          description:
            "Keep your extensions, themes, and muscle memory. Switch from VS Code or Cursor in minutes, not days.",
          wide: false,
        },
        {
          title: "Secure by design",
          description:
            "Encrypted connections to your Eury backend. Your code stays on your machine — the AI assists, it does not own your repo.",
          wide: true,
        },
      ],
    },
    modes: {
      label: "AI modes",
      title: "Three ways to work",
      titleAccent: "with your codebase.",
      subtitle: "Pick the right mode for the task — quick questions, structured plans, or full autonomous refactors.",
      footnote: "Switch modes anytime from the sidebar without losing chat context.",
      items: [
        {
          badge: "Ask",
          name: "Ask mode",
          description: "Fast answers grounded in your project files.",
          bullets: [
            "@-mention files, folders, and symbols",
            "Explain legacy code in plain language",
            "Debug errors with full stack trace context",
          ],
        },
        {
          badge: "Plan",
          name: "Plan mode",
          description: "Break big features into reviewable steps before any code changes.",
          bullets: [
            "Architecture proposals before you commit",
            "Step-by-step implementation outlines",
            "Perfect for migrations and new modules",
          ],
        },
        {
          badge: "Agent",
          name: "Agent mode",
          description: "The AI reads, edits, runs commands, and iterates — with your approval.",
          bullets: [
            "Multi-file refactors across the repo",
            "Run tests and fix failures automatically",
            "Accept or reject each diff before applying",
          ],
        },
      ],
    },
    productStories: {
      slides: [
        {
          kicker: "Home",
          title: "Chat with any model",
          tagline: "Ask anything — GPT, Claude, Gemini, and more in one app.",
          body: "The Home tab is your everyday assistant: brainstorm, write, and research with your history saved in the sidebar.",
          tags: ["50+ models", "Saved history", "Images & files"],
          variant: "workspace",
        },
        {
          kicker: "Code",
          title: "Agent, Plan, Ask, Build",
          tagline: "Pick how much the AI is allowed to do.",
          body: "Agent edits your project and asks before risky steps. Plan writes steps without changing files. Ask explains code. Build runs an approved plan.",
          tags: ["Agent", "Plan", "Ask", "Build"],
          variant: "agent",
        },
        {
          kicker: "Settings",
          title: "Your defaults, your routing",
          tagline: "Set your model, reasoning effort, and backend once.",
          body: "Choose Eury compression to save tokens, or Direct Routing to send requests straight to the model. Plus MCP servers, extensions, and memory.",
          tags: ["Default model", "Reasoning effort", "Direct Routing"],
          variant: "models",
        },
      ],
    },
    useCases: {
      label: "Who it's for",
      title: "Built for every kind of",
      titleAccent: "software builder.",
      subtitle:
        "Whether you're learning your first framework or leading a product team, Eury Desktop adapts to how you work.",
      items: [
        {
          title: "Students & learners",
          description:
            "Understand assignments faster, get unstuck on bugs, and learn patterns from real project context — not generic ChatGPT answers.",
          perk: "Affordable for students",
        },
        {
          title: "Freelancers & solo devs",
          description:
            "Deliver client projects faster with agent-assisted scaffolding, tests, and refactors — without paying USD tool subscriptions.",
          perk: "More billable hours",
        },
        {
          title: "Startup engineers",
          description:
            "Move from idea to MVP quickly. Ship auth, APIs, and UI components with AI that understands your entire repo.",
          perk: "Faster iteration",
        },
        {
          title: "Teams & agencies",
          description:
            "Standardize on one AI IDE with shared Eury accounts, consistent models, and predictable local billing for every seat.",
          perk: "Team-ready",
        },
      ],
    },
    models: {
      label: "Models",
      title: "Every leading model",
      titleAccent: "in one IDE.",
      subtitle:
        "Switch between GPT, Claude, Gemini, DeepSeek, and Grok mid-task — no separate subscriptions, no tab juggling.",
      benefits: [
        {
          title: "Pick the best model per task",
          description: "Use Claude for reasoning, GPT for speed, DeepSeek for cost — change models in one click.",
        },
        {
          title: "Always up to date",
          description: "New providers and models are added to Eury — included in your plan without extra fees.",
        },
        {
          title: "One bill, one login",
          description: "Stop paying $20 here and $25 there. Eury Desktop bundles everything you need.",
        },
      ],
      modelStepLabel: "Model",
      layers: [
        {
          name: "GPT",
          provider: "OpenAI",
          tagline: "Speed, drafts, and tab-complete on routine edits.",
        },
        {
          name: "Claude",
          provider: "Anthropic",
          tagline: "Long-context reasoning and careful refactors.",
        },
        {
          name: "Gemini",
          provider: "Google",
          tagline: "Research, docs, and multimodal context.",
        },
        {
          name: "DeepSeek",
          provider: "DeepSeek",
          tagline: "Strong coding value on heavy technical tasks.",
        },
        {
          name: "Grok",
          provider: "xAI",
          tagline: "Fast iteration with a sharp technical tone.",
        },
      ],
    },
    productivity: {
      label: "Productivity",
      title: "Less time on busywork,",
      titleAccent: "more time shipping.",
      subtitle:
        "Developers using AI-native IDEs report dramatic gains on repetitive tasks. Eury Desktop brings that to your desk.",
      callout:
        "Teams report finishing routine features in hours instead of days — with full control over every line the AI suggests.",
      stats: [
        {
          value: "70%",
          label: "less boilerplate writing",
          description: "Scaffold APIs, DTOs, and tests in minutes",
        },
        {
          value: "3x",
          label: "faster debugging",
          description: "AI reads your stack traces and repo context",
        },
        {
          value: "50%",
          label: "fewer context switches",
          description: "Chat, edit, terminal — all in one window",
        },
        {
          value: "10+",
          label: "hours saved weekly",
          description: "For developers on active product teams",
        },
      ],
    },
    value: {
      label: "Value",
      title: "World-class tools at",
      titleAccent: "fair prices.",
      subtitle:
        "Global AI IDEs charge $20–40 USD per month per tool. Eury Desktop bundles models and the desktop IDE in one plan that costs far less.",
      compareGlobal: "Typical AI IDE stack",
      compareGlobalPrice: "$20–40",
      compareEury: "Eury Desktop Pro",
      pricing: {
        title: "Pro plan includes Eury Desktop",
        description: "Desktop IDE + web workspace + every model in one subscription.",
        price: "From $4/mo",
        caption: "Pay with Stripe · PayPal · Helcim",
        includes: [
          "Full Eury Desktop IDE",
          "Agent, Plan, and Ask modes",
          "50+ AI models (GPT, Claude, Gemini, more)",
          "VS Code extensions & themes",
          "Priority support in English & Bangla",
        ],
      },
      points: [
        {
          title: "Predictable billing",
          description:
            "One subscription covers the desktop IDE and web workspace. Your bill stays clear month to month.",
        },
        {
          title: "Included in Eury Pro",
          description: "Already on Eury AI? Eury Desktop access is bundled — one account, one dashboard, one bill.",
        },
        {
          title: "Free to install",
          description:
            "Download the desktop app at no cost. Sign in with your Eury account to unlock AI features on your plan.",
        },
      ],
    },
    trust: {
      label: "Trust & security",
      title: "Your code stays",
      titleAccent: "on your machine.",
      subtitle:
        "Eury Desktop is a desktop app that connects to your Eury backend — not a cloud IDE that uploads your entire repo.",
      statusLabels: ["TLS in transit", "Local filesystem", "No model training"],
      items: [
        {
          title: "Local-first workflow",
          description: "Files live on your disk. The AI reads what you share — you control scope with @-mentions.",
        },
        {
          title: "Encrypted in transit",
          description: "All API traffic between the app and Eury backend uses TLS encryption.",
        },
        {
          title: "No training on your code",
          description: "Your proprietary code is not used to train models without your explicit consent.",
        },
        {
          title: "Human support",
          description: "Billing and product support in English and Bangla — real people, not a ticket black hole.",
        },
      ],
    },
    testimonials: {
      label: "Early feedback",
      title: "Developers are already",
      titleAccent: "making the switch.",
      subtitle: "From freelancers to startup founders — here's what early users say about Eury Desktop.",
      items: [
        {
          quote:
            "I was paying for Cursor every month. Eury Desktop does the same agent workflows for a fraction of the cost. Easy switch for freelancers.",
          name: "Rahim H.",
          role: "Full-stack freelancer",
        },
        {
          quote:
            "The agent mode saved us two days on a NestJS migration. We reviewed every diff, but the bulk of the refactor was done in an afternoon.",
          name: "Sadia K.",
          role: "Backend engineer, startup",
        },
        {
          quote:
            "As a student, I couldn't justify $20/month. Eury Desktop lets me learn React and debug assignments with real codebase context at a price I can afford.",
          name: "Arif M.",
          role: "CS student",
        },
        {
          quote:
            "We moved our small agency to Eury Desktop because every developer gets the same models and one shared bill. Onboarding took one afternoon.",
          name: "Nusrat A.",
          role: "Tech lead, digital agency",
        },
      ],
    },
    download: {
      label: "Download",
      navCta: "Download",
      title: "Install Eury Desktop on",
      titleAccent: "your computer.",
      subtitle:
        "We detect your operating system and recommend the right installer. You can also download builds for other platforms below.",
      version: "Latest release · v{version}",
      detectedLabel: "Recommended for your device",
      otherPlatforms: "All platforms",
      thisDevice: "This device",
      downloadFor: "Download for {platform}",
      downloadShort: "Download",
      viewAll: "View downloads",
      loading: "Loading latest release…",
      unavailable: "Downloads are not configured yet. Join the waitlist to get notified when installers are published.",
      releaseNotes: "What's new",
      platforms: {
        darwin: "macOS",
        win32: "Windows",
        linux: "Ubuntu / Linux",
      },
      fileTypes: {
        darwin: "Apple Silicon & Intel · .dmg",
        win32: "Windows 10+ · .msi or .exe",
        linux: "Ubuntu 22.04+ · .deb",
      },
      install: {
        darwin: "Open the .dmg, drag Eury Desktop to Applications, then launch from your dock.",
        win32: "Run the installer and follow the setup wizard.",
        linux: "Install with: sudo apt install ./Eury-Code-{version}.deb",
      },
      requirements: {
        title: "System requirements",
        items: [
          "macOS 12+ (Apple Silicon or Intel)",
          "Windows 10 or later (64-bit)",
          "Ubuntu 22.04+ or compatible Debian-based Linux",
          "Internet connection to reach your Eury backend",
        ],
      },
    },
    features: {
      label: "Features",
      title: "Every tool a modern developer",
      titleAccent: "expects — built in.",
      items: [
        {
          title: "AI Agent mode",
          description:
            "Autonomous multi-file edits with terminal access. The agent plans, implements, runs tests, and fixes errors — you approve every change.",
        },
        {
          title: "Inline edit (Cmd+K)",
          description:
            "Highlight code, describe the change, preview the diff inline. Accept, tweak, or reject — the fastest way to refactor without breaking flow.",
        },
        {
          title: "Codebase context",
          description:
            "@-mention files, symbols, and folders so every answer is grounded in your actual project — not hallucinated APIs.",
        },
        {
          title: "Tab completion",
          description:
            "Copilot-style ghost text as you type. Powered by your choice of model — fast suggestions that match your coding style.",
        },
        {
          title: "VS Code compatible",
          description:
            "Install your favorite extensions, themes, and keybindings. If it works in VS Code, it works in Eury Desktop.",
        },
        {
          title: "Integrated terminal & git",
          description:
            "Run builds, tests, and git commands without leaving the IDE. The agent can use the terminal too — with your permission.",
        },
        {
          title: "Plan & Ask modes",
          description:
            "Get architecture advice before coding, or quick answers mid-debug. Switch modes without losing conversation history.",
        },
        {
          title: "Global checkout",
          description:
            "Subscribe with Stripe, PayPal, or Helcim. Secure billing with the payment methods you already use.",
        },
        {
          title: "Cross-platform desktop",
          description:
            "Native installers for macOS, Windows, and Ubuntu. One app, three platforms — same AI experience everywhere.",
        },
      ],
    },
    howItWorks: {
      label: "How it works",
      title: "From prompt to merged code",
      description:
        "Open a repo, instruct the agent, review diffs, and ship — the same loop every team knows, with AI in the loop.",
      livePreview: "Live in the IDE",
      steps: [
        {
          step: "01",
          title: "Open your project",
          description: "Pick a folder in the Code tab. Eury Desktop indexes it so answers use your real files.",
          features: ["Local folder", "Project history", "@file context"],
        },
        {
          step: "02",
          title: "Ask or instruct",
          description: "Choose Ask, Plan, or Agent. Plan writes the steps first, so nothing changes until you approve.",
          features: ["Ask", "Plan", "Agent"],
        },
        {
          step: "03",
          title: "Review & apply",
          description: "See every changed file as a diff. Accept, reject, or ask for another pass.",
          features: ["File diffs", "Accept / reject", "Iterate"],
        },
        {
          step: "04",
          title: "Ship with confidence",
          description: "Run tests and git in the built-in terminal, then push when everything is green.",
          features: ["Terminal", "pnpm / git", "Your machine"],
        },
      ],
    },
    comparison: {
      label: "Compare",
      title: "How Eury Desktop stacks up against",
      titleAccent: "Cursor & Claude Code.",
      subtitle:
        "Same AI-native coding experience — without single-model lock-in or paying for multiple IDE subscriptions.",
      columns: {
        feature: "Feature",
        cursor: "Cursor",
        claudeCode: "Claude Code",
        us: "Eury Desktop",
      },
      rows: [
        { label: "Monthly price", cursor: "USD 20+", claudeCode: "USD 20+ (Pro)", us: "From $4" },
        {
          label: "Payment methods",
          cursor: "International card",
          claudeCode: "International card",
          us: "Stripe, PayPal, Helcim",
        },
        {
          label: "AI models",
          cursor: "Few per plan",
          claudeCode: "Claude only",
          us: "50+ in one subscription",
        },
        { label: "Agent mode", cursor: "Yes", claudeCode: "Yes", us: "Yes" },
        { label: "Inline Cmd+K edits", cursor: "Yes", claudeCode: "Limited", us: "Yes" },
        { label: "VS Code extensions", cursor: "Partial", claudeCode: "Extension-based", us: "Full compatibility" },
        { label: "Plan & Ask modes", cursor: "Limited", claudeCode: "Limited", us: "Built-in" },
        { label: "Desktop IDE (macOS/Win/Linux)", cursor: "Yes", claudeCode: "Terminal + ext.", us: "Yes" },
        { label: "Multilingual support", cursor: "Limited", claudeCode: "Limited", us: "English & Bangla" },
        { label: "Multi-model in one plan", cursor: "Limited", claudeCode: "No", us: "Yes" },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Common questions",
      description: "Quick answers about models, payments, privacy, and plans.",
      contact: "Didn't find what you need?",
      contactLink: "Download for your device",
      items: [
        {
          question: "What is Eury Desktop?",
          answer:
            "Eury Desktop is a desktop AI IDE — a VS Code-based editor with built-in chat, agent mode, plan mode, ask mode, inline edits, and tab completion. It's powered by the same AI models as Eury AI, running on your machine with full file system access.",
        },
        {
          question: "How is it different from Cursor or Claude Code?",
          answer:
            "Eury Desktop offers the same core AI IDE features — agent mode, inline edits, codebase context — with global checkout and multiple AI models (GPT, Claude, Gemini, and more) in one subscription. Unlike Claude Code, you're not locked to a single provider.",
        },
        {
          question: "How do I download and install it?",
          answer:
            "Download the installer for your platform (macOS .dmg, Windows .msi or .exe, or Ubuntu .deb) from this page. Install it, launch Eury Desktop, and sign in with your Eury account to start coding with AI.",
        },
        {
          question: "Is it included in my Eury AI plan?",
          answer:
            "Eury Desktop is included in Pro and Business plans. Free-tier users can try limited features in the web coding workspace. Desktop agent mode requires an active subscription.",
        },
        {
          question: "Will my VS Code extensions work?",
          answer:
            "Yes. Eury Desktop is built on the VS Code open-source core, so most extensions, themes, and keybindings work out of the box. Import your existing VS Code settings on first launch.",
        },
        {
          question: "Is my code sent to the cloud?",
          answer:
            "Your files stay on your local machine. When you use AI features, relevant code context is sent to the Eury backend over encrypted connections — you control what's included via @-mentions. Your code is not used to train models.",
        },
        {
          question: "Which operating systems are supported?",
          answer:
            "macOS 12+ (Apple Silicon and Intel), Windows 10+ (64-bit), and Ubuntu 22.04+ or compatible Debian-based Linux. Download the matching installer from the download section above.",
        },
        {
          question: "How is this different from the web coding chat?",
          answer:
            "The web workspace is great for quick questions. Eury Desktop is a full desktop IDE with file system access, integrated terminal, agent tools, git, and inline editing — like having Cursor on your machine, connected to Eury's models.",
        },
      ],
    },
    cta: {
      title: "Start shipping faster today",
      subtitle:
        "Join developers worldwide using Eury Desktop. Download free, sign in, and let AI handle the boilerplate while you focus on what matters.",
      button: "Download Eury Desktop",
      note: "Free to install · macOS, Windows & Ubuntu · Requires Eury account",
    },
    preview: {
      agent: "Agent",
      thinking: "Refactoring auth module…",
      userMessage: "Add JWT refresh token support",
      agentReply: "I'll update auth.service.ts and add a refresh endpoint.",
      files: ["src/auth", "auth.service.ts", "auth.controller.ts", "package.json"],
      terminal: "$ pnpm test auth",
    },
    desktopAppPreview: {
      topTabs: [
        { id: "home", label: "Home", active: false },
        { id: "code", label: "Code", active: true },
        { id: "direct", label: "Direct Routing", active: false },
      ],
      projectHistory: "Project history",
      projectFolder: "Eury Test",
      chats: [
        { id: "hi", label: "hi", active: true },
        { id: "portfolio", label: "create a portfolio for me", active: false },
      ],
      userMessage: "hi",
      thinking: "Thought for 7.5s",
      assistantReply: "Hi! How can I help you with your project today?",
      metaModel: "GPT-4.1",
      metaDate: "Aug 29, 2026",
      composerPlaceholder: "",
      agentMode: "Agent",
      model: "Gemini 3.7 Flash",
    },
  },
  dashboard: {
    sidebar: {
      newChat: "New chat",
      newCompareChat: "New compare",
      pinned: "Pinned",
      projects: "Projects",
    },
  },
  ui: {
    dashboard: "Dashboard",
    login: "Log in",
    logout: "Log out",
    startFree: "Start Free",
    getStart: "Get Start",
    toggleMenu: "Toggle menu",
    workspace: "Workspace",
    message: "Message",
    modelsCount: "models",
    oneWorkspace: "one workspace",
    capabilities: {
      chat: "Chat",
      code: "Code",
      documents: "Documents",
    },
    footer: {
      taglineSuffix: "One subscription for every leading AI model.",
      explore: "On this page",
      product: "Product",
      account: "Account",
      company: "Company",
      aboutUs: "About Us",
      euryCode: "Eury Desktop",
      euryExtension: "Eury Extension",
      downloadEuryDesktop: "Download Eury Desktop",
      viewPricing: "View Pricing",
      compare: "Compare",
      contactUs: "Contact Us",
      website: "hub.eury.ai",
      ourCharter: "Our Charter",
      careers: "Careers",
      blog: "Blog",
      press: "Press",
      security: "Security",
      helpCenter: "Help Center",
      support: "Support",
      sales: "Sales",
      partnerships: "Partnerships",
      documentation: "Documentation",
      allModels: "All models",
      acceptableUse: "Acceptable Use",
      legal: "Terms & Policies",
      contact: "Contact",
      aiModels: "AI Models",
      modelsIncluded: "Models included",
      providers: "Providers",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      cookies: "Cookie Policy",
      cookieSettings: "Cookie settings",
      refund: "Refund Policy",
      billing: "Billing & refunds",
      rights: "All rights reserved.",
      madeFor: "Made for You",
      phone: "xxxxx",
      login: "Log in",
    },
    contactForm: {
      name: "Your name",
      email: "Email address",
      phone: "Phone (optional)",
      interest: "I'm interested in...",
      interestFree: "Starting free",
      interestPro: "Pro plan",
      interestBusiness: "Business / teams",
      interestSupport: "Support",
      message: "Tell us how you plan to use {name} (optional)",
      submit: "Create free account",
      termsPrefix: "By signing up, you agree to our",
      terms: "Terms",
      and: "and",
      privacy: "Privacy Policy",
      basedIn: "Based in",
      emailLabel: "Email",
      paymentsAccepted: "Payments accepted",
      paymentsList: "Stripe, PayPal, Helcim",
    },
    language: {
      en: "English",
      bn: "বাংলা",
    },
    checkout: {
      title: "Checkout",
      subtitle: "Complete your subscription with a secure payment method.",
      planSummary: "Plan summary",
      selectPlan: "Choose a plan",
      currentPlan: "Current",
      perMonth: "/ month",
      perYear: "/ year",
      perUserPerMonth: "/user/month",
      perUserPerYear: "/user/year",
      custom: "Custom",
      freePrice: "Free",
      mostPopular: "Most Popular",
      planSelected: "Selected",
      planSelectHint: "Select this plan",
      continueToPayment: "Continue to payment",
      mobileLabel: "Phone number",
      mobilePlaceholder: "+1 555 000 0000",
      pinLabel: "Verification code",
      pinPlaceholder: "Enter code if prompted",
      confirmPay: "Confirm payment",
      payWithStripe: "Pay with Stripe",
      processing: "Processing payment…",
      processingHint: "Connecting to {method}. Please don't close this window.",
      successTitle: "Payment successful!",
      successSubtitle: "Your {plan} plan is now active.",
      transactionId: "Transaction ID",
      paidWith: "Paid with",
      continueDashboard: "Go to dashboard",
      back: "Back",
      invalidMobile: "Enter a valid phone number.",
      invalidPin: "Enter the verification code from your payment provider.",
      freeActivate: "Activate free plan",
      freeSuccess: "Your free plan is ready.",
      contactSales: "Contact sales",
      teamHeading: "Tell us about your team",
      teamNote: "Team includes shared seats, organization knowledge files, and shared AI context.",
      redirectingToStripe: "You'll be redirected to Stripe to complete payment securely.",
      paymentCancelled: "Payment cancelled. You can try again whenever you're ready.",
      organizationNameLabel: "Team name",
      organizationNamePlaceholder: "Acme team",
      seatTypeLabel: "Seat Type",
      seatTypeHint:
        "This sets the tier for all {count} seats you're buying. Once your team is set up, you can choose which teammates use the Premium multiplier from Organization Settings → Members.",
      seatTypeStandard: "Standard",
      seatTypePremium: "Premium",
      seatTypePremiumBadge: "{multiplier}x Usage",
      billingPreferenceLabel: "Billing Preference",
      billingYearly: "Yearly",
      billingMonthly: "Monthly",
      billingSaveBadge: "Save {percent}%",
      shareAnalyticsLabel: "Share Eury Analytics",
      shareAnalyticsDesc: "My team's data may be used to improve Eury for all users.",
      dueTodayLabel: "Due today",
      paymentMethod: "Payment method",
      seatsLabel: "Seats",
      seatsPriceBreakdown: "{count} seats × {price}",
      seatsMinHint: "Team plans include a minimum of {count} seats.",
      seatsDecrease: "Decrease seats",
      seatsIncrease: "Increase seats",
      steps: {
        review: "Review",
        confirm: "Confirm",
        done: "Done",
      },
      couponLabel: "Coupon code",
      couponPlaceholder: "Enter code",
      couponApply: "Apply",
      couponApplying: "Checking…",
      couponApplied: "Coupon applied",
      couponInvalid: "This coupon code is not valid.",
      couponSavings: "You save {amount}",
    },
    adjustTeamSeats: {
      title: "Manage seats",
      subtitle: "Change how many seats your team has.",
      currentNote: "Currently: {count} seats, {tier} tier.",
      minSeatsHint: "Can't go below {count} — your team currently has that many active members.",
      proratedRefundLabel: "Prorated credit",
      confirm: "Update seats",
      saving: "Updating…",
      saveFailed: "Couldn't update your seats. Please try again.",
    },
    creditPackCheckout: {
      title: "Buy AI credit",
      subtitle: "Top up your account with extra AI usage credit — $1 buys $1.00 of credit.",
      selectPack: "Choose an amount",
      creditGranted: "AI credit",
      successSubtitle: "{amount} of AI credit has been added to your account.",
    },
    changePlan: {
      title: "Adjust your plan",
      subtitle: "Switch to a different plan.",
      currentPlanLabel: "Current plan",
      upgradeNote:
        "Upgrading takes effect immediately. You pay the prorated difference for the rest of this billing period now; your next renewal is the full new plan price.",
      downgradeNote:
        "No payment today. Downgrading takes effect at the end of your current billing period, on {date}. You'll keep your current plan until then.",
      proratedCredit: "Credit for unused time on your current plan: {amount}",
      dueTodayProrated: "Due today (prorated)",
      noPaymentDue: "No payment due today",
      renewsAt: "Then {price} on {date}",
      confirmButton: "Confirm change",
      cancelPendingButton: "Keep current plan",
      pendingBanner: "Downgrading to {plan} on {date}",
      changeApplied: "Your plan has been updated.",
      changeScheduled: "Your downgrade to {plan} is scheduled for {date}.",
      pendingCancelled: "Scheduled downgrade cancelled.",
      monthlyToggle: "Monthly",
      annualToggle: "Annual",
      annualSavingsBadge: "Save {percent}% when billed annually",
      yourCurrentPlanButton: "Your current plan",
      downgradeButton: "Downgrade",
      choosePlanButton: "Choose plan",
      getTeamButton: "Get Team",
      alreadyOnTeamTitle: "You're already on Teams",
      alreadyOnTeamSubtitle:
        "Change seat count or Standard vs Premium in Settings. To move to Pro or another personal plan, select it above.",
      manageSeatsFromCheckout: "Manage seats",
      freeLabel: "Free",
      perMonthShort: "/mo.",
      perUserPerMonthShort: "/user/mo.",
      enterpriseFooter: "Need more capabilities for your business?",
      enterpriseLearnMore: "Learn more about our Enterprise plans —",
    },
  },
};

export type Messages = typeof en;

export default en;
