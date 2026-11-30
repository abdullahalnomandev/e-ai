import type { DeepPartial, Messages } from "@/locales/types";
import { blogPosts } from "@/locales/en/blog-posts";
import { localizeBlogPostsForBn } from "./blog-posts";
import { legalPoliciesBn } from "./legal-pages-policies";
import { featuresPageBn } from "./features-page";

const comparison = {
  title: "একাধিক AI সাবস্ক্রিপশনের জন্য পেমেন্ট বন্ধ করুন।",
  titleAccent: "সব কিছু",
  titleAccentLine2: "এক ওয়ার্কস্পেসে পান।",
  subtitle:
    "একাধিক AI টুলের জন্য কেন পেমেন্ট করবেন, যখন এক জায়গায় ৫০+ AI মডেল পেতে পারেন? Eury আপনার পছন্দের AI মডেলগুলো এক সাশ্রয়ী ওয়ার্কস্পেসে নিয়ে আসে — টাকা বাঁচান, স্মার্টভাবে কাজ করুন, বেশি করুন।",
  columns: {
    feature: "ফিচার",
    them: "আলাদা AI টুল",
    themShort: "তারা",
  },
  rows: [
    { label: "মাসিক খরচ", them: "৳৬,০০০–৮,০০০+", us: "৳১৪৯ থেকে শুরু" },
    {
      label: "AI প্রোভাইডার",
      them: "প্রতি প্রোভাইডারের জন্য আলাদা সাবস্ক্রিপশন",
      us: "এক জায়গায় ৫০+ AI মডেল",
    },
    { label: "পেমেন্ট অপশন", them: "আন্তর্জাতিক পেমেন্ট পদ্ধতি", us: "সুবিধাজনক স্থানীয় পেমেন্ট অপশন" },
    { label: "চ্যাট ইতিহাস", them: "বিভিন্ন অ্যাপে ছড়িয়ে", us: "একীভূত চ্যাট ইতিহাস" },
    { label: "মডেল বদল", them: "বিভিন্ন প্ল্যাটফর্মের মধ্যে বদল", us: "এক ক্লিকে মডেল বদল" },
    { label: "মূল্য নির্ধারণ", them: "স্ট্যান্ডার্ড গ্লোবাল মূল্য", us: "সাশ্রয়ী, স্থানীয়-কেন্দ্রিক মূল্য" },
    { label: "ব্যবহারকারীর অভিজ্ঞতা", them: "একাধিক অ্যাপ ও অ্যাকাউন্ট", us: "একটি একীভূত ওয়ার্কস্পেস" },
  ],
};

const bn: DeepPartial<Messages> = {
  site: {
    name: "Eury AI",
    tagline: "আধুনিক দলের জন্য AI ওয়ার্কস্পেস",
    description:
      "GPT, Claude, Gemini, DeepSeek, Grok এবং আরও অনেক কিছুর জন্য একটি সাশ্রয়ী সাবস্ক্রিপশন — স্থানীয় পেমেন্ট দিয়ে পেমেন্ট।",
    email: "info@hub.eury.ai",
    location: "",
    seoKeywords: [
      "AI workspace",
      "মাল্টি মডেল AI",
      "ChatGPT বিকল্প",
      "Claude Gemini GPT",
      "AI সাবস্ক্রিপশন",
      "Eury AI",
    ],
  },
  navLinks: [
    { label: "ফিচার", href: "#features" },
    { label: "প্রোভাইডার", href: "#models" },
    { label: "মূল্য", href: "#pricing" },
    { label: "তুলনা", href: "/compare" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    badge: "সব leading মডেল · স্থানীয় পেমেন্ট গ্রহণযোগ্য",
    headline: "একটি সাবস্ক্রিপশন।",
    headlineLine2: "সব প্রধান",
    headlineAccent: "AI মডেল।",
    subtext:
      "এক ওয়ার্কস্পেসে প্রধান AI মডেল — GPT, Claude, Gemini, DeepSeek ও আরও; চ্যাট, কোড ও নথি, কনটেক্সট হারিয়ে না।\n\nএকটি ওয়ার্কস্পেস। একাধিক AI মডেল। অসীম সম্ভাবনা।",
    primaryCta: "চলুন শুরু করি",
    desktopDownloadCta: "ডেস্কটপ ডাউনলোড",
    extensionDownloadCta: "এক্সটেনশন ডাউনলোড",
    secondaryCta: "মূল্য দেখুন",
  },
  aiModels: ["GPT", "Claude", "Gemini", "DeepSeek", "Grok"],
  stats: [
    { value: "৫+", label: "এক ওয়ার্কস্পেসে AI মডেল" },
    { value: "৯৯・৯%", label: "প্ল্যাটফর্ম আপটাইম" },
    { value: "<২s", label: "গড় রেসপন্স সময়" },
  ],
  problems: [
    {
      step: "০১",
      title: "অনেক সাবস্ক্রিপশন",
      panelLabel: "অনেক সাবস্ক্রিপশন",
      description: "ChatGPT Plus, Claude Pro ও Gemini Advanced প্রতিটি ৳২,০০০+/মাস সমতুল্য — দ্রুত খরচ বাড়ে।",
    },
    {
      step: "০২",
      title: "চ্যাট ও কোড আলাদা",
      panelLabel: "চ্যাট বনাম IDE",
      description: "ব্রাউজার চ্যাট ও আলাদা IDE মানে ফাইল আবার আপলোড ও কনটেক্সট বোঝানো।",
    },
    {
      step: "০৩",
      title: "মডেল বেছে নেওয়ার অনিশ্চয়তা",
      panelLabel: "Model Compare",
      description: "এক মডেল বেছে আশা করেন সঠিক হবে — পাশাপাশি তুলনা নেই।",
    },
    {
      step: "০৪",
      title: "এক Eury workspace",
      panelLabel: "Eury AI workspace",
      description: "মাল্টি-মডেল চ্যাট, Model Compare, Projects & Memory ও Eury Desktop — এক অ্যাকাউন্ট, এক ক্রেডিট।",
    },
  ],
  whyChooseUs: [
    {
      title: "একটি সাবস্ক্রিপশন",
      description: "আলাদা আলাদা পেমেন্টের বদলে একাধিক AI প্রোভাইডার",
    },
    {
      title: "সাশ্রয়ী মূল্য",
      description: "শিক্ষার্থী, ফ্রিল্যান্সার ও টিমের জন্য প্ল্যান — সারা বিশ্বে",
    },
    {
      title: "স্থানীয় পেমেন্ট",
      description: "স্থানীয় পেমেন্ট — আন্তর্জাতিক কার্ড লাগবে না",
    },
    {
      title: "প্রিমিয়াম ইন্টারফেস",
      description: "বিশ্বমানের AI প্রোডাক্টের মতো আধুনিক ওয়ার্কস্পেস",
    },
    {
      title: "দ্রুত পারফরম্যান্স",
      description: "দৈনন্দিন কাজের জন্য কম লেটেন্সি রেসপন্স",
    },
    {
      title: "একীভূত ইতিহাস",
      description: "মডেল জুড়ে একটি চ্যাট ইতিহাস — যেখানে থেমেছিলেন সেখান থেকে",
    },
    {
      title: "ভবিষ্যৎ-প্রস্তুত",
      description: "সময়ের সাথে নতুন মডেল যোগ — আপনার প্ল্যানে অন্তর্ভুক্ত",
    },
    {
      title: "আপনার জন্য তৈরি",
      description: "ডেভেলপার, শিক্ষার্থী, ক্রিয়েটর ও ব্যবসার জন্য ডিজাইন",
    },
  ],
  features: [
    {
      title: "AI চ্যাট",
      description: "এক সুন্দর ইন্টারফেস থেকে যেকোনো leading মডেলের সাথে কথা বলুন",
    },
    {
      title: "AI কোডিং সহায়ক",
      description: "ভাষা ও ফ্রেমওয়ার্ক জুড়ে কোড তৈরি, ব্যাখ্যা ও রিফ্যাক্টর",
    },
    {
      title: "ডকুমেন্ট চ্যাট",
      description: "PDF আপলোড করে প্রশ্ন করুন — আপনার ফাইল থেকে উত্তর পান",
    },
    {
      title: "Excel বিশ্লেষণ",
      description: "স্প্রেডশিট বিশ্লেষণ, ইনসাইট ও ডেটা টাস্ক অটোমেশন",
    },
    {
      title: "ইমেজ বোঝা",
      description: "ছবি আপলোড করে বর্ণনা, বিশ্লেষণ ও creative আইডিয়া পান",
    },
    {
      title: "ওয়েব সার্চ",
      description: "AI-চালিত সার্চ ও cited, আপ-টু-ডেট উত্তর দিয়ে গবেষণা",
    },
    {
      title: "প্রম্পট লাইব্রেরি",
      description: "প্রজেক্ট ও মডেল জুড়ে সেরা প্রম্পট সংরক্ষণ ও পুনঃব্যবহার",
    },
    {
      title: "ফাইল আপলোড",
      description: "ডকুমেন্ট, কোড ও ডেটা তৎক্ষণাৎ ওয়ার্কস্পেসে আনুন",
    },
    {
      title: "কথোপকথন এক্সপোর্ট",
      description: "প্রয়োজন হলে চ্যাট ডাউনলোড ও শেয়ার করুন",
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
      description: "বহুমুখী reasoning, লেখা ও কোডিং — দৈনন্দিন কাজ ও creative কাজের জন্য আদর্শ।",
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
      description: "দীর্ঘ-কনটেক্সট বিশ্লেষণ, চিন্তাশীল লেখা ও জটিল কাজের careful reasoning।",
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
      description: "গবেষণা, ডকুমেন্ট ও দ্রুত general-purpose কাজের multimodal intelligence।",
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
      description: "সাধারণ খরচের একটি ভগ্নাংশে শক্তিশালী কোডিং ও technical problem-solving।",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    },
    {
      name: "Grok",
      provider: "xAI",
      modelNames: ["Grok 4.7", "Grok 4.6", "Grok 4.5", "Grok 4.20", "Grok 4.1", "Grok 4"],
      description: "দ্রুত উত্তর, brainstorming ও exploration-এর real-time aware সহায়ক।",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    },
    {
      name: "৫০+ মডেল",
      provider: "ভবিষ্যৎ মডেল",
      modelNames: ["GPT", "Claude", "Gemini", "DeepSeek", "Grok", "Llama", "Mistral", "Qwen"],
      description:
        "OpenAI, Anthropic, Google, DeepSeek, xAI সহ ৫০টিরও বেশি মডেল — নতুন মডেল নিয়মিত যোগ হয়, এক সাবস্ক্রিপশনে সব।",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    },
  ],
  pricingPlans: [
    {
      id: "free",
      name: "ফ্রি",
      description: "Eury চেষ্টা করুন ও মূল AI ক্ষমতা অন্বেষণ করুন",
      features: ["বেস মডেল অ্যাক্সেস", "বেসিক চ্যাট ইতিহাস"],
      cta: "বিনামূল্যে শুরু",
      highlighted: false,
    },
    {
      id: "student",
      name: "Student",
      description: "স্কুল, কলেজ, বিশ্ববিদ্যালয়ের শিক্ষার্থী ও beginner-দের জন্য",
      features: ["GPT, Claude, Gemini, DeepSeek ও Grok", "ডকুমেন্ট ও Excel বিশ্লেষণ", "ইমেজ বোঝা", "ওয়েব সার্চ"],
      cta: "Student নিন",
      highlighted: false,
    },
    {
      id: "standard",
      name: "Standard",
      description: "ফ্রিল্যান্সার ও solo professional-দের দৈনন্দিন কাজের জন্য",
      features: [
        "Student-এ সব কিছু",
        "বেশি মাসিক AI credit",
        "সব premium মডেল অন্তর্ভুক্ত",
        "ওয়েব সার্চ ও ফাইল আপলোড",
      ],
      cta: "Standard নিন",
      highlighted: false,
    },
    {
      id: "pro",
      name: "Pro",
      description: "ভারী একক কাজের জন্য বেশি usage ও দ্রুত limit",
      features: ["Standard-এ সব কিছু", "Priority model routing", "উন্নত এক্সপোর্ট", "বড় ফাইল ও workflow"],
      cta: "Pro নিন",
      highlighted: true,
    },
    {
      id: "ultra",
      name: "Ultra",
      description: "টিম বিলিংয়ের আগে সর্বোচ্চ ব্যক্তিগত limit",
      features: ["Pro-তে সব কিছু", "সর্বোচ্চ ব্যক্তিগত AI credit", "দ্রুততম priority queue"],
      cta: "Ultra নিন",
      highlighted: false,
    },
    {
      id: "teams",
      name: "Business",
      description: "এজেন্সি, স্টার্টআপ ও অর্গানাইজেশনের জন্য",
      features: [
        "Ultra-তে সব কিছু",
        "টিম collaboration",
        "অর্গানাইজেশন নলেজ ফাইল",
        "প্রতি সিট বিলিং",
        "Priority সাপোর্ট",
      ],
      cta: "Business নিন",
      highlighted: true,
    },
  ],
  comparison,
  howItWorks: {
    label: "কিভাবে কাজ করে",
    title: "চালু হতে",
    titleAccent: "এক মিনিটের কম",
    description: "ক্রেডিট কার্ড লাগবে না। জটিল সেটআপ নেই। সাইন আপ করুন এবং বিশ্বের সেরা AI মডেল দিয়ে কাজ শুরু করুন।",
    steps: [
      {
        step: "০১",
        title: "বিনামূল্যে অ্যাকাউন্ট তৈরি করুন",
        description: "ইমেইল দিয়ে সেকেন্ডে সাইন আপ। পরে স্থানীয় পেমেন্ট দিয়ে পেমেন্ট — আন্তর্জাতিক কার্ড লাগবে না।",
      },
      {
        step: "০২",
        title: "যেকোনো AI মডেল বেছে নিন",
        description: "GPT, Claude, Gemini, DeepSeek বা Grok — যেকোনো সময়, কথোপকথনের মাঝেও পরিবর্তন করুন।",
      },
      {
        step: "০৩",
        title: "সীমাহীনভাবে তৈরি করুন",
        description: "চ্যাট, কোড, ফাইল বিশ্লেষণ, গবেষণা ও লেখা — সব এক সুন্দর, একীভূত ওয়ার্কস্পেস থেকে।",
      },
    ],
  },
  demoChats: [
    {
      model: "GPT",
      color: "#a34054",
      prompt: "আমাদের নতুন AI অ্যাপের জন্য একটি punchy launch tweet লিখুন।",
      response:
        "🚀 Eury-র সাথে পরিচিত হোন — প্রতিটি leading AI মডেল, একটি সাবস্ক্রিপশন, সবার জন্য তৈরি। GPT, Claude ও Gemini দিয়ে চ্যাট, কোড ও create করুন। স্থানীয় পেমেন্ট দিয়ে পেমেন্ট। আপনার AI ওয়ার্কস্পেস upgrade পেল। ✨",
    },
    {
      model: "Claude",
      color: "#ff7247",
      prompt: "এই ১৮-পৃষ্ঠার চুক্তি ৩টি মূল পয়েন্টে summarize করুন।",
      response:
        "এখানে essentials: ১) মেয়াদ ২৪ মাস auto-renewal সহ। ২) যেকোনো পক্ষ ৩০ দিনের notice-এ exit করতে পারে। ৩) Liability ১২ মাসের fees-এ capped। risky clause flag করতে চান?",
    },
    {
      model: "Gemini",
      color: "#38bdf8",
      prompt: "student budget-এ ৩ দিনের Cox's Bazar trip plan করুন।",
      response:
        "দিন ১: Laboni Beach-এ sunset + street food। দিন ২: Himchari waterfall ও Inani Beach→ দিন ৩: boat-এ Maheshkhali। guesthouse-এ থাকুন (~৳৮০০/রাত) সাশ্রয়ী রাখতে!",
    },
    {
      model: "DeepSeek",
      color: "#a78bfa",
      prompt: "এই loop দ্রুত ও cleaner করতে refactor করুন।",
      response:
        "nested loop-এর বদলে hash map ব্যবহার করুন — O(n²) থেকে O(n)-এ নামে। readability-র জন্য list comprehension-ও ব্যবহার করেছি। প্রতিটি পরিবর্তন ব্যাখ্যা সহ optimized version এখানে।",
    },
    {
      model: "Grok",
      color: "#f472b6",
      prompt: "এই সপ্তাহে AI-তে কী trending?",
      response:
        "বড় সপ্তাহ: নতুন open-weight মডেল frontier labs-এর gap কমাচ্ছে, on-device AI বাস্তব হচ্ছে, agentic tools সর্বত্র। কোনোটিতে deeper dive চান?",
    },
  ],
  useCases: {
    label: "কার জন্য",
    title: "আপনি যেভাবে কাজ করেন",
    titleAccent: "তার জন্য তৈরি",
    description: "পড়াশোনা, কোড shipping, content তৈরি বা টিম চালানো — Eury আপনার সাথে মানিয়ে নেয়।",
    items: [
      {
        title: "শিক্ষার্থী",
        description: "দ্রুত গবেষণা, কঠিন বিষয় বোঝা ও assignment-এ সফল — student life-এর budget-এ।",
        perk: "৳১৪৯/মাস থেকে",
      },
      {
        title: "ডেভেলপার",
        description: "সেরা মডেল জুড়ে কোড generate, debug ও refactor — টুল পরিবর্তন ছাড়াই।",
        perk: "৫+ মডেল",
      },
      {
        title: "ক্রিয়েটর ও ফ্রিল্যান্সার",
        description: "লেখা, brainstorming ও client-winning content — এক দ্রুত ওয়ার্কস্পেস থেকে।",
        perk: "অসীম আইডিয়া",
      },
      {
        title: "ব্যবসা ও টিম",
        description: "পুরো টিমকে সাশ্রয়ী, একীভূত AI access দিন এবং productivity বাড়তে দেখুন।",
        perk: "আপনার সাথে scale",
      },
    ],
  },
  savings: {
    label: "মূল্যের জন্য",
    title: "চারটি সাবস্ক্রিপশনের AI।",
    titleAccent: "এক ছোট দাম।",
    description:
      "ChatGPT Plus, Claude Pro ও Gemini Advanced আলাদা আলাদা wallet drain করে। Eury সব leading মডেল একটি প্ল্যানে — বেশি পান, অনেক কম দামে।",
    oldWay: {
      heading: "প্রতিটি টুলের জন্য পেমেন্ট",
      items: [
        { name: "ChatGPT Plus", price: "৳২,৪০০/মাস" },
        { name: "Claude Pro", price: "৳২,৪০০/মাস" },
        { name: "Gemini Advanced", price: "৳২,৪০০/মাস" },
        { name: "Grok / Perplexity", price: "৳২,৪০০/মাস" },
      ],
      total: "৳৯,৬০০+ / মাস",
    },
    euryWay: {
      heading: "Eury-র উপায়",
      price: "৳১৪৯",
      period: "/ মাস",
      note: "Student প্ল্যান · সব leading মডেল",
      perks: [
        "GPT, Claude, Gemini, DeepSeek ও Grok",
        "স্থানীয় পেমেন্ট দিয়ে পেমেন্ট",
        "এক ওয়ার্কস্পেস, একটি shared history",
        "নতুন মডেল যোগ — চিরকাল বিনামূল্যে",
      ],
    },
    highlight: {
      percent: "৯৪%",
      percentCaption: "প্রতিটি টুল আলাদা কেনার চেয়ে সস্তা",
      yearly: "৳১,০০,০০০+",
      yearlyCaption: "প্রতি বছর সাশ্রয়",
    },
  },
  whyWin: {
    label: "Eury কেন জিতে",
    title: "Eury বেছে নিলে",
    titleAccent: "আপনি ইতিমধ্যে এগিয়ে।",
    description:
      "এটি আরেকটি thin AI wrapper নয়। প্রতিটি leading মডেল কাজে লাগানোর smartest, most affordable উপায় — যেভাবেই আপনি create, code ও build করেন তার জন্য ground up ডিজাইন।",
    cta: {
      title: "AI দিয়ে জিততে প্রস্তুত?",
      subtitle: "আজ বিনামূল্যে শুরু করুন। স্থানীয় পেমেন্টে যেকোনো সময় upgrade। যেকোনো সময় cancel।",
      primary: "বিনামূল্যে শুরু",
      secondary: "মূল্য দেখুন",
    },
  },
  trustItems: [
    { label: "Privacy-first", description: "আপনার ডেটা secure — কখনো বিক্রি হয় না" },
    { label: "Encrypted", description: "transit ও rest-এ industry-standard encryption" },
    { label: "যেকোনো সময় cancel", description: "lock-in নেই — upgrade, downgrade বা cancel" },
    { label: "স্থানীয় পেমেন্ট", description: "স্থানীয় পেমেন্ট" },
  ],
  testimonials: [
    {
      quote: "দুটি আন্তর্জাতিক সাবস্ক্রিপশন cancel করেছি। Eury Claude ও GPT দেয় তাদের একটির চেয়ে কম দামে।",
      name: "রহিম খান",
      role: "ফ্রিল্যান্স ডেভেলপার",
    },
    {
      quote: "অবশেষে স্থানীয় পেমেন্টে পেমেন্ট করা AI টুল। ইন্টারফেস global যেকোনো কিছুর মতো ভালো।",
      name: "সাদিয়া আহমেদ",
      role: "কনটেন্ট রাইটার",
    },
    {
      quote: "কথোপকথনের মাঝে মডেল পরিবর্তন client project-এ ঘণ্টা বাঁচিয়েছে। এক workspace, tab chaos নেই।",
      name: "তানভীর হাসান",
      role: "স্টার্টআপ ফাউন্ডার",
    },
    {
      quote: "student হিসেবে Starter plan সাশ্রয়ী এবং assignment-এর সব কিছু cover করে।",
      name: "নusrat জাহান",
      role: "CS Student, BUET",
    },
  ],
  faqs: [
    {
      question: "কোন AI মডেল অন্তর্ভুক্ত?",
      answer:
        "আপনার প্ল্যান অনুযায়ী GPT, Claude, Gemini, DeepSeek, Grok ও নতুন মডেল পাবেন। এক ইন্টারফেস থেকে instantly পরিবর্তন করুন।",
    },
    {
      question: "পেমেন্ট কিভাবে কাজ করে?",
      answer:
        "আমরা একটি সহজ ও নিরাপদ পেমেন্ট প্রক্রিয়া অফার করি। আপনার পছন্দের পেমেন্ট পদ্ধতি বেছে নিন এবং কয়েকটি সহজ ধাপে কেনাকাটা সম্পন্ন করুন।",
    },
    {
      question: "যেকোনো সময় cancel করা যাবে?",
      answer: "হ্যাঁ। long-term commitment ছাড়াই যেকোনো সময় cancel, upgrade বা downgrade করতে পারবেন।",
    },
    {
      question: "আমার চ্যাট store করেন?",
      answer: "session জুড়ে history access-এর জন্য securely store করি। third party-তে ডেটা বিক্রি করি না।",
    },
    {
      question: "আমার ডেটা private?",
      answer:
        "encryption ও privacy best practices অনুসরণ করি। consent ছাড়া model train-এ ফাইল ও মেসেজ ব্যবহার হয় না।",
    },
    {
      question: "ডকুমেন্ট upload করা যাবে?",
      answer: "হ্যাঁ। Pro plan PDF analysis, Excel upload, image understanding ও আরও অনেক কিছু support করে।",
    },
    {
      question: "আরও AI মডেল যোগ হবে?",
      answer: "অবশ্যই। নিয়মিত নতুন provider যোগ করি — সাবস্ক্রিপশন সময়ের সাথে বেশি valuable হয়।",
    },
    {
      question: "free plan আছে?",
      answer: "হ্যাঁ। Eury explore করতে free শুরু করুন, বেশি মেসেজ, মডেল ও feature লাগলে upgrade করুন।",
    },
  ],
  product: {
    seo: {
      title: "Eury AI — আধুনিক টিমের AI ওয়ার্কস্পেস",
      description:
        "Eury AI দেখুন: GPT, Claude, Gemini, DeepSeek ও Grok — চ্যাট, কোড, মডেল তুলনা ও প্রজেক্ট এক ওয়ার্কস্পেসে, একটি সাবস্ক্রিপশনে।",
      keywords: ["Eury AI প্ল্যাটফর্ম", "AI workspace", "মাল্টি মডেল চ্যাট", "Eury Desktop IDE", "AI pricing"],
    },
    serviceCapabilities: ["এক ওয়ার্কস্পেস", "যেকোনো সময় মডেল বদলান", "দৈনন্দিন কাজের জন্য তৈরি"],
    flowCaption: "ফ্লো",
    services: [
      {
        title: "Eury AI",
        description:
          "মূল ওয়েব ওয়ার্কস্পেস: GPT, Claude, Gemini, DeepSeek ও Grok এক থ্রেডে — কনটেক্সট না হারিয়ে মডেল বদলান।",
        capabilities: ["মাল্টি-মডেল চ্যাট", "শেয়ার্ড ইতিহাস", "থ্রেডে ফাইল"],
        flowNodes: ["চ্যাট", "মডেল", "থ্রেড", "উত্তর"],
      },
      {
        title: "One Account",
        description:
          "Eury AI, Desktop, VS Code extension ও অ্যাপে এক সাবস্ক্রিপশন, এক ক্রেডিট ব্যালেন্স — একবার প্ল্যান নিন, সব জায়গায় খরচ করুন, একটি বিল।",
        capabilities: ["এক সাবস্ক্রিপশন", "শেয়ার্ড ক্রেডিট", "সব প্রোডাক্ট"],
        flowNodes: ["অ্যাকাউন্ট", "প্ল্যান", "ক্রেডিট", "সব প্রোডাক্ট"],
      },
      {
        title: "Coding Engines",
        description:
          "এজেন্টিক এডিট, কমপ্লিশন ও রিভিউয়ের জন্য বিশেষ কোডিং ইঞ্জিন — Jeus, Claude Code, Codex ও আরও, এক ওয়ার্কস্পেসে।",
        capabilities: ["Jeus", "Claude Code", "Codex"],
        flowNodes: ["প্রম্পট", "Jeus", "রিভিউ ও এডিট", "এক্সিকিউশন"],
      },
      {
        title: "Inference Backends",
        description:
          "একই চ্যাটে সরাসরি প্রম্পট — Eury ক্লাউডে (৫০+ মডেল) বা আপনার মেশিনের Ollama-তে পাঠান। নতুন অ্যাপ বা UI ছাড়াই পথ বদলান।",
        capabilities: ["Direct prompt", "Eury cloud", "Ollama local"],
        flowNodes: ["Direct prompt", "Eury", "Token Optimization", "উত্তর"],
      },
      {
        title: "Model Compare",
        description: "এক প্রম্পট পাঠান, উত্তর পাশাপাশি দেখুন — সেরাটা বেছে নিয়ে মেইন চ্যাটে চালিয়ে যান।",
        capabilities: ["এক প্রম্পট", "পাশাপাশি", "বিজয়ী রাখুন"],
        flowNodes: ["মডেল", "তুলনা", "রিভিউ"],
      },
      {
        title: "Projects & Memory",
        description:
          "প্রতি ক্লায়েন্ট, কোর্স বা টিম ইনিশিয়েটিভের জন্য একটি ফোল্ডার। চ্যাট পিন করুন, লিখিত standing instructions (টোন, ফরম্যাট, নিয়ম) দিন, মেমরি সেভ করুন — পরের সেশন, একা বা Teams-এ শেয়ার করা, আগের টেক্সট ও কনটেক্সট নিয়ে শুরু হয়।",
        capabilities: ["সোলো ও টিম প্রজেক্ট", "Standing instructions", "সেভ করা মেমরি"],
        flowNodes: ["ফোল্ডার", "নির্দেশনা", "মেমরি", "খুঁজুন"],
      },
      {
        title: "Files & Documents",
        description:
          "থ্রেডে PDF, স্প্রেডশিট, ছবি ও কোড আপলোড — মডেল পড়ে; প্ল্যান অনুযায়ী চ্যাট থেকেই নতুন ছবি, স্লাইড ডেক ও ফাইল এক্সপোর্টও জেনারেট করুন।",
        capabilities: ["আপলোড ও পড়া", "ইমেজ জেনারেট", "প্রেজেন্টেশন"],
        flowNodes: ["আপলোড", "পার্স", "জেনারেট", "এক্সপোর্ট"],
      },
      {
        title: "Eury Desktop",
        description:
          "আপনার মেশিনে ডেস্কটপ AI IDE — Agent, Plan ও Ask, Cmd+K এডিট, tab completion, বিল্ট-ইন টার্মিনাল ও git, macOS, Windows ও Linux-এ প্রজেক্ট ফাইলে পূর্ণ অ্যাক্সেস।",
        capabilities: ["ইন্টিগ্রেটেড টার্মিনাল", "এজেন্ট মোড", "লোকাল ফাইল"],
        flowNodes: ["রিপো খুলুন", "টার্মিনাল", "এজেন্ট এডিট", "শিপ"],
      },
    ],
    headlines: {
      problem: { primary: "AI হওয়া উচিত ছিল", accent: "এত কঠিন নয়" },
      features: { primary: "চ্যাট থেকে", accent: "শিপ পর্যন্ত" },
      models: {
        primary: "প্রতিটি ইকোসিস্টেম",
        accent: "প্রতিটি মডেল",
        accentLine2: "প্রতিটি লেয়ার",
      },
      modelsGallery: { primary: "প্রোভাইডার বদলান", accent: "তাৎক্ষণিক" },
      why: { primary: "AI দিয়ে আরও স্মার্ট", accent: "কাজের উপায়" },
      work: { primary: "Eury", accent: "প্ল্যাটফর্ম" },
      contact: { primary: "আজই শুরু করুন", accent: "আপনার AI workspace" },
      about: { primary: "এক ওয়ার্কস্পেস", accent: "প্রতিটি মডেলের জন্য" },
    },
    systemLayers: [
      {
        label: "ব্যবহারকারী",
        desc: "আপনি ও আপনার টিম — ডেভেলপার, শিক্ষার্থী, ফ্রিল্যান্সার ও সংস্থা, এক Eury ওয়ার্কস্পেসে।",
      },
      {
        label: "ওয়ার্কস্পেস",
        desc: "যেখানে কাজ করেন — চ্যাট, কোড, তুলনা, অ্যাভাটার ও প্রজেক্ট, অ্যাপ বদল না করে।",
      },
      {
        label: "অ্যাপ্লিকেশন",
        desc: "Eury কোথায় খুলবেন — ওয়েব, Eury Desktop বা এডিটর এক্সটেনশন; সব জায়গায় এক অ্যাকাউন্ট।",
      },
      {
        label: "প্ল্যান ও ক্রেডিট",
        desc: "আপনি কতটা ব্যবহার করতে পারবেন — প্ল্যানে কোন মডেল ও মাসিক allowance; ক্রেডিটে বাকি দেখা যায়। কভারেজ না থাকলে Eury মডেল চালায় না, খরচ অনুমানযোগ্য থাকে।",
      },
      {
        label: "ডেটা",
        desc: "Eury কী রাখে — কথোপকথন, আপলোড, প্রজেক্ট নির্দেশনা ও মেমরি, এক নিরাপদ জায়গায়।",
      },
      {
        label: "মডেল পিকার",
        desc: "পরের উত্তর কোন AI দেবে — GPT, Claude, Gemini, DeepSeek, Grok ও ৫০+ মডেল, একই থ্রেডে মেসেজে বদলান।",
      },
      {
        label: "সিঙ্ক ও ইতিহাস",
        desc: "কাজ একসাথে থাকে — ওয়েব, ডেস্কটপ ও এক্সটেনশনে একই থ্রেড, ক্রেডিট, আপলোড ও প্রজেক্ট; আবার শুরু করতে হয় না।",
      },
    ],
    systems: {
      layerLabel: "লেয়ার {current} / {total}",
      modelsAria: "Eury-তে অন্তর্ভুক্ত AI মডেল",
      stackIntro:
        "স্ক্রল করলে স্ট্যাক দেখুন — ব্যবহারকারী থেকে ওয়ার্কস্পেস, অ্যাপ, প্ল্যান, ডেটা, মডেল ও সিঙ্ক করা ইতিহাস পর্যন্ত।",
      readDown: "উপরে থেকে শুরু করুন (কে Eury ব্যবহার করে); নিচের প্রতিটি ধাপ উপরের লেয়ারকে চালায়।",
    },
    work: {
      label: "প্রোডাক্ট সারফেস",
      description:
        "চ্যাট, কোড, তুলনা ও প্রজেক্ট — একটি সাবস্ক্রিপশন, একটি ওয়ার্কস্পেস, আপনি যেভাবে AI ব্যবহার করেন সেভাবে।",
      moreWork: "আরও দেখুন",
      visitLive: "ডাউনলোড",
      openInEury: "Eury-তে খুলুন",
      scrollHint: "স্ক্রল · ড্র্যাগ · ← →",
      live: "লাইভ",
      showLess: "কম দেখান",
      showMore: "আরও {count} দেখান",
      featuredCarouselLabel: "ফিচার্ড প্রোডাক্ট",
      prevProduct: "আগের প্রোডাক্ট",
      nextProduct: "পরের প্রোডাক্ট",
      viewCaseStudy: "বিস্তারিত দেখুন",
      backToWork: "সব প্রোডাক্ট",
      statusProprietary: "মালিকানাধীন",
      statusInternal: "অভ্যন্তরীণ",
      products: [
        {
          slug: "eury-ai",
          category: "ওয়ার্কস্পেস",
          title: "Eury AI",
          tagline: "এক চ্যাটে সব প্রধান মডেল — শেয়ারড ইতিহাস, একটি সাবস্ক্রিপশন।",
          description:
            "মূল Eury ওয়েব ওয়ার্কস্পেস: কনটেক্সট না হারিয়ে GPT, Claude, Gemini, DeepSeek ও Grok-এর মধ্যে বদলান। চ্যাট করুন, ফাইল আপলোড করুন, প্রজেক্ট চালান — সব থ্রেড-সচেতন UI-তে এক জায়গায়।",
          stack: ["মাল্টি-মডেল রাউটিং", "GPT", "Claude", "Gemini"],
          results: ["এক ওয়ার্কস্পেসে ৫+ মডেল", "অনেক সাবস্ক্রিপশনের বদলে একটি"],
        },
        {
          slug: "eury-code",
          category: "টুলস",
          title: "Eury Desktop",
          tagline: "আপনার মেশিনে Cursor-স্তরের এডিটিং — Eury AI-এর মতোই মডেল।",
          description:
            "এজেন্ট মোড, ইনলাইন এডিট, প্ল্যান মোড, ট্যাব কমপ্লিশন ও পূর্ণ ফাইলসিস্টেম অ্যাক্সেসসহ VS Code–ভিত্তিক ডেস্কটপ IDE — একই Eury অ্যাকাউন্ট ও মডেল লাইনআপ দিয়ে।",
          stack: ["ডেস্কটপ IDE", "এজেন্ট টুল", "মাল্টি-মডেল", "লোকাল ফাইল"],
          results: ["ওয়েব + ডেস্কটপ এক প্ল্যানে"],
        },
        {
          slug: "eury-vscode-extension",
          category: "টুলস",
          title: "Eury এডিটর এক্সটেনশন for VS Code",
          tagline: "VS Code ও Cursor সাইডবার — ওয়েব ওয়ার্কস্পেসের মতোই লগইন, ক্রেডিট ও ৫০+ মডেল।",
          description:
            "এডিটর মার্কেটপ্লেস থেকে ইনস্টল করুন: খোলা ফাইল নিয়ে চ্যাট, সাইডবারে মডেল বদলান, hub.eury.ai-এর মতো একই Eury অ্যাকাউন্ট ও ক্রেডিট — আলাদা সাবস্ক্রিপশন নয়।",
          stack: ["VS Code · Cursor", "৫০+ মডেল", "শেয়ার্ড ক্রেডিট"],
          results: ["ওয়েব ও এডিটরে এক লগইন", "Eury Desktopে আপগ্রেড"],
        },
        {
          slug: "model-compare",
          category: "ওয়ার্কস্পেস",
          title: "মডেল তুলনা",
          tagline: "এক প্রম্পট, একাধিক মডেল — দ্রুত সেরা উত্তর বেছে নিন।",
          description:
            "একটি মেসেজ পাঠান এবং পাশাপাশি কলামে বিভিন্ন মডেলের উত্তর দেখুন। দীর্ঘ থ্রেডে যাওয়ার আগে টোন, গতি ও মান যাচাইয়ের জন্য আদর্শ।",
          stack: ["সমান্তরাল ইনফারেন্স", "ওয়ার্কস্পেস সিঙ্ক"],
          results: [],
        },
        {
          slug: "projects-memory",
          category: "ওয়ার্কস্পেস",
          title: "প্রজেক্ট ও মেমরি",
          tagline: "ফোল্ডার, কনটেক্সট ও মেমরি যা চ্যাট জুড়ে আপনার সাথে থাকে।",
          description:
            "ক্লায়েন্ট বা কোর্স অনুযায়ী কথোপকথন গুছান, স্থায়ী নির্দেশনা যোগ করুন, Eury যেন প্রাথমিকতা মনে রাখে — প্রতিটি নতুন চ্যাট জানতে শুরু করে।",
          stack: ["প্রজেক্ট", "মেমরি", "সার্চ"],
          results: [],
        },
        {
          slug: "workflows",
          category: "অ্যাপস",
          title: "Agentic Systems",
          tagline: "ভিজ্যুয়াল এজেন্টিক ওয়ার্কফ্লো — ট্রিগার, ধাপ ও টুল, চ্যাটের মতোই ক্রেডিটে।",
          description:
            "Eury-তে মাল্টি-স্টেপ অটোমেশন বানান: কোডিং ইঞ্জিন চালান, ধাপে মডেল রাউট করুন, Student থেকে Teams পর্যন্ত প্ল্যানে সক্রিয় ওয়ার্কফ্লো স্কেল করুন।",
          stack: ["এজেন্টিক ওয়ার্কফ্লো", "কোডিং ইঞ্জিন", "ট্রিগার"],
          results: ["Eury ছাড়াই পুনরাবৃত্তি রান"],
        },
        {
          slug: "collab",
          category: "অ্যাপস",
          title: "Collab",
          tagline: "রিয়েল-টাইম শেয়ার্ড প্রজেক্ট — টিমমেট আমন্ত্রণ, কনটেক্সট মিলিয়ে এক ওয়ার্কস্পেস থেকে শিপ।",
          description:
            "আপনার Eury অ্যাকাউন্টে Collab অ্যাপ: শেয়ার্ড প্রজেক্টে যোগ দিন, org knowledge সিঙ্ক রাখুন, চ্যাট ও ফাইলে সহযোগিতা — Teams-এ per-seat বিলিং।",
          stack: ["Teams প্ল্যান", "শেয়ার্ড প্রজেক্ট", "Org knowledge"],
          results: ["অনেক অ্যাকাউন্ট ছাড়াই একসাথে বিল্ড"],
        },
      ],
    },
    faqContact: {
      prefix: "উত্তর খুঁজে পাননি?",
      link: "যোগাযোগ করুন",
    },
    pricing: {
      payWith: "পেমেন্ট",
      cancelAnytime: "যেকোনো সময় বাতিল করুন।",
    },
  },
  sections: {
    problem: {
      label: "সমস্যা",
      title: "AI access এত কঠিন হওয়া উচিত নয়",
      description:
        "আজ সেরা AI পেতে multiple expensive subscription, international payment ও disconnected tool juggling করতে হয়।",
    },
    whyChooseUs: {
      label: "কেন Eury AI বেছে নেবেন?",
      title: "AI দিয়ে আরও স্মার্ট",
      titleAccent: "কাজের উপায়",
      description:
        "এক সাশ্রয়ী সাবস্ক্রিপশনে একাধিক প্রধান AI মডেলে অ্যাক্সেস করুন। ওয়ার্কফ্লো সহজ করতে, উৎপাদনশীলতা বাড়াতে ও AI দিয়ে আরও বেশি করতে তৈরি শক্তিশালী অল-ইন-ওয়ান ওয়ার্কস্পেস উপভোগ করুন।",
    },
    euryFlow: {
      label: "Eury Flow",
      title: "যেভাবে কাজ করেন, সেই জন্যই",
      titleAccent: "",
      description:
        "শীর্ষ মডেলে চ্যাট, উত্তর তুলনা ও Jeus দিয়ে এডিট — Eury ক্লাউড বা নিজের Ollama, এক থ্রেডে।\n\nওয়েব ও ডেস্কটপে এক লগইন, ক্রেডিট ও ইতিহাস।",
    },
    features: {
      label: "ফিচার",
      title: "যা পাবেন",
      titleAccent: "Eury-তে",
      subtitle:
        "সাইন-ইনের পরের Eury AI ওয়ার্কস্পেস — মাল্টি-মডেল চ্যাট ও Compare, সাথে Study, Creative Studio ও Social Media Manager।",
      seeAllCta: "সব ফিচার দেখুন",
      routingMoreModels: "পিকারে আরও ৪৫+",
      compareModelsNote: "৫০+ মডেলের মধ্যে ৩টি",
      cards: [
        {
          id: "routing",
          title: "মাল্টি-মডেল চ্যাট",
          description:
            "Eury AI-র মূল থ্রেড: প্রতি মেসেজে Auto বা ৫০+ মডেল, শেয়ারড ইতিহাস ও ক্রেডিট — hub-এ যে পিকার, সেইটাই।",
          layout: "wide",
        },
        {
          id: "compare",
          title: "মডেল তুলনা",
          description:
            "ওয়ার্কস্পেসের Compare মোড: এক প্রম্পট, পাশাপাশি কলাম, সেরা উত্তর মেইন চ্যাটে রাখুন — সাধারণ চ্যাটের ক্রেডিট।",
          layout: "wide",
        },
        {
          id: "study",
          title: "Eury AI Study",
          description:
            "এক জায়গায় শিখুন, অনুশীলন করুন ও প্রস্তুতি নিন — বুঝিয়ে দেওয়া টিউটর, কুইজ ও পরীক্ষার জেনারেটর এবং ম্যাথ সলভার।",
          layout: "compact",
          items: [
            "এআই পার্সোনাল টিউটর",
            "MCQ জেনারেটর",
            "কুইজ ও পরীক্ষা জেনারেটর",
            "এআই ম্যাথ সলভার",
            "স্কুল/কলেজ প্রেজেন্টেশন",
          ],
        },
        {
          id: "creative-studio",
          title: "Eury AI Creative Studio",
          description:
            "প্রম্পট থেকে ছবি ও ভিডিও তৈরি করুন, তারপর এডিটরে পরিমার্জন করুন — আপনার ভিজ্যুয়াল এক স্টুডিওতে, একই ক্রেডিটে।",
          layout: "compact",
          items: ["এআই ইমেজ জেনারেটর", "এআই ভিডিও জেনারেটর", "এআই ইমেজ এডিটর"],
        },
        {
          id: "social-media",
          title: "Eury AI Social Media Manager",
          description:
            "কনটেন্ট প্ল্যান করুন শুরু থেকে শেষ: পোস্ট লিখুন, ক্যালেন্ডার সাজান, পাবলিশ শিডিউল করুন এবং প্রতিটি পোস্টের পারফরম্যান্স দেখুন।",
          layout: "compact",
          items: ["পোস্ট জেনারেটর", "কনটেন্ট ক্যালেন্ডার", "পোস্ট শিডিউলার", "সোশ্যাল মিডিয়া অ্যানালিটিক্স"],
        },
      ],
    },
    platformProducts: {
      label: "প্ল্যাটফর্ম",
      title: "যেকোনো",
      titleAccent: "Eury প্রোডাক্ট খুলুন",
      description:
        "লাইভ UI দেখতে সারিতে হোভার করুন — ওয়ার্কস্পেস, ডেস্কটপ, এক্সটেনশন ও অ্যাপ, এক অ্যাকাউন্টে। সব জায়গায় একই ক্রেডিট।",
      viewAll: "পুরো প্ল্যাটফর্ম দেখুন",
    },
    systems: {
      label: "প্ল্যাটফর্ম স্ট্যাক",
      description:
        "প্রতিটি স্তরের ওপর আরেকটি দাঁড়িয়ে — ওয়ার্কস্পেস চলে অ্যাপ, প্ল্যান ও ডেটার ওপর, তারপর মডেল বেছে নেওয়া ও সব জায়গায় একই ইতিহাস।",
    },
    models: {
      label: "প্রোভাইডার",
      title: "তৎক্ষণাৎ প্রোভাইডার পরিবর্তন",
      modelsMoreLabel: "+ আরও",
      description: "workspace ছাড়াই বা আলাদা subscription ছাড়াই প্রতিটি কাজের জন্য সঠিক AI ব্যবহার করুন।",
    },
    pricing: {
      label: "মূল্য",
      title: "শক্তিশালী AI।",
      titleAccent: "সাশ্রয়ী মূল্য",
      titleAccentLine2: "লুকানো ফি নেই।",
      description:
        "নেতৃস্থানীয় AI মডেলে সহজ, স্বচ্ছ মূল্য। লুকানো চার্জ নেই, স্থানীয় পেমেন্ট, আপনার প্রয়োজন মতো নমনীয় প্ল্যান।",
      tagline: "",
      taglineTags: ["ফ্রি শুরু", "যেকোনো সময় আপগ্রেড", "স্থানীয় পেমেন্ট"],
      audienceIndividual: "Individual",
      audienceEnterprise: "Enterprise",
      billingMonthly: "Monthly",
      billingYearly: "Yearly",
      billingYearlyBadge: "৫% পর্যন্ত",
      enterpriseSeatBadge: "প্রতি সিটে Pro",
      enterpriseSeatHeadline: "সবাই Pro পায়, একটাই বিল",
      enterpriseTotalForSeats: "{count} সিটের মোট: {amount}",
      enterprisePerSeatNote: "প্রতি সিট {amount}",
      customPlanLabel: "Custom",
      customPlanTitle: "আপনার প্রতিষ্ঠানের জন্য কাস্টম প্ল্যান",
      customPlanDescription:
        "আরও বড় বা আলাদা কিছু দরকার? আপনার প্রয়োজন ইমেইলে লিখুন — আমরা প্ল্যান ও মূল্য নিয়ে রিপ্লাই করব।",
      customPlanHero: "কথা বলি",
      customPlanEmailCta: "ইমেইলে যোগাযোগ",
      customPlanContactFormCta: "যোগাযোগ ফর্ম",
      customPlanEmailHint: "ইমেইলে লিখুন",
      customPlanEmailTopics: [
        "কতজন Eury ব্যবহার করবে",
        "কত credit ও দৈনিক limit দরকার",
        "টিম কোন মডেল ও টুল বেশি ব্যবহার করে",
        "কিভাবে বিল নিতে চান",
      ],
      customPlanReplyNote: "সাধারণত ৩–৭ কার্যদিবসের মধ্যে রিপ্লাই করি।",
      agenticWorkflowCompareLabel: "এজেন্টিক ওয়ার্কফ্লো",
      paidCompareFeatures: [
        "Token Optimization Control",
        "Token Usage",
        "Inference Backend Customization",
        "Coding Engine Customization",
        "Ollama Access",
      ],
      payToday: {
        badge: "আজ যা খরচ হয়",
        toolsCount: "{count} টুল",
        prompt: "আপনি কোন AI মডেল ব্যবহার করেন?",
        free: "ফ্রি",
        more: "আরও {count}",
        total: "মোট",
        totalFootnote: "{logins} আলাদা লগইন · {bills}টি বিল ট্র্যাক",
        perMonth: "/মাস",
        euryHint: "Eury: এক লগইন, ৫০+ মডেল, এক বিল — ডানে আপনার প্ল্যান।",
        close: "সেভিংস ক্যালকুলেটর বন্ধ করুন",
      },
    },
    compare: {
      label: "প্ল্যান তুলনা",
      title: comparison.title,
      titleAccent: comparison.titleAccent,
      titleAccentLine2: comparison.titleAccentLine2,
      description: comparison.subtitle,
      tagline: "",
      plansTitle: "আপনার প্রয়োজনের সঠিক প্ল্যান খুঁজুন।",
      plansTitleAccent: "",
      plansTitleAccentLine2: "",
      plansDescription:
        "সাবস্ক্রিপশন প্ল্যান দেখুন, ফিচার তুলনা করুন এবং আপনার ওয়ার্কফ্লোর জন্য সেরা বিকল্প বেছে নিন। স্বচ্ছ মূল্য, সুবিধাজনক স্থানীয় পেমেন্ট পদ্ধতি এবং যেকোনো সময় আপগ্রেডের নমনীয়তা উপভোগ করুন।",
      plansTagline: "সহজ মূল্য। নমনীয় প্ল্যান। কোনো লুকানো ফি নেই।",
    },
    testimonials: {
      label: "Testimonials",
      title: "early user-রা কী বলেন",
      description: "সারা বিশ্বে beta user-দের feedback — সময় ও টাকা সাশ্রয়ের real story।",
    },
    trust: {
      label: "Trust ও security",
      title: "আপনার privacy মাথায় রেখে তৈরি",
      description: "security seriously নিই যাতে আপনি কাজে focus করতে পারেন।",
    },
    faq: {
      label: "FAQ",
      title: "সাধারণ প্রশ্ন",
      description: "মডেল, পেমেন্ট, privacy ও plan-এ quick উত্তর।",
    },
    contact: {
      label: "শুরু করুন",
      title: "আজই আপনার AI workspace শুরু করুন",
      description: "সারা বিশ্বে developer, student ও creator-দের সাথে যোগ দিন। free শুরু — স্থানীয় পেমেন্টে upgrade।",
    },
    about: {
      label: "কোম্পানি",
      description:
        "আলাদা সাবস্ক্রিপশন ও অ্যাপ ঘোরানো বন্ধ করতে আমরা Eury AI বানিয়েছি — এক ওয়ার্কস্পেস, সব প্রধান মডেল, স্থানীয় চেকআউট যেটা আপনার মতো কাজ করে।",
      readMore: "আমাদের সম্পর্কে",
    },
  },
  legalPages: {
    ...legalPoliciesBn,
    features: featuresPageBn,
    contact: {
      meta: {
        title: "যোগাযোগ — Eury AI",
        description: "প্রোডাক্ট, সাপোর্ট, সেলস, পার্টনারশিপ ও প্রাইভেসি অনুরোধের জন্য Eury AI-এর সাথে যোগাযোগ করুন।",
      },
      label: "যোগাযোগ",
      title: "আমাদের সাথে",
      titleAccent: "কথা বলুন",
      effectiveDate: "",
      intro:
        "Eury AI, আপনার অ্যাকাউন্ট বা আমাদের সাথে কাজ করার বিষয়ে প্রশ্ন? সরাসরি যোগাযোগ করুন বা মেসেজ পাঠান — আমরা সাহায্য করতে প্রস্তুত।",
      backToHome: "Eury-তে ফিরে যান",
      heroBadge: "সমর্থন দল",
      heroPanelSectionLabel: "উত্তরের সময়",
      heroPanelStatLabel: "সাধারণ উত্তর",
      heroPanelTitle: "১–২",
      heroPanelTitleUnit: "কর্মদিবস",
      formAnchorCta: "মেসেজ পাঠান",
      channelsTitle: "সরাসরি যোগাযোগ",
      topicsGridTitle: "সাধারণ বিষয়",
      responseNote: "সাধারণত এক–দুই কর্মদিবসের মধ্যে উত্তর দিই।",
      ctaKicker: "নিজে শুরু করতে চান?",
      ctaHeadline: "ফ্রিতে শুরু",
      ctaHeadlineAccent: "ওয়ার্কস্পেসে",
      ctaDescription: "মিনিটের মধ্যে অ্যাকাউন্ট খুলুন — Pro বা Teams দরকার হলে আপগ্রেড করুন।",
      emailLabel: "ইমেইল",
      phoneLabel: "ফোন",
      websiteLabel: "ওয়েবসাইট",
      formTitle: "মেসেজ পাঠান",
      formLead: "আপনার প্রয়োজন লিখুন। জমা দিলে ইমেইল অ্যাপ খুলবে এবং বিবরণ আমাদের টিম ইনবক্সে প্রি-ফিল থাকবে।",
      formFields: {
        nameLabel: "নাম",
        namePlaceholder: "আপনার নাম",
        emailLabel: "ইমেইল",
        emailPlaceholder: "you@your.email",
        phoneLabel: "ফোন",
        phonePlaceholder: "ঐচ্ছিক",
        topicLabel: "বিষয়",
        topicPlaceholder: "একটি বিষয় বেছে নিন",
        topicOptions: [
          { value: "general", label: "সাধারণ প্রশ্ন" },
          { value: "billing", label: "বিলিং ও পেমেন্ট" },
          { value: "account", label: "অ্যাকাউন্ট ও লগইন" },
          { value: "technical", label: "টেকনিক্যাল সাপোর্ট" },
          { value: "desktop_extension", label: "Eury Desktop ও Extension" },
          { value: "business_team", label: "বিজনেস ও টিম প্ল্যান" },
          { value: "partnerships", label: "পার্টনারশিপ" },
          { value: "privacy", label: "প্রাইভেসি ও ডেটা অনুরোধ" },
          { value: "feedback", label: "মতামত ও নতুন ফিচারের অনুরোধ" },
          { value: "other", label: "অন্যান্য" },
        ],
        messageLabel: "বার্তা",
        messagePlaceholder: "আমরা কীভাবে সাহায্য করতে পারি?",
        submit: "মেসেজ পাঠান",
        termsPrefix: "যোগাযোগের মাধ্যমে আপনি আমাদের",
        terms: "শর্তাবলী",
        and: "এবং",
        privacy: "গোপনীয়তা নীতি",
        mailtoSubjectFallback: "যোগাযোগ",
      },
      topics: [
        {
          title: "প্রোডাক্ট সাপোর্ট",
          description: "অ্যাকাউন্ট, বিলিং ও ওয়ার্কস্পেসে ফিচার ব্যবহার।",
        },
        {
          title: "সেলস ও টিম",
          description: "টিম প্ল্যান, ভলিউম ও সংস্থাকে অনবোর্ড করা।",
        },
        {
          title: "পার্টনারশিপ",
          description: "ইন্টিগ্রেশন, রিসেলার ও Eury AI-এর সঙ্গে অন্যান্য সহযোগিতা।",
        },
        {
          title: "প্রাইভেসি অনুরোধ",
          description: "গোপনীয়তা নীতির অধীনে অ্যাক্সেস, সংশোধন বা মুছে ফেলার অনুরোধ।",
        },
      ],
      sections: [],
    },
    providers: {
      meta: {
        title: "AI প্রোভাইডার — Eury AI",
        description:
          "OpenAI, Anthropic, Google, DeepSeek, xAI ও আরও — Eury ওয়ার্কস্পেসে এক সাবস্ক্রিপশনে সব প্রোভাইডার।",
      },
      label: "প্রোভাইডার",
      title: "সব প্রোভাইডার, এক ওয়ার্কস্পেস",
      intro:
        "মডেল, শক্তি ও Eury-তে প্রতিটি ল্যাব কীভাবে কাজ করে — প্রোভাইডার বেছে নিন। এক সাবস্ক্রিপশন, আলাদা অ্যাকাউন্ট নয়।",
      backToHome: "Eury-তে ফিরে যান",
      navTitle: "প্রোভাইডার অনুযায়ী",
      modelsLabel: "মডেল",
      strengthsLabel: "সবচেয়ে ভালো",
      comingSoonTitle: "আরও প্রোভাইডার আসছে",
      viewProviderCta: "প্রোভাইডার দেখুন",
      exploreCta: "মডেল গ্যালারি",
      workspaceCta: "ফ্রি শুরু করুন",
      sections: [],
    },
    providerPages: {
      openai: {
        meta: {
          title: "OpenAI — Eury AI-তে GPT মডেল",
          description:
            "লেখা, কোডিং, reasoning ও ইমেজ কাজের জন্য Eury AI-তে OpenAI GPT — আলাদা ChatGPT সাবস্ক্রিপশন লাগে না।",
        },
        label: "AI প্রোভাইডার",
        title: "OpenAI ও GPT",
        titleAccent: "Eury-র ভিতরে",
        intro:
          "টিমগুলো যে মডেলে প্রথমে যায় — এখন Claude, Gemini ও বাকিদের মতো একই ওয়ার্কস্পেসে। এক অ্যাকাউন্ট, শেয়ার্ড প্রজেক্ট, পরিচিত বিলিং।",
        backToProviders: "সব প্রোভাইডার",
        backToHome: "Eury-তে ফিরে যান",
        facts: [
          { value: "৪+", label: "Eury-তে OpenAI মডেল" },
          { value: "১×", label: "সব প্রোভাইডারের এক ওয়ার্কস্পেস" },
          { value: "Pro+", label: "যোগ্য প্ল্যানে মাল্টিমোডাল" },
        ],
        capabilitiesTitle: "আসল কাজের জন্য",
        capabilitiesLead: "দ্রুত উত্তর থেকে প্রোডাকশন কোড — Eury-তে GPT চ্যাট, compare ও Eury Desktop-এর সাথে জড়িত।",
        capabilities: [
          {
            title: "লেখা ও reasoning",
            description: "থ্রেড ছাড়াই ড্রাফ্ট, সারাংশ ও ধাপে ধাপে বিশ্লেষণ।",
          },
          {
            title: "কোড ও অটোমেশন",
            description: "Eury Desktop-এর tab-complete-এর পাশাপাশি GPT দিয়ে জেনারেট, রিফ্যাক্টর ও ডিবাগ।",
          },
          {
            title: "ভিশন ও ইমেজ",
            description: "আপলোড বোঝা এবং যেখানে প্ল্যানে আছে সেখানে ইমেজ তৈরি।",
          },
        ],
        highlightsTitle: "কেন Eury-তে GPT",
        highlightsLead: "আলাদা সাবস্ক্রিপশন ও অ্যাপের মধ্যে কপি-পেস্টের বদলে এক প্ল্যাটফর্মে থাকুন।",
        highlights: [
          {
            title: "এক থ্রেড, অনেক মডেল",
            description: "GPT দিয়ে শুরু করুন, একই প্রজেক্টে Claude বা Gemini-তে compare বা হ্যান্ডঅফ করুন।",
          },
          {
            title: "বিল্ডারদের জন্য",
            description: "Eury Desktop-এ এজেন্ট ফ্লো ও রুটিন এডিট দ্রুত GPT ইটারেশনের জন্য টিউন করা।",
          },
          {
            title: "স্পষ্ট ব্যবহার",
            description: "মেনু থেকে যেকোনো সময় মডেল বদলান — ব্যবহার Eury প্ল্যান ক্রেডিটে যোগ হয়।",
          },
        ],
        modelsLabel: "উপলব্ধ মডেল",
        modelsHeadline: "Eury-তে OpenAI মডেল",
        modelsLead:
          "কাজের জন্য সঠিক GPT বেছে নিন — উপলব্ধতা আপনার প্ল্যান ও মডেল মেনুতে সক্রিয় মডেলের উপর নির্ভর করে।",
        strengthsLabel: "সবচেয়ে ভালো",
        previewLabel: "কথোপকথন প্রিভিউ",
        modelTags: ["যুক্তি", "লেখা", "কোড"],
        catalogModels: [
          {
            name: "GPT-5",
            badge: "ফ্ল্যাগশিপ",
            description: "কোডিং, এজেন্ট ও কঠিন reasoning-এর বর্তমান প্রজন্ম — Eury থ্রেডে মাল্টিমোডাল চ্যাট।",
            tags: ["যুক্তি", "কোড", "এজেন্ট"],
          },
          {
            name: "GPT-5 mini",
            badge: "দ্রুত",
            description: "ড্রাফ্ট, সাপোর্ট রিপ্লাই ও দ্রুত ইটারেশনের জন্য কম লেটেন্সি ও হালকা ব্যবহার।",
            tags: ["গতি", "মূল্য", "চ্যাট"],
          },
          {
            name: "o4-mini",
            badge: "Reasoning",
            description: "গণিত, প্ল্যানিং ও কঠিন প্রম্পটের জন্য দক্ষ step-by-step reasoning।",
            tags: ["যুক্তি", "বিশ্লেষণ", "প্ল্যানিং"],
          },
          {
            name: "GPT-4.1",
            badge: "ভারসাম্য",
            description: "দৈনন্দিন লেখা, কোড ও টুল ব্যবহারে নির্ভরযোগ্য মডেল।",
            tags: ["লেখা", "কোড", "চ্যাট"],
          },
          {
            name: "GPT Image",
            badge: "ক্রিয়েটিভ",
            description: "যেখানে প্ল্যানে OpenAI ইমেজ ক্ষমতা আছে, চ্যাট থেকে ইমেজ তৈরি ও পরিমার্জন।",
            tags: ["ইমেজ", "ডিজাইন", "ক্রিয়েটিভ"],
          },
        ],
        exploreCta: "মডেল গ্যালারি",
        workspaceCta: "ফ্রি শুরু করুন",
        ctaKicker: "শুরু করুন",
        ctaHeadline: "GPT ব্যবহার করুন",
        ctaHeadlineAccent: "এক AI ওয়ার্কস্পেসে",
        ctaDescription: "ফ্রি অ্যাকাউন্ট খুলুন এবং সেকেন্ডের মধ্যে মডেল মেনু থেকে OpenAI বেছে নিন।",
      },
      anthropic: {
        meta: {
          title: "Anthropic — Eury AI-তে Claude",
          description:
            "দীর্ঘ কনটেক্সট বিশ্লেষণ, সাবধানে লেখা ও জটিল reasoning-এর জন্য Eury AI-তে Claude — এক সাবস্ক্রিপশনে অন্য সব মডেলের পাশে।",
        },
        label: "AI প্রোভাইডার",
        title: "Anthropic ও Claude",
        titleAccent: "Eury-র ভিতরে",
        intro:
          "বিশ্লেষণ ও ড্রাফটিংয়ের জন্য চিন্তাশীল, দীর্ঘ-কনটেক্সট মডেল — GPT, Gemini ও বাকিদের মতো একই থ্রেড ও প্রজেক্টে।",
        backToProviders: "সব প্রোভাইডার",
        backToHome: "Eury-তে ফিরে যান",
        facts: [
          { value: "Claude", label: "দীর্ঘ-কনটেক্সট ফ্ল্যাগশিপ" },
          { value: "200K+", label: "সাপোর্টেড টায়ারে কনটেক্সট" },
          { value: "১×", label: "সব প্রোভাইডারের এক ওয়ার্কস্পেস" },
        ],
        capabilitiesTitle: "গভীর কাজের জন্য",
        capabilitiesLead:
          "সাবধানে পড়া, কাঠামোগত বিশ্লেষণ ও পরিশীলিত প্রজা — Claude স্বাভাবিকভাবে Eury চ্যাট ও compare-এ ফিট করে।",
        capabilities: [
          { title: "দীর্ঘ ডকুমেন্ট", description: "টুল বদল না করে বড় আপলোড সারাংশ, এক্সট্রাক্ট ও reasoning।" },
          { title: "সাবধানে ড্রাফট", description: "নীতি, ক্লায়েন্ট যোগাযোগ ও সূক্ষ্ম ব্যাখ্যার জন্য টোন-সচেতন লেখা।" },
          {
            title: "বিশ্লেষণ ও রিভিউ",
            description: "এক ওয়ার্কস্পেসে GPT বা Gemini-র সাথে Claude-র উত্তর পাশাপাশি compare করুন।",
          },
        ],
        highlightsTitle: "কেন Eury-তে Claude",
        highlightsLead: "আলাদা Claude সাবস্ক্রিপশন বা এক্সপোর্ট লুপ ছাড়াই Anthropic-র শক্তি।",
        highlights: [
          {
            title: "এক প্রজেক্ট, নতুন মডেল",
            description: "GPT দিয়ে থ্রেড খুলুন, Claude দিয়ে চালিয়ে যান — ইতিহাস গোছানো থাকে।",
          },
          {
            title: "আত্মবিশ্বাসে compare",
            description: "ঝুঁকি বেশি বা শব্দচয়ন গুরুত্বপূর্ণ হলে সমান্তরাল উত্তর চালান।",
          },
          {
            title: "প্ল্যান-সচেতন অ্যাক্সেস",
            description: "যোগ্য Eury প্ল্যানে Claude — ব্যবহার এক জায়গায় ট্র্যাক।",
          },
        ],
        modelsLabel: "উপলব্ধ মডেল",
        modelsHeadline: "Eury-তে Anthropic মডেল",
        modelsLead: "কাজের জন্য সঠিক Claude বেছে নিন — উপলব্ধতা প্ল্যান ও মডেল মেনুর উপর নির্ভর করে।",
        strengthsLabel: "সবচেয়ে ভালো",
        previewLabel: "কথোপকথন প্রিভিউ",
        modelTags: ["দীর্ঘ কনটেক্সট", "বিশ্লেষণ", "সাবধানে ড্রাফট"],
        catalogModels: [
          {
            name: "Claude Opus 4.6",
            badge: "ফ্ল্যাগশিপ",
            description: "দীর্ঘ এজেন্ট রান, কোডিং ও কঠিন knowledge work-এর শীর্ষ Anthropic টায়ার।",
            tags: ["এজেন্ট", "যুক্তি", "মান"],
          },
          {
            name: "Claude Sonnet 4.6",
            badge: "ভারসাম্য",
            description: "লেখা, কোড, computer use ও দৈনন্দিন প্রোডাকশনে গতি-মানের সেরা মিশ্রণ।",
            tags: ["লেখা", "কোড", "বিশ্লেষণ"],
          },
          {
            name: "Claude Haiku 4.5",
            badge: "দ্রুত",
            description: "সারাংশ, ক্লাসিফিকেশন, রাউটিং ও উচ্চ-ভলিউম চ্যাটের দ্রুত টার্ন।",
            tags: ["গতি", "মূল্য", "চ্যাট"],
          },
        ],
        exploreCta: "মডেল গ্যালারি",
        workspaceCta: "ফ্রি শুরু করুন",
        ctaKicker: "শুরু করুন",
        ctaHeadline: "Claude ব্যবহার করুন",
        ctaHeadlineAccent: "এক AI ওয়ার্কস্পেসে",
        ctaDescription: "ফ্রি সাইন আপ করুন এবং গভীরতা দরকার হলে মডেল মেনু থেকে Anthropic বেছে নিন।",
      },
      google: {
        meta: {
          title: "Google — Eury AI-তে Gemini",
          description:
            "মাল্টিমোডাল গবেষণা, ডকুমেন্ট ও দ্রুত কাজের জন্য Eury AI-তে Google Gemini — GPT, Claude ও আরও সবকিছুর সাথে।",
        },
        label: "AI প্রোভাইডার",
        title: "Google ও Gemini",
        titleAccent: "Eury-র ভিতরে",
        intro: "গবেষণা ও দৈনন্দিন কাজের মাল্টিমোডাল ইন্টেলিজেন্স — Eury ওয়ার্কস্পেস ছাড়াই Gemini-তে স্যুইচ করুন।",
        backToProviders: "সব প্রোভাইডার",
        backToHome: "Eury-তে ফিরে যান",
        facts: [
          { value: "Gemini", label: "মাল্টিমোডাল পরিবার" },
          { value: "Docs", label: "PDF, স্লাইড ও আপলোড" },
          { value: "১×", label: "সব প্রোভাইডারের এক ওয়ার্কস্পেস" },
        ],
        capabilitiesTitle: "গবেষণার জন্য প্রস্তুত",
        capabilitiesLead: "ফাইল, ইমেজ ও প্রশ্ন মিললে Gemini জ্বলে — সব Eury চ্যাট থেকে।",
        capabilities: [
          { title: "মাল্টিমোডাল ইনপুট", description: "একই কথোপকথনে ইমেজ, স্ক্রিনশট ও অ্যাটাচমেন্ট সম্পর্কে জিজ্ঞাসা।" },
          { title: "ডকুমেন্ট ওয়ার্কফ্লো", description: "দীর্ঘ PDF ও ডেক ডাইজেস্ট; সারাংশ ও টেবিলে তথ্য তুলুন।" },
          { title: "দ্রুত সাধারণ কাজ", description: "অন্য মডেলের পাশাপাশি দ্রুত brainstorm, আউটলাইন ও ইটারেট।" },
        ],
        highlightsTitle: "কেন Eury-তে Gemini",
        highlightsLead: "যেখানে আপনি চ্যাট, কোড ও compare করেন সেখানেই Google-র মডেল।",
        highlights: [
          { title: "একীভূত আপলোড", description: "বাকি Eury থ্রেডের মতো একই ফাইল পাইপলাইন।" },
          { title: "সহজ হ্যান্ডঅফ", description: "Gemini-তে গবেষণা শুরু, এক প্রজেক্টে Claude বা GPT দিয়ে শেষ।" },
          { title: "সহজ বিলিং", description: "Gemini ব্যবহার Eury ক্রেডিটে যোগ — এক ইনভয়েস।" },
        ],
        modelsLabel: "উপলব্ধ মডেল",
        modelsHeadline: "Eury-তে Google মডেল",
        modelsLead: "ওয়ার্কফ্লোর জন্য Gemini বেছে নিন — প্ল্যান ও সক্রিয় মডেলের উপর নির্ভর করে।",
        strengthsLabel: "সবচেয়ে ভালো",
        previewLabel: "কথোপকথন প্রিভিউ",
        modelTags: ["মাল্টিমোডাল", "গবেষণা", "ডকুমেন্ট"],
        catalogModels: [
          {
            name: "Gemini 3 Pro",
            badge: "ফ্ল্যাগশিপ",
            description: "সর্বশেষ reasoning ও মাল্টিমোডাল ফ্ল্যাগশিপ — এজেন্টিক কাজ, কোড ও গভীর গবেষণা।",
            tags: ["মাল্টিমোডাল", "এজেন্ট", "গবেষণা"],
          },
          {
            name: "Gemini 3 Flash",
            badge: "দ্রুত",
            description: "উচ্চ ভলিউম চ্যাট ও কোডিং — শক্তিশালী price-performance ও কম লেটেন্সি।",
            tags: ["গতি", "চ্যাট", "কোড"],
          },
          {
            name: "Gemini 2.5 Flash",
            badge: "মূল্য",
            description: "ডকুমেন্ট, স্ক্রিনশট ও দৈনন্দিন প্রশ্নের দক্ষ মাল্টিমোডাল কাজ।",
            tags: ["ডকুমেন্ট", "মাল্টিমোডাল", "মূল্য"],
          },
          {
            name: "Gemini 2.5 Pro",
            badge: "Reasoning",
            description: "জটিল বিশ্লেষণ ও গঠিত আউটপুটের জন্য গভীর reasoning ও দীর্ঘ কনটেক্সট।",
            tags: ["যুক্তি", "প্ল্যানিং", "বিশ্লেষণ"],
          },
        ],
        exploreCta: "মডেল গ্যালারি",
        workspaceCta: "ফ্রি শুরু করুন",
        ctaKicker: "শুরু করুন",
        ctaHeadline: "Gemini ব্যবহার করুন",
        ctaHeadlineAccent: "এক AI ওয়ার্কস্পেসে",
        ctaDescription: "ফ্রি অ্যাকাউন্ট খুলুন এবং সেকেন্ডের মধ্যে মডেল পিকার থেকে Google বেছে নিন।",
      },
      deepseek: {
        meta: {
          title: "DeepSeek — Eury AI-তে কোডিং মডেল",
          description:
            "শক্তিশালী টেকনিক্যাল সমাধান ও কোডিংয়ের জন্য Eury AI-তে DeepSeek — GPT, Claude ও Gemini-র পাশে।",
        },
        label: "AI প্রোভাইডার",
        title: "DeepSeek",
        titleAccent: "Eury-র ভিতরে",
        intro: "কোড ও ডিবাগিংয়ের জন্য টিউন করা টেকনিক্যাল মডেল — ক্রেডিট বাঁচিয়ে শক্তিশালী উত্তর চাইলে আদর্শ।",
        backToProviders: "সব প্রোভাইডার",
        backToHome: "Eury-তে ফিরে যান",
        facts: [
          { value: "Code", label: "প্রধান শক্তি" },
          { value: "Value", label: "ভারী ব্যবহারে কার্যকর" },
          { value: "১×", label: "সব প্রোভাইডারের এক ওয়ার্কস্পেস" },
        ],
        capabilitiesTitle: "ইঞ্জিনিয়ারিং ফোকাস",
        capabilitiesLead: "স্ট্যাক ট্রেস থেকে রিফ্যাক্টর — কাজ টেকনিক্যাল হলে DeepSeek প্রথম পছন্দ।",
        capabilities: [
          { title: "ডিবাগিং", description: "এরর ও লগ পেস্ট; লক্ষ্যযুক্ত ফিক্স ও ব্যাখ্যা।" },
          { title: "ইমপ্লিমেন্টেশন", description: "ফিচার, API ও টেস্টের স্ক্যাফোল্ডিং — স্পষ্ট, সংক্ষিপ্ত আউটপুট।" },
          { title: "শিপ করার আগে compare", description: "শিপ করার আগে compare মোডে DeepSeek ও GPT পাশাপাশি।" },
        ],
        highlightsTitle: "ডেভেলপাররা কেন DeepSeek",
        highlightsLead: "কোডের জন্য শক্তিশালী দ্বিতীয় মতামত — আরেকটি ভেন্ডর অ্যাকাউন্ট ছাড়াই।",
        highlights: [
          { title: "Eury Desktop-বান্ধব", description: "একই রিপোতে tab-complete ও এজেন্ট ফ্লোর সাথে DeepSeek উত্তর।" },
          { title: "খরচ-সচেতন রান", description: "টেকনিক্যাল প্রম্পটে উচ্চ ভলিউম ইটারেশনের জন্য দারুণ।" },
          { title: "এক মডেল মেনু", description: "কাজ টেকনিক্যাল হলে থ্রেডের মাঝে DeepSeek-এ স্যুইচ।" },
        ],
        modelsLabel: "উপলব্ধ মডেল",
        modelsHeadline: "Eury-তে DeepSeek মডেল",
        modelsLead: "কোডিং ও বিশ্লেষণের টেকনিক্যাল মডেল — Eury প্ল্যান অনুযায়ী উপলব্ধ।",
        strengthsLabel: "সবচেয়ে ভালো",
        previewLabel: "কথোপকথন প্রিভিউ",
        modelTags: ["টেকনিক্যাল", "মূল্য", "ডিবাগিং"],
        catalogModels: [
          {
            name: "DeepSeek V3.2",
            badge: "সাধারণ",
            description: "এজেন্টিক টুল ব্যবহারসহ উন্মুক্ত উত্তরসূরি — কোডিং, বিশ্লেষণ ও মানসম্মত মূল্যে চ্যাট।",
            tags: ["কোড", "এজেন্ট", "মূল্য"],
          },
          {
            name: "DeepSeek R1-0528",
            badge: "Reasoning",
            description: "উন্নত বেঞ্চমার্ক, JSON আউটপুট ও ফাংশন কলিংসহ আপডেটেড reasoning মডেল।",
            tags: ["যুক্তি", "গণিত", "টুল"],
          },
          {
            name: "DeepSeek V3.2-Speciale",
            badge: "ফ্রন্টিয়ার",
            description: "প্রতিযোগিতামূলক গণিত, কোড ও গবেষণার জন্য সর্বোচ্চ reasoning গভীরতা।",
            tags: ["ফ্রন্টিয়ার", "যুক্তি", "গবেষণা"],
          },
        ],
        exploreCta: "মডেল গ্যালারি",
        workspaceCta: "ফ্রি শুরু করুন",
        ctaKicker: "শুরু করুন",
        ctaHeadline: "DeepSeek ব্যবহার করুন",
        ctaHeadlineAccent: "এক AI ওয়ার্কস্পেসে",
        ctaDescription: "ফ্রি শুরু করুন এবং পরের কোডিং সেশনের জন্য মডেল তালিকা থেকে DeepSeek বেছে নিন।",
      },
      xai: {
        meta: {
          title: "xAI — Eury AI-তে Grok",
          description:
            "দ্রুত উত্তর, brainstorming ও exploration-এর জন্য Eury AI-তে xAI-র Grok — অন্য প্রোভাইডার এক ক্লিক দূরে।",
        },
        label: "AI প্রোভাইডার",
        title: "xAI ও Grok",
        titleAccent: "Eury-র ভিতরে",
        intro:
          "দ্রুত, exploratory ইন্টেলিজেন্স brainstorming ও ফাস্ট টার্নের জন্য — Grok GPT, Claude ও Gemini-র পাশে Eury-তে।",
        backToProviders: "সব প্রোভাইডার",
        backToHome: "Eury-তে ফিরে যান",
        facts: [
          { value: "Grok", label: "দ্রুত সহায়ক" },
          { value: "Explore", label: "Brainstorm ও ইটারেট" },
          { value: "১×", label: "সব প্রোভাইডারের এক ওয়ার্কস্পেস" },
        ],
        capabilitiesTitle: "গতি ও অন্বেষণ",
        capabilitiesLead: "দ্রুত আইডিয়া ও তীক্ষ্ণ উত্তর চাইলে — একই চ্যাট UI-তে Grok স্বাভাবিক পছন্দ।",
        capabilities: [
          { title: "দ্রুত উত্তর", description: "FAQ, সংজ্ঞা ও দ্রুত স্পষ্টতার জন্য ছোট চক্র।" },
          { title: "Brainstorming", description: "কনটেক্সট স্যুইচ ছাড়াই অ্যাঙ্গেল, শিরোনাম ও ক্যাম্পেইন আইডিয়া।" },
          { title: "হালকা গবেষণা", description: "দ্রুত টপিক explore, প্রয়োজনে Gemini বা Claude দিয়ে গভীরে যান।" },
        ],
        highlightsTitle: "কেন Grok চেষ্টা করবেন",
        highlightsLead: "আরেকটি স্ট্যান্ডঅ্যালোন অ্যাপে না গিয়ে xAI-র মডেল এক্সপেরিমেন্ট করুন।",
        highlights: [
          { title: "তাৎক্ষণিক স্যুইচ", description: "কাজ বদলালে Grok থেকে GPT বা Claude-এ ঝাপ।" },
          { title: "শেয়ার্ড ইতিহাস", description: "প্রোডাকশন কাজের পাশাপাশি প্রজেক্টে exploratory চ্যাট রাখুন।" },
          { title: "অন্তর্ভুক্ত অ্যাক্সেস", description: "যোগ্য প্ল্যানে Grok — একীভূত ব্যবহার ট্র্যাকিং।" },
        ],
        modelsLabel: "উপলব্ধ মডেল",
        modelsHeadline: "Eury-তে xAI মডেল",
        modelsLead: "দ্রুত চ্যাট ও exploration-এর Grok ভেরিয়েন্ট — প্ল্যান ও মডেল মেনু অনুযায়ী।",
        strengthsLabel: "সবচেয়ে ভালো",
        previewLabel: "কথোপকথন প্রিভিউ",
        modelTags: ["দ্রুত উত্তর", "Brainstorm", "Explore"],
        catalogModels: [
          {
            name: "Grok 4.7",
            badge: "ফ্ল্যাগশিপ",
            description: "কোডিং, এজেন্টিক কাজ ও knowledge work-এর সর্বশেষ xAI ফ্রন্টিয়ার — নেটিভ টুল সহ।",
            tags: ["কোড", "এজেন্ট", "চ্যাট"],
          },
          {
            name: "Grok 4.6",
            badge: "এজেন্ট",
            description: "দীর্ঘ চলমান এজেন্ট ও বহু-ধাপ ওয়ার্কফ্লোর জন্য টিউন করা মডেল।",
            tags: ["এজেন্ট", "প্ল্যানিং", "Explore"],
          },
          {
            name: "Grok 4.5",
            badge: "কোড",
            description: "গভীরভাবে টেকনিক্যাল কাজে ইমপ্লিমেন্টেশন ও রিফ্যাক্টরিং সহায়তা।",
            tags: ["কোড", "ডিবাগ", "গতি"],
          },
        ],
        exploreCta: "মডেল গ্যালারি",
        workspaceCta: "ফ্রি শুরু করুন",
        ctaKicker: "শুরু করুন",
        ctaHeadline: "Grok ব্যবহার করুন",
        ctaHeadlineAccent: "এক AI ওয়ার্কস্পেসে",
        ctaDescription: "ফ্রি অ্যাকাউন্ট খুলুন এবং exploration শুরু করতে মডেল মেনু থেকে xAI বেছে নিন।",
      },
    },
    about: {
      meta: {
        title: "আমাদের সম্পর্কে — Eury AI",
        description:
          "Eury AI কেন বানিয়েছি জানুন — GPT, Claude, Gemini, DeepSeek, Grok সহ এক সাশ্রয়ী ওয়ার্কস্পেসে আধুনিক টিম কীভাবে AI দিয়ে কাজ করে।",
        keywords: ["Eury AI সম্পর্কে", "AI ওয়ার্কস্পেস", "মাল্টি-মডেল AI", "GPT Claude Gemini"],
      },
      label: "কোম্পানি",
      title: "Eury সম্পর্কে",
      titleAccent: "আপনার কাজের ধরনের জন্য",
      intro:
        "আলাদা সাবস্ক্রিপশন ও অ্যাপ ঘোরানো বন্ধ করতে আমরা Eury AI বানিয়েছি — এক ওয়ার্কস্পেস, সব প্রধান মডেল, স্থানীয় চেকআউট যেটা আপনার মতো কাজ করে।",
      backToHome: "Eury-তে ফিরে যান",
      exploreCta: "প্রোডাক্ট দেখুন",
      workspaceCta: "ফ্রি শুরু করুন",
      missionTitle: "আমাদের মিশন",
      missionLead:
        "চ্যাট, কোড, মডেল তুলনা ও প্রজেক্ট — সব এক পণ্যে; অসংখ্য টুলের খরচ ও জটিলতা ছাড়াই বিশ্বমানের AI সবার কাছে পৌঁছে দেওয়া।",
      journeyTitle: "আমরা কেন আছি",
      journeyLead: "হোমপেজের একই গল্প — টুকরো টুকরো টুল, আপনার সেরা কাজের এক ঠিকানা।",
      exploreTitle: "প্রোডাক্ট দেখুন",
      exploreLinks: [
        { title: "ফিচার", description: "চ্যাট, কোড, বিশ্লেষণ ও আরও।", href: "/#features" },
        { title: "AI মডেল", description: "এক ক্লিকে প্রোভাইডার বদলান।", href: "/#systems" },
        { title: "মূল্য", description: "ফ্রি শুরু, প্রস্তুত হলে আপগ্রেড।", href: "/pricing" },
        { title: "তুলনা", description: "Eury কীভাবে এগিয়ে দেখুন।", href: "/compare" },
      ],
      ctaKicker: "শুরু করুন",
      ctaHeadline: "প্রস্তুত?",
      ctaHeadlineAccent: "এক AI ওয়ার্কস্পেসে কাজ করতে?",
      ctaDescription: "ডেভেলপার, শিক্ষার্থী ও দলের সাথে যোগ দিন। ফ্রি শুরু করুন — স্থানীয় পেমেন্টে আপগ্রেড করুন।",
      sections: [],
    },
    viewPricing: {
      meta: {
        title: "মূল্য — Eury AI",
        description:
          "Free, Pro, Pro+, Ultra ও Teams প্ল্যান তুলনা করুন। GPT, Claude, Gemini, DeepSeek, Grok সহ এক সাবস্ক্রিপশন — স্থানীয় পেমেন্টে চেকআউট।",
        keywords: ["Eury AI মূল্য", "AI সাবস্ক্রিপশন", "AI প্ল্যান", "Teams বিলিং"],
      },
      label: "মূল্য",
      title: "শক্তিশালী AI।",
      titleAccent: "সাশ্রয়ী মূল্য",
      titleAccentLine2: "লুকানো ফি নেই।",
      intro:
        "ফ্রি শুরু করুন, তারপর বেশি মডেল, স্পিড ও ফিচার দরকার হলে আপগ্রেড করুন। লুকানো ফি নেই — যেকোনো সময় বাতিল বা প্ল্যান বদলান।",
      navPlans: "প্ল্যান",
      navCompare: "তুলনা",
      navFaq: "FAQ",
      plansKicker: "প্ল্যান বেছে নিন",
      plansCta: "প্ল্যান দেখুন",
      highlights: [
        {
          title: "সব leading মডেল",
          description: "এক ওয়ার্কস্পেস থেকে GPT, Claude, Gemini, DeepSeek, Grok ও আরও অনেক কিছু।",
        },
        {
          title: "স্থানীয় চেকআউট",
          description: "স্থানীয় পেমেন্ট — আন্তর্জাতিক কার্ডের দরকার নেই।",
        },
        {
          title: "যেকোনো সময় বাতিল",
          description: "লক-ইন ছাড়াই আপগ্রেড, ডাউনগ্রেড বা বাতিল করুন।",
        },
        {
          title: "প্রাইভেসি-ফোকাসড",
          description: "কাজে মন দিন — এক ডজন টুলের ঝামেলা নয়।",
        },
      ],
      ctaKicker: "শুরু করুন",
      ctaHeadline: "প্ল্যান বেছে",
      ctaHeadlineAccent: "কয়েক মিনিটে শুরু করুন",
      ctaDescription: "ফ্রি অ্যাকাউন্ট খুলুন, ওয়ার্কস্পেস দেখুন, প্রস্তুত হলে আপগ্রেড করুন।",
    },
    compare: {
      meta: {
        title: "তুলনা — Eury AI বনাম আলাদা AI টুল",
        description:
          "এক Eury AI ওয়ার্কস্পেস কীভাবে একাধিক সাবস্ক্রিপশন ও অ্যাপের চেয়ে এগিয়ে — খরচ, মডেল ও ওয়ার্কফ্লো এক জায়গায়।",
        keywords: ["AI তুলনা", "Eury AI বনাম ChatGPT", "মাল্টি-মডেল ওয়ার্কস্পেস", "AI সাবস্ক্রিপশন সাশ্রয়"],
      },
      label: "তুলনা",
      title: "এক ওয়ার্কস্পেস",
      titleAccent: "স্ট্যাককে হারায়",
      intro:
        "চারটি সাবস্ক্রিপশন ও অ্যাপের মধ্যে কপি-পেস্ট বন্ধ করুন। Eury মডেল, ইতিহাস ও চেকআউট এক জায়গায় নিয়ে আসে।",
      tableCta: "তুলনা দেখুন",
      tableKicker: "পাশাপাশি",
      savingsLabel: "গড় মাসিক খরচ",
      savingsHeadline: "৳৫,০০০+ সাশ্রয়",
      highlightsTitle: "টিম কেন বদলায়",
      highlightsLead: "প্রথম দিন থেকেই একই সুবিধা — অতিরিক্ত ইন্টিগ্রেশনের ঝামেলা নয়।",
      highlights: [
        {
          title: "এক বিল, সব মডেল",
          description: "GPT, Claude, Gemini, DeepSeek, Grok — এক ক্লিকে বদলান।",
        },
        {
          title: "একীভূত ইতিহাস",
          description: "অ্যাপ জুড়ে হারানো থ্রেড নয় — এক ওয়ার্কস্পেসে খুঁজুন ও চালিয়ে যান।",
        },
        {
          title: "দ্রুত ওয়ার্কফ্লো",
          description: "মডেল তুলনা, কোড ও ফাইল বিশ্লেষণ — টুল বদল নয়।",
        },
        {
          title: "নমনীয় প্ল্যান",
          description: "ফ্রি থেকে শুরু, Pro বা Teams — লক-ইন ছাড়াই বদলান।",
        },
      ],
      pricingBandLabel: "কনসোলিডেট করতে প্রস্তুত?",
      pricingBandTitle: "প্রতিটি ধাপের জন্য স্বচ্ছ মূল্য",
      pricingBandDescription: "Free থেকে Teams — আপনার কাজের জন্য সঠিক প্ল্যান বেছে নিন।",
      pricingCta: "মূল্য দেখুন",
      ctaKicker: "শুরু করুন",
      ctaHeadline: "স্ট্যাকের বদলে",
      ctaHeadlineAccent: "এক ওয়ার্কস্পেস",
      ctaDescription: "ফ্রি অ্যাকাউন্ট খুলুন — প্রয়োজন হলে আপগ্রেড করুন।",
    },
    blog: {
      meta: {
        title: "ব্লগ — Eury AI",
        description:
          "প্রোডাক্ট আপডেট, AI ওয়ার্কফ্লো টিপস এবং GPT, Claude, Gemini সহ এক ওয়ার্কস্পেসে কাজ করা টিমের গল্প।",
        keywords: ["Eury AI ব্লগ", "AI গাইড", "ওয়ার্কফ্লো টিপস", "Eury Desktop"],
      },
      label: "ব্লগ",
      title: "আধুনিক AI টিমের",
      titleAccent: "জন্য আইডিয়া",
      intro:
        "Eury AI-এর গভীর গাইড — চ্যাটে মডেল বদল, compare, Pro-তে ডকুমেন্ট, Eury Desktop, Teams বিলিং, ও স্থানীয় পেমেন্ট চেকআউট। ড্যাশবোর্ডে যে প্রোডাক্ট, সেই প্রোডাক্ট নিয়েই লেখা।",
      featuredLabel: "বিশেষ",
      digestKicker: "সম্পাদকের পছন্দ",
      gridTitleLine1: "গল্প ও",
      gridTitleAccent: "গাইড",
      latestLabel: "সাম্প্রতিক নিবন্ধ",
      readArticle: "নিবন্ধ পড়ুন",
      readMinutes: "মিনিট",
      backToBlog: "সব নিবন্ধ",
      categories: [
        { id: "all", label: "সব" },
        { id: "product", label: "প্রোডাক্ট" },
        { id: "workflow", label: "ওয়ার্কফ্লো" },
        { id: "engineering", label: "ইঞ্জিনিয়ারিং" },
      ],
      posts: localizeBlogPostsForBn(blogPosts),
      topicsTitle: "আমরা কী লিখি",
      topicsLead: "Eury ফিচার — চ্যাট, তুলনা, মূল্য, প্রোভাইডার ও Eury Desktop।",
      topics: [
        {
          title: "ওয়ার্কস্পেস ও মডেল",
          description: "মডেল মেনু, প্রোভাইডার পেজ, compare ও থ্রেড না হারিয়ে মডেল বদল।",
          categoryId: "workflow",
        },
        {
          title: "প্ল্যান ও চেকআউট",
          description: "Free → Pro → Teams — কখন আপগ্রেড করবেন ও স্থানীয় পেমেন্ট কীভাবে কাজ করে।",
          categoryId: "product",
        },
        {
          title: "বানান ও শিপ করুন",
          description: "ডকুমেন্ট, এক্সপোর্ট, Eury Desktop ও এক অ্যাকাউন্টে টিম নলেজ।",
          categoryId: "engineering",
        },
      ],
      onThisPage: "এই পাতায়",
      exploreTitle: "Eury দেখুন",
      exploreViewPricing: "মূল্য দেখুন",
      exploreCompare: "তুলনা করুন",
      exploreHome: "প্রোডাক্ট ট্যুর",
      ctaKicker: "শুরু করুন",
      ctaHeadline: "আইডিয়াগুলো",
      ctaHeadlineAccent: "ব্যবহারে নিন",
      ctaDescription: "ফ্রি ওয়ার্কস্পেস খুলুন — প্রস্তুত হলে আপগ্রেড করুন।",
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
      backToHome: "Eury-তে ফিরে যান",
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
      label: "VS Code এক্সটেনশন",
      title: "Eury",
      titleAccent: "VS Code-এ",
      description:
        "VS Code মার্কেটপ্লেস থেকে Eury এক্সটেনশন ইনস্টল করুন — Cursor, VSCodium ও অন্যান্য VS Code–সামঞ্জস্য এডিটরেও পাওয়া যায়। সাইডবার চ্যাট, মডেল বদল, ইনলাইন সাজেশন ও ফাইল কনটেক্সট, hub.eury.ai-এর মতোই একই Eury অ্যাকাউন্টে।",
      bullets: [
        "একটি Eury প্ল্যান: আপনার সাবস্ক্রিপশন ও শেয়ার্ড ক্রেডিট VS Code-এ কাজ করে — ওয়েব ওয়ার্কস্পেসের মতোই মডেল ও লিমিট, আলাদা সাবস্ক্রিপশন নয়।",
        "VS Code সাইডবার থেকে GPT, Claude, Gemini আরও বেছে নিন",
        "এডিটরে ইনলাইন চ্যাট ও সাজেশন — খোলা ফাইল নিয়ে সরাসরি প্রশ্ন",
        "পরিচিত VS Code: থিম, কীবাইন্ডিং, সেটিংস ও এক্সটেনশন যেমন সেট করেছেন তেমনই থাকে — Eury শুধু AI যোগ করে, এডিটরের অনুভূতি বদলায় না।",
      ],
      installCta: "VS Code-এ ইনস্টল",
      learnCta: "Eury Extension দেখুন",
      desktopNote: "VS Code-এর বাইরে এজেন্ট মোড, টার্মিনাল ও পূর্ণ ফাইলসিস্টেম দরকার?",
      desktopLink: "Eury Desktop দেখুন",
    },
  },
  vscodeExtensionPage: {
    meta: {
      title: "Eury Extension — আপনার কোড এডিটরে AI",
      description:
        "Eury এডিটর এক্সটেনশন — VS Code, Cursor ও অন্যান্য সামঞ্জস্যপূর্ণ এডিটরে ওয়েবের মতোই একই অ্যাকাউন্টে মাল্টি-মডেল AI।",
      keywords: ["Eury extension", "editor extension", "AI কোডিং", "Cursor extension", "IDE extension"],
    },
    title: "আপনার এডিটরের জন্য Eury",
    subtitle: "ওয়েব অ্যাপের মতোই মডেল ও বিলিং। বর্তমান এডিটরই রেখে সাইডবার থেকে চ্যাট।",
    desktopCta: "Eury Desktop দেখুন",
    features: [
      "এডিটরে এক সাবস্ক্রিপশন ও শেয়ার্ড ক্রেডিট",
      "ওয়ার্কস্পেস কনটেক্সটসহ মাল্টি-মডেল সাইডবার",
      "আপনার এডিটরের এক্সটেনশন মার্কেটপ্লেস থেকে ইনস্টল",
      "পূর্ণ IDE দরকার হলে একই প্ল্যানে Eury Desktop-এ উন্নীত হন",
    ],
    nav: {
      why: "কেন Extension",
      features: "ফিচার",
      howItWorks: "কিভাবে কাজ করে",
      faq: "FAQ",
      install: "ইনস্টল",
      backToEury: "Eury AI",
    },
    hero: {
      badge: "এডিটর এক্সটেনশন · আপনার IDE-তে",
      headline: "ব্রাউজার ট্যাবের",
      headlineLine2: "ঝামেলা বন্ধ করুন —",
      headlineAccent: "এডিটরেই AI।",
      subtext:
        "যে এডিটরই ব্যবহার করেন সেখানে Eury এক্সটেনশন ইনস্টল করুন — সাইডবার চ্যাট, সব leading মডেল ও ফাইল কনটেক্সট; hub.eury.ai-এর মতোই একই অ্যাকাউন্ট।",
      primaryCta: "এক্সটেনশন ইনস্টল",
      secondaryCta: "কেন ব্যবহার করবেন",
      stats: [
        { value: "১", label: "প্ল্যান সব Eury প্রোডাক্টে" },
        { value: "৫+", label: "মডেল সাইডবারে" },
        { value: "একই", label: "ক্রেডিট ওয়ার্কস্পেসে" },
      ],
    },
    whyChoose: {
      label: "কেন Extension",
      title: "আপনার মডেল ও ক্রেডিট",
      titleAccent: "এডিটরেও সাথে থাকে।",
      subtitle:
        "আলাদা সাবস্ক্রিপশন নয় — এক্সটেনশন ওয়েব অ্যাপের মতোই Eury অ্যাকাউন্ট, বিলিং ও মডেল লাইনআপ ব্যবহার করে।",
      items: [
        {
          title: "এক সাবস্ক্রিপশন সব জায়গায়",
          description:
            "এক্সটেনশন Eury AI, Desktop ও অ্যাপের মতোই একই প্ল্যান ও ক্রেডিট পুল ব্যবহার করে — আলাদা এডিটর বিল নয়।",
          wide: true,
        },
        {
          title: "তৎক্ষণাৎ মডেল বদল",
          description: "সাইডবার থেকে GPT, Claude, Gemini আরও বেছে নিন।",
          wide: false,
        },
        {
          title: "ফাইল-সচেতন উত্তর",
          description: "খোলা ফাইল নিয়ে প্রশ্ন — ব্রাউজার ট্যাবের ঝামেলা নেই।",
          wide: false,
        },
        {
          title: "আপনার সেটআপ রাখুন",
          description: "আপনার থিম, কীবাইন্ডিং ও যে এক্সটেনশনগুলো ব্যবহার করেন সেগুলো যেমন আছে তেমনই থাকে।",
          wide: false,
        },
      ],
    },
    featuresSection: {
      label: "ফিচার",
      title: "দৈনিক কোডিংয়ের জন্য",
      titleAccent: "আপনার এডিটরে তৈরি।",
      subtitle: "সাইডবার চ্যাট, দ্রুত ইনস্টল — এজেন্ট মোড দরকার হলে Eury Desktop-এ যান।",
      previewLabel: "এক্সটেনশন প্রিভিউ",
      cards: [
        {
          title: "এক প্ল্যান, শেয়ার্ড ক্রেডিট",
          description: "আপনার Eury সাবস্ক্রিপশন ও ক্রেডিট ব্যালেন্স এডিটরে কাজ করে — hub.eury.ai-এর মতোই মডেল ও লিমিট।",
          tags: ["সাবস্ক্রিপশন", "ক্রেডিট"],
        },
        {
          title: "মাল্টি-মডেল সাইডবার",
          description: "ব্রাউজার ট্যাব ছাড়াই এডিটর সাইডবার থেকে GPT, Claude, Gemini আরও বেছে নিন।",
          tags: ["মডেল", "সাইডবার"],
        },
        {
          title: "Marketplace ইনস্টল",
          description: "এক ক্লিকে আপনার এডিটরের মার্কেটপ্লেস থেকে ইনস্টল — VS Code, Cursor ও সামঞ্জস্যপূর্ণ এডিটর।",
          tags: ["ইনস্টল", "এডিটর"],
        },
        {
          title: "Eury Desktop-এ আপগ্রেড",
          description: "এজেন্ট মোড, টার্মিনাল ও পূর্ণ ফাইলসিস্টেম দরকার? একই প্ল্যানে ডেস্কটপ IDE-তে যান।",
          tags: ["ডেস্কটপ", "ঐচ্ছিক"],
        },
      ],
      callout: "এক্সটেনশন হালকা এন্ট্রি — পূর্ণ IDE চাইলে একই সাবস্ক্রিপশনে Eury Desktop আছে।",
    },
    howItWorks: {
      label: "কিভাবে কাজ করে",
      title: "ইনস্টল থেকে",
      titleAccent: "প্রথম চ্যাট পর্যন্ত।",
      description: "একবার ইনস্টল, Eury দিয়ে সাইন ইন, তারপর রিপো নিয়ে প্রশ্ন করুন।",
      livePreview: "আপনার এডিটরে লাইভ",
      steps: [
        {
          step: "০১",
          title: "ইনস্টল",
          description:
            "আপনার এডিটরের এক্সটেনশন মার্কেটপ্লেসে “Eury” খুঁজে ইনস্টল করুন (VS Code, Cursor, VSCodium ও অন্যান্য সামঞ্জস্যপূর্ণ এডিটর)।",
          features: ["Marketplace", "এক ক্লিক", "আপনার এডিটর"],
        },
        {
          step: "০২",
          title: "প্ল্যান কানেক্ট",
          description:
            "এক্সটেনশনকে আপনার Eury অ্যাকাউন্টের সাথে যুক্ত করুন — সাবস্ক্রিপশন, ক্রেডিট ও মডেল অ্যাক্সেস এডিটরে চলে আসে।",
          features: ["আপনার প্ল্যান", "শেয়ার্ড ক্রেডিট", "একই মডেল"],
        },
        {
          step: "০৩",
          title: "চ্যাট",
          description: "Eury সাইডবার খুলুন, মডেল বেছে নিন, যে ফাইল এডিট করছেন সেটা নিয়ে জিজ্ঞাসা করুন।",
          features: ["সাইডবার", "মাল্টি-মডেল", "ফাইল কনটেক্সট"],
        },
        {
          step: "০৪",
          title: "আপগ্রেড (ঐচ্ছিক)",
          description: "টার্মিনাল, এজেন্ট মোড বা পূর্ণ ফাইলসিস্টেম? একই প্ল্যানে Eury Desktop-এ যান।",
          features: ["Eury Desktop", "এজেন্ট মোড", "ঐচ্ছিক"],
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Extension সংক্রান্ত প্রশ্ন",
      description: "ইনস্টল, বিলিং ও Eury Desktop-এর সাথে সম্পর্ক — সংক্ষিপ্ত উত্তর।",
      contact: "আরও সাহায্য?",
      contactLink: "যোগাযোগ করুন",
      items: [
        {
          question: "এক্সটেনশন কি আমার Eury সাবস্ক্রিপশনে আছে?",
          answer:
            "হ্যাঁ। এডিটর এক্সটেনশন ওয়েব ওয়ার্কস্পেসের মতোই একই Eury অ্যাকাউন্ট ও মডেল অ্যাক্সেস ব্যবহার করে — আলাদা সাবস্ক্রিপশন নেই।",
        },
        {
          question: "কোন এডিটর সাপোর্ট করে?",
          answer:
            "যে এডিটরে Eury এক্সটেনশন ইনস্টল করা যায় — VS Code, Cursor, VSCodium, Windsurf ও অন্যান্য VS Code–সামঞ্জস্যপূর্ণ এডিটর।",
        },
        {
          question: "Eury Desktop থেকে কী পার্থক্য?",
          answer:
            "এক্সটেনশন আপনার বর্তমান এডিটরে AI যোগ করে। Eury Desktop পূর্ণ IDE — এজেন্ট মোড, টার্মিনাল ও গভীর ফাইলসিস্টেম টুল; একই অ্যাকাউন্ট, ভিন্ন পৃষ্ঠা।",
        },
        {
          question: "কোথা থেকে ইনস্টল করব?",
          answer: "এই পেজের এক্সটেনশন ইনস্টল বাটন ব্যবহার করুন, অথবা এডিটরের Extensions প্যানেলে Eury খুঁজুন।",
        },
      ],
    },
    cta: {
      title: "আজই আপনার এডিটরে Eury যোগ করুন",
      subtitle: "এক ক্লিকে ইনস্টল — একই মডেল, একই অ্যাকাউন্ট, একই ক্রেডিট।",
      note: "পূর্ণ IDE চান? Eury Desktop-এ এজেন্ট মোড ও টার্মিনাল আছে।",
    },
  },
  workflowsPage: {
    meta: {
      title: "Agentic Systems — Eury-তে ভিজ্যুয়াল ওয়ার্কফ্লো",
      description:
        "Eury-তে মাল্টি-স্টেপ এজেন্টিক ওয়ার্কফ্লো বানান: ট্রিগার, কোডিং ইঞ্জিন ও মডেল রাউটিং — চ্যাটের মতোই ক্রেডিটে; Student থেকে Teams পর্যন্ত প্ল্যানে স্কেল করুন।",
      keywords: ["এজেন্টিক ওয়ার্কফ্লো", "Eury অটোমেশন", "AI ওয়ার্কফ্লো", "কোডিং ইঞ্জিন"],
    },
    companionCta: "Collab দেখুন",
    companionHref: "/collab",
    nav: {
      why: "কেন Agentic Systems",
      features: "ফিচার",
      howItWorks: "কিভাবে কাজ করে",
      faq: "FAQ",
      cta: "শুরু করুন",
      backToEury: "Eury AI",
    },
    hero: {
      badge: "Eury Apps · Agentic Systems",
      headline: "মাল্টি-স্টেপ অটোমেশন",
      headlineLine2: "একই হাবে",
      headlineAccent: "যা আপনি ব্যবহার করেন।",
      subtext:
        "Apps → Agentic Systems: All agentic systems, Data structures, Templates ও + Create agentic system — চ্যাটের মতোই ক্রেডিট ও মডেল।",
      primaryCta: "ওয়ার্কস্পেসে খুলুন",
      secondaryCta: "কেন দলগুলো ব্যবহার করে",
      stats: [
        { value: "৫+", label: "Student-এ সক্রিয় সিস্টেম" },
        { value: "একই", label: "চ্যাটের ক্রেডিট" },
        { value: "Apps", label: "এক লগইন" },
      ],
    },
    features: [
      "সাইডবার: All, Templates, Data structures, Data stores, Folders",
      "ফিল্টার, সার্চ ও + Create agentic system",
      "ধাপে মডেল ও কোডিং ইঞ্জিন",
      "প্ল্যান অনুযায়ী সক্রিয় সিস্টেম সীমা",
    ],
    featuresSection: {
      label: "ফিচার",
      title: "হাব অ্যাপ",
      titleAccent: "এজেন্টিক রানের জন্য।",
      subtitle: "বাইরের টুল নয় — Agentic Systems Eury Apps-এ, ওয়ার্কস্পেসের মতোই ডার্ক শেল ও বিলিং।",
      callout: "টিমের সাথে শেয়ার্ড প্রজেক্ট? Teams-এ Collab-এর সাথে যুক্ত করুন।",
    },
    hubSection: {
      label: "Eury ওয়ার্কস্পেস",
      title: "সাইডবার থেকে খুলুন",
      titleAccent: "Apps → Agentic Systems।",
      description: "আলাদা লগইন নয় — চ্যাটের পাশেই Apps। Agentic Systems বেছে নিলে প্রোডাকশনের লিস্ট ভিউই দেখবেন।",
      bullets: [
        "Apps-এ Agentic Systems ও Collab একসাথে",
        "ব্যাক অ্যারো দিয়ে হাবে ফিরে আসা",
        "চ্যাটের মতোই এক অ্যাকাউন্ট ও বিলিং",
      ],
      primaryCta: "ওয়ার্কস্পেসে সাইন ইন",
      footnote: "টিমে কাজ করছেন?",
      appsLink: "Collab দেখুন",
      appsPath: "/collab",
    },
    surfaceBands: [
      {
        label: "ডেটা সেকশন",
        title: "Data structures",
        titleAccent: "ও data stores।",
        description: "বাম নেভের Data সেকশন লাইভ অ্যাপের মতো — স্টেপের ইনপুট/আউটপুটের স্কিমা ও স্টোর।",
        bullets: ["Data structures · Data stores", "ফোল্ডারে ক্লায়েন্ট কাজ গুছানো", "এক স্কিমা অনেক সিস্টেমে"],
      },
      {
        label: "সিস্টেম লিস্ট",
        title: "All agentic systems",
        titleAccent: "— সার্চ ও রান।",
        description:
          "টুলবারে ফিল্টার, সর্ট, Search ও + Create agentic system। Student প্ল্যানে সাধারণত ৫টি সক্রিয় সিস্টেম।",
        bullets: ["Templates · Uncategorized", "ধাপে মডেল ও কোডিং ইঞ্জিন", "Running স্ট্যাটাস"],
      },
    ],
    whyChoose: {
      label: "কেন Agentic Systems",
      title: "পুনরাবৃত্তি পাইপলাইন",
      titleAccent: "Eury ছাড়াই নয়।",
      subtitle: "ট্রিগার, স্টেপ ও টুল — চ্যাট, Desktop ও Extension-এর মতোই এক অ্যাকাউন্ট।",
      items: [
        {
          title: "এক ওয়ার্কস্পেস লগইন",
          description: "সাইডবার Apps থেকে খুলুন — আলাদা অটোমেশন সাবস্ক্রিপশন নয়।",
          wide: true,
        },
        {
          title: "প্রকৃত হাব নেভ",
          description: "Templates, Trash, Data — প্রোডাকশনের লেবেল।",
          wide: false,
        },
        {
          title: "Data structures",
          description: "একবার স্কিমা; ফোল্ডারজুড়ে রিইউজ।",
          wide: false,
        },
        {
          title: "প্ল্যান অনুযায়ী স্কেল",
          description: "Student ৫ সক্রিয়; উচ্চ টায়ারে বেশি কনকারেন্ট রান।",
          wide: false,
        },
      ],
    },
    howItWorks: {
      label: "কিভাবে কাজ করে",
      title: "সাইন-ইনের পর",
      titleAccent: "যা ট্যাপ করবেন।",
      description: "Apps → Agentic Systems থেকে ডেটা ও রান পর্যন্ত প্রকৃত UI।",
      livePreview: "Agentic Systems UI",
      stepStatus: ["No agentic systems yet", "All agentic systems", "Data structures", "Deploy checklist — Running"],
      steps: [
        {
          step: "০১",
          title: "Apps খুলুন",
          description:
            "হাবে Apps → Agentic Systems। খালি অবস্থায়: “No agentic systems yet. Create one to get started.”",
          features: ["Apps", "Agentic Systems", "Hub"],
        },
        {
          step: "০২",
          title: "তৈরি ও লিস্ট",
          description: "+ Create agentic system দিয়ে বানান; সেভ হলে All agentic systems তালিকায়।",
          features: ["Create", "Templates", "Folders"],
        },
        {
          step: "০৩",
          title: "ডেটা যোগ",
          description: "Data structures বা Data stores খুলে স্কিমা সংজ্ঞায়িত করুন।",
          features: ["Data structures", "Stores", "Schema"],
        },
        {
          step: "০৪",
          title: "রান",
          description: "লিস্ট থেকে চালান — Running স্ট্যাটাস ও ক্রেডিট ব্যবহার দেখুন।",
          features: ["Engines", "Credits", "Triggers"],
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Agentic Systems প্রশ্ন",
      description: "বিলিং, সীমা ও Collab-এর সাথে সম্পর্ক।",
      contact: "সাহায্য লাগে?",
      contactLink: "যোগাযোগ করুন",
      items: [
        {
          question: "ওয়ার্কফ্লো কি চ্যাটের মতোই ক্রেডিট খায়?",
          answer: "হ্যাঁ। প্রতিটি স্টেপ আপনার Eury AI ক্রেডিট ব্যবহার করে — আলাদা অটোমেশন সাবস্ক্রিপশন নয়।",
        },
        {
          question: "কতগুলো ওয়ার্কফ্লো চালাতে পারি?",
          answer: "সক্রিয় ওয়ার্কফ্লো সীমা প্ল্যান অনুযায়ী। বেশি দরকার হলে Student থেকে Teams পর্যন্ত আপগ্রেড করুন।",
        },
        {
          question: "কোডিং ইঞ্জিন ওয়ার্কফ্লোতে ব্যবহার করা যায়?",
          answer: "হ্যাঁ। স্টেপে ইঞ্জিন ও মডেল স্টেপ এক গ্রাফে মিশতে পারে।",
        },
        {
          question: "Collab-এর সাথে কীভাবে কাজ করে?",
          answer:
            "Collab শেয়ার্ড প্রজেক্টের জন্য; Agentic Systems পুনরাবৃত্তি কাজ অটোমেট করে — অনেক দল দুটোই এক ওয়ার্কস্পেসে ব্যবহার করে।",
        },
      ],
    },
    cta: {
      title: "আপনার সেরা ফ্লো অটোপাইলটে দিন",
      subtitle: "Eury-তে সাইন ইন করে Apps থেকে Agentic Systems খুলুন।",
      note: "নতুন? ফ্রি শুরু করুন — বেশি সক্রিয় ওয়ার্কফ্লো লাগলে আপগ্রেড করুন।",
    },
  },
  collabPage: {
    meta: {
      title: "Collab — Eury-তে শেয়ার্ড প্রজেক্ট",
      description:
        "টিমমেটকে শেয়ার্ড প্রজেক্টে আমন্ত্রণ, org knowledge সিঙ্ক ও চ্যাট/ফাইলে সহযোগিতা — Teams প্ল্যানে per-seat বিলিং।",
      keywords: ["Eury Collab", "টিম ওয়ার্কস্পেস", "শেয়ার্ড AI প্রজেক্ট", "Teams প্ল্যান"],
    },
    companionCta: "Agentic Systems দেখুন",
    companionHref: "/workflows",
    nav: {
      why: "কেন Collab",
      features: "ফিচার",
      howItWorks: "কিভাবে কাজ করে",
      faq: "FAQ",
      cta: "শুরু করুন",
      backToEury: "Eury AI",
    },
    hero: {
      badge: "Eury Apps · Collab",
      headline: "শেয়ার্ড প্রজেক্ট",
      headlineLine2: "ও ডকুমেন্ট",
      headlineAccent: "Eury Apps-এ।",
      subtext: "সাইন-ইনের পর Collab UI: Projects সাইডবার, আপলোড, + New project, টিম এডিট — Teams-এ per-seat বিলিং।",
      primaryCta: "ওয়ার্কস্পেসে খুলুন",
      secondaryCta: "কেন দলগুলো ব্যবহার করে",
      stats: [
        { value: "Teams", label: "per-seat বিলিং" },
        { value: "Docs", label: "প্রতি প্রজেক্ট" },
        { value: "Apps", label: "এক হাব লগইন" },
      ],
    },
    features: [
      "Projects সাইডবার ও + New project",
      "প্রজেক্টে ফাইল আপলোড বা ডক যোগ",
      "যেকোনো ডক দলের সাথে এডিট",
      "Teams-এ org knowledge",
    ],
    featuresSection: {
      label: "ফিচার",
      title: "সহযোগিতা",
      titleAccent: "যেখানে চ্যাট করেন।",
      subtitle: "Apps থেকে Collab পূর্ণ স্ক্রিন — Agentic Systems-এর মতোই সেশন; Teams প্ল্যানে সদস্য আমন্ত্রণ।",
      callout: "হ্যান্ডঅফ অটোমেট করতে Agentic Systems দেখুন, ফল Collab-এ শেয়ার করুন।",
    },
    hubSection: {
      label: "Eury ওয়ার্কস্পেস",
      title: "সাইডবার থেকে খুলুন",
      titleAccent: "Apps → Collab।",
      description: "Agentic Systems-এর মতোই পূর্ণ স্ক্রিন Collab — এক সেশন, Teams-এ সিট ও শেয়ার্ড প্রজেক্ট।",
      bullets: ["Apps-এ Collab এন্ট্রি", "Projects সাইডবারে +", "হেল্পার প্যারাগ্রাফ অ্যাপের মতোই"],
      primaryCta: "ওয়ার্কস্পেসে সাইন ইন",
      footnote: "অটোমেশন চান?",
      appsLink: "Agentic Systems দেখুন",
      appsPath: "/workflows",
    },
    surfaceBands: [
      {
        label: "প্রজেক্ট লিস্ট",
        title: "Documents",
        titleAccent: "প্রতি প্রজেক্টে।",
        description: "প্রজেক্ট তৈরির পর মেইনে ডক তালিকা — + Add document সহ, হাব Collab সারফেসের মতো।",
        bullets: ["সাইডবারে প্রজেক্ট বাছাই", "দলের সাথে ডক এডিট", "Teams-এ org knowledge"],
      },
      {
        label: "প্রথম প্রজেক্ট",
        title: "+ New project",
        titleAccent: "খালি স্টেট।",
        description: "“No projects yet. Create one above to get started.” ও Project name ফিল্ড — প্রোডাকশন কপির মতো।",
        bullets: ["Project name + New project বাটন", "Teams-এ ইনভাইট ও সিট", "হাব চ্যাটের মডেল প্রজেক্টেও"],
      },
    ],
    whyChoose: {
      label: "কেন Collab",
      title: "পুরো টিমের",
      titleAccent: "এক হাব।",
      subtitle: "ক্লায়েন্ট কাজ Eury-তেই — ছড়িয়ে পড়া এক্সপোর্ট বা আলাদা অ্যাকাউন্ট নয়।",
      items: [
        {
          title: "শেয়ার্ড প্রজেক্ট",
          description: "ইমেইলে আমন্ত্রণ; Teams সিটে Eury সাইন ইন।",
          wide: true,
        },
        {
          title: "ডক ও আপলোড",
          description: "ব্রিফ, রিলিজ নোট, PDF প্রজেক্টে সংরক্ষিত।",
          wide: false,
        },
        {
          title: "লাইভ এডিট",
          description: "হাব চ্যাটের মডেল দিয়ে একসাথে কাজ।",
          wide: false,
        },
        {
          title: "Teams বিলিং",
          description: "Per-seat — এক ইনভয়েসে সদস্য বাড়ান।",
          wide: false,
        },
      ],
    },
    howItWorks: {
      label: "কিভাবে কাজ করে",
      title: "Collab UI",
      titleAccent: "ধাপে ধাপে।",
      description: "Apps → Collab থেকে প্রজেক্ট, ডক ও এডিট।",
      livePreview: "Collab UI",
      stepStatus: ["No projects yet", "Acme — Q4 launch", "Documents list", "Release notes.md · synced"],
      steps: [
        {
          step: "০১",
          title: "Collab খুলুন",
          description: "Apps → Collab। প্রজেক্ট না থাকলে খালি কার্ড দেখাবে।",
          features: ["Apps", "Collab", "Projects"],
        },
        {
          step: "০২",
          title: "+ New project",
          description: "নাম লিখে + New project — সাইডবারে Projects পূর্ণ হয়।",
          features: ["Project name", "New project", "Sidebar"],
        },
        {
          step: "০৩",
          title: "ডক যোগ",
          description: "আপলোড বা নতুন ডক — Documents তালিকায়।",
          features: ["Upload", "Add document", "Files"],
        },
        {
          step: "০৪",
          title: "এডিট",
          description: "Release notes.md খুলে দলের সাথে সিঙ্কড এডিট।",
          features: ["Edit", "Members", "Chat"],
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Collab প্রশ্ন",
      description: "প্ল্যান, ইনভাইট ও ওয়ার্কফ্লোর সাথে সম্পর্ক।",
      contact: "Teams নিয়ে প্রশ্ন?",
      contactLink: "যোগাযোগ করুন",
      items: [
        {
          question: "কোন প্ল্যানে Collab আছে?",
          answer:
            "Collab Teams প্ল্যানে per-seat বিলিংয়ের জন্য। সোলো টায়ারে ওয়ার্কস্পেস; শেয়ার্ড প্রজেক্ট লাগলে আপগ্রেড।",
        },
        {
          question: "ইনভাইটি আলাদা সাবস্ক্রিপশন কিনতে হবে?",
          answer: "না। তারা আপনার Teams সিট ব্যবহার করে — org-এর সাথে লিঙ্কড Eury অ্যাকাউন্ট।",
        },
        {
          question: "org-wide নলেজ শেয়ার করা যায়?",
          answer: "হ্যাঁ। org knowledge Collab প্রজেক্টে সিঙ্ক হয় যাতে রেফারেন্স একরূপ থাকে।",
        },
        {
          question: "Agentic Systems থেকে পার্থক্য?",
          answer:
            "Collab মানুষের জন্য প্রজেক্ট ও ফাইল; Agentic Systems মাল্টি-স্টেপ রান অটোমেট — দুটোই অনেক দল ব্যবহার করে।",
        },
      ],
    },
    cta: {
      title: "টিমকে এক Eury প্রজেক্টে নিয়ে আসুন",
      subtitle: "Teams শুরু করুন বা সাইন ইনের পর Apps থেকে Collab খুলুন।",
      note: "সোলো Free/Pro? ওয়ার্কস্পেস এক্সপ্লোর করুন — শেয়ার্ড প্রজেক্ট লাগলে আপগ্রেড।",
    },
  },
  euryAiPage: {
    meta: {
      title: "Eury AI — এক চ্যাটে সব leading মডেল",
      description:
        "GPT, Claude, Gemini, DeepSeek ও Grok-এর সাথে এক থ্রেডে চ্যাট করুন। কথোপকথনের মাঝেই মডেল বদলান, ফাইল সংযুক্ত করুন — একটি সাবস্ক্রিপশনে।",
      keywords: ["Eury AI", "মাল্টি-মডেল চ্যাট", "AI ওয়ার্কস্পেস", "AI মডেল বদলান"],
    },
    companionCta: "Model Compare দেখুন",
    companionHref: "/work/model-compare",
    nav: {
      why: "কেন Eury AI",
      features: "ফিচার",
      howItWorks: "কিভাবে কাজ করে",
      faq: "FAQ",
      cta: "শুরু করুন",
      backToEury: "Eury AI",
    },
    hero: {
      badge: "Eury Workspace · Eury AI",
      headline: "সব leading মডেল",
      headlineLine2: "এক চ্যাটে,",
      headlineAccent: "এক সাবস্ক্রিপশনে।",
      subtext:
        "মূল Eury ওয়ার্কস্পেস: কথোপকথনের মাঝেই GPT, Claude, Gemini, DeepSeek ও Grok বদলান, ফাইল সংযুক্ত করুন — ইতিহাস থাকে এক থ্রেডে।",
      primaryCta: "ওয়ার্কস্পেস খুলুন",
      secondaryCta: "কেন Eury AI",
      stats: [
        { value: "৫০+", label: "মডেল এক ওয়ার্কস্পেসে" },
        { value: "১", label: "শেয়ার্ড চ্যাট ইতিহাস" },
        { value: "Auto", label: "সেরা মডেল রাউটিং" },
      ],
    },
    features: [
      "কনটেক্সট না হারিয়ে চ্যাটের মাঝে মডেল বদল",
      "সব প্রোভাইডারের জন্য এক ইতিহাস",
      "PDF, স্প্রেডশিট ও ছবি থ্রেডের ভেতরেই পড়া",
      "পিন, ফোল্ডার ও সব চ্যাটে সার্চ",
    ],
    featuresSection: {
      label: "ফিচার",
      title: "এক থ্রেড।",
      titleAccent: "সব মডেল।",
      subtitle: "প্রতিটি মেসেজে মডেল বাছুন বা Auto-কে বাছতে দিন — কথোপকথন, ফাইল ও ক্রেডিট থাকে এক জায়গায়।",
      callout: "আগে মডেল যাচাই করতে চান? Model Compare দেখুন, তারপর সেরা উত্তর মূল চ্যাটে রাখুন।",
    },
    whyChoose: {
      label: "কেন Eury AI",
      title: "ট্যাব বদল বন্ধ করুন।",
      titleAccent: "উত্তর পান সরাসরি।",
      subtitle: "ডেভেলপার, শিক্ষার্থী ও ফ্রিল্যান্সাররা চারটি টুলের খরচ ও প্রম্পট কপি-পেস্ট থেকে মুক্তি পান।",
      items: [
        {
          title: "চ্যাটের মাঝে মডেল বদল",
          description: "Claude দিয়ে শুরু, GPT দিয়ে চালিয়ে যান — পুরো থ্রেড সাথে থাকে।",
          wide: true,
        },
        {
          title: "এক শেয়ার্ড ইতিহাস",
          description: "সব প্রোভাইডার একই কথোপকথন স্টোরে লেখে — এক জায়গা থেকে সার্চ।",
          wide: true,
        },
        {
          title: "থ্রেডে ফাইল",
          description: "একবার আপলোড; প্রতিটি মডেল একই PDF, শিট ও ছবি পড়ে।",
          wide: false,
        },
        {
          title: "Auto রাউটিং",
          description: "বাছতে না চাইলে Eury প্রতি মেসেজে সেরা মডেল বেছে নেয়।",
          wide: false,
        },
        {
          title: "এক সাবস্ক্রিপশন",
          description: "স্থানীয় পেমেন্ট পেমেন্টসহ প্ল্যান — অনেক বিলের বদলে একটি।",
          wide: false,
        },
      ],
    },
    howItWorks: {
      label: "কিভাবে কাজ করে",
      title: "Eury AI",
      titleAccent: "ধাপে ধাপে।",
      description: "খালি চ্যাট থেকে মডেল বদল ও ফাইল পড়া — সব এক থ্রেডে।",
      livePreview: "Eury AI",
      stepStatus: ["নতুন চ্যাট", "Claude Sonnet নির্বাচিত", "GPT-4o-তে বদল", "Contract_v3.pdf সংযুক্ত"],
      steps: [
        {
          step: "০১",
          title: "চ্যাট শুরু করুন",
          description: "Eury AI খুলে যেকোনো কিছু জিজ্ঞেস করুন — বা সাজেশন বেছে নিন।",
          features: ["নতুন চ্যাট", "সাজেশন", "Auto"],
        },
        {
          step: "০২",
          title: "মডেল বাছুন",
          description: "মডেল পিকার খুলে GPT, Claude, Gemini, DeepSeek বা Grok বেছে নিন।",
          features: ["মডেল পিকার", "৫০+ মডেল", "Best fit"],
        },
        {
          step: "০৩",
          title: "থ্রেডের মাঝে বদলান",
          description: "যখন খুশি মডেল বদলান — কথোপকথন ও কনটেক্সট অক্ষত থাকে।",
          features: ["একই থ্রেড", "শেয়ার্ড ইতিহাস", "কপি-পেস্ট নয়"],
        },
        {
          step: "০৪",
          title: "ফাইল আনুন",
          description: "PDF বা শিট যোগ করুন; প্রতিটি মডেল Library থেকে থ্রেডেই পড়ে।",
          features: ["আপলোড", "Library", "থ্রেডে"],
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Eury AI প্রশ্ন",
      description: "মডেল, ইতিহাস, ফাইল ও প্ল্যাটফর্মের বাকি অংশের সাথে সম্পর্ক।",
      contact: "আরও জানতে চান?",
      contactLink: "যোগাযোগ করুন",
      items: [
        {
          question: "কোন মডেল ব্যবহার করা যায়?",
          answer: "GPT, Claude, Gemini, DeepSeek ও Grok পরিবার — মোট ৫০+ মডেল, একই Eury অ্যাকাউন্ট ও ক্রেডিটে।",
        },
        {
          question: "মডেল বদলালে কনটেক্সট হারাই?",
          answer: "না। মেসেজ এক থ্রেডে থাকে, তাই পরের মডেল একই কথোপকথন ও সংযুক্ত ফাইল দেখে।",
        },
        {
          question: "এডিটরেও কি একই অ্যাকাউন্ট চলে?",
          answer: "হ্যাঁ। Eury Desktop ও VS Code এক্সটেনশন একই লগইন, ক্রেডিট ও মডেল তালিকা ব্যবহার করে।",
        },
        {
          question: "Model Compare থেকে পার্থক্য কী?",
          answer:
            "Eury AI আপনার প্রতিদিনের থ্রেড। Model Compare একই প্রম্পট একসাথে কয়েকটি মডেলে পাঠায় যাতে আগে সেরা উত্তর বাছতে পারেন।",
        },
      ],
    },
    cta: {
      title: "আজই সব leading মডেলের সাথে চ্যাট করুন",
      subtitle: "ফ্রি অ্যাকাউন্ট খুলে কয়েক সেকেন্ডে Eury AI চালু করুন।",
      note: "অ্যাকাউন্ট আছে? সাইন ইন করে শেষ থ্রেড থেকে চালিয়ে যান।",
    },
  },
  modelComparePage: {
    meta: {
      title: "Model Compare — এক প্রম্পট, পাশাপাশি উত্তর",
      description:
        "GPT, Claude, Gemini ও আরও মডেলে একই প্রম্পট পাঠান। কোথায় মিল-অমিল দেখুন, সেরা উত্তর মূল চ্যাটে রাখুন।",
      keywords: ["Model Compare", "AI মডেল তুলনা", "পাশাপাশি AI", "GPT বনাম Claude"],
    },
    companionCta: "Projects & Memory দেখুন",
    companionHref: "/work/projects-memory",
    nav: {
      why: "কেন Compare",
      features: "ফিচার",
      howItWorks: "কিভাবে কাজ করে",
      faq: "FAQ",
      cta: "শুরু করুন",
      backToEury: "Eury AI",
    },
    hero: {
      badge: "Eury Workspace · Model Compare",
      headline: "এক প্রম্পট,",
      headlineLine2: "সব মডেল,",
      headlineAccent: "এক স্পষ্ট বিজয়ী।",
      subtext:
        "একবার জিজ্ঞেস করুন, GPT, Claude ও Gemini-র উত্তর পাশাপাশি পড়ুন। কোথায় মিল-অমিল দেখে সেরা উত্তর মূল চ্যাটে রাখুন।",
      primaryCta: "Compare চালু করুন",
      secondaryCta: "কেন Model Compare",
      stats: [
        { value: "৪", label: "প্রতি প্রম্পটে মডেল" },
        { value: "১", label: "প্রম্পট, সমান্তরাল উত্তর" },
        { value: "একই", label: "চ্যাটের ক্রেডিট" },
      ],
    },
    features: [
      "এক প্রম্পটে দুই থেকে চারটি মডেল তুলনা",
      "মিলের সংকেতসহ সমান্তরাল কলাম",
      "বিজয়ী রেখে Chat-এ চালিয়ে যান",
      "কোডিং, লেখা ও গবেষণায় দারুণ",
    ],
    featuresSection: {
      label: "ফিচার",
      title: "সেকেন্ডে বেঞ্চমার্ক,",
      titleAccent: "আত্মবিশ্বাসে সিদ্ধান্ত।",
      subtitle: "কোন মডেল কাজের জন্য সেরা অনুমান করবেন না। লম্বা থ্রেডে যাওয়ার আগে টোন, গতি ও মান তুলনা করুন।",
      callout: "মডেল আগেই জানেন? Eury AI খুলে এক থ্রেডে চ্যাট চালিয়ে যান।",
    },
    whyChoose: {
      label: "কেন Model Compare",
      title: "সেরা উত্তর বাছুন,",
      titleAccent: "প্রথমটি নয়।",
      subtitle: "ভিন্ন মডেল ভিন্ন কাজে ভালো — বিনিয়োগের আগেই Compare দেখায় কোনটি।",
      items: [
        {
          title: "পাশাপাশি কলাম",
          description: "প্রতিটি মডেল একই প্রম্পটে একসাথে উত্তর দেয়, ফারাক স্পষ্ট।",
          wide: true,
        },
        {
          title: "এক নজরে মিল",
          description: "কোথায় মিল, কোথায় অমিল — আপনার জন্য চিহ্নিত।",
          wide: true,
        },
        {
          title: "বিজয়ী রাখুন",
          description: "সেরা উত্তর সরাসরি মূল Chat-এ পাঠিয়ে চালিয়ে যান।",
          wide: false,
        },
        {
          title: "যেকোনো কাজ",
          description: "কোডিং, লেখা, গবেষণা, অনুবাদ — আপনার আসল কাজে তুলনা করুন।",
          wide: false,
        },
        {
          title: "একই ক্রেডিট",
          description: "Compare চ্যাটের মতোই ক্রেডিট ও প্ল্যানে চলে — আলাদা অ্যাড-অন নয়।",
          wide: false,
        },
      ],
    },
    howItWorks: {
      label: "কিভাবে কাজ করে",
      title: "Model Compare",
      titleAccent: "ধাপে ধাপে।",
      description: "খালি compare চ্যাট থেকে মূল থ্রেডে বিজয়ী উত্তর পর্যন্ত।",
      livePreview: "Model Compare",
      stepStatus: ["নতুন compare চ্যাট", "৩টি মডেল নির্বাচিত", "High agreement", "Claude বিজয়ী"],
      steps: [
        {
          step: "০১",
          title: "Compare খুলুন",
          description: "ওয়ার্কস্পেস Compare মোডে নিয়ে নতুন compare চ্যাট শুরু করুন।",
          features: ["Compare মোড", "নতুন চ্যাট", "ওয়ার্কস্পেস"],
        },
        {
          step: "০২",
          title: "মডেল বাছুন",
          description: "সর্বোচ্চ চারটি মডেল বেছে একটি প্রম্পট লিখুন।",
          features: ["সর্বোচ্চ ৪", "এক প্রম্পট", "যেকোনো মডেল"],
        },
        {
          step: "০৩",
          title: "পাশাপাশি পড়ুন",
          description: "উত্তর সমান্তরাল কলামে আসে, নিচে মিলের সারাংশ।",
          features: ["সমান্তরাল", "মিল", "পার্থক্য"],
        },
        {
          step: "০৪",
          title: "বিজয়ী রাখুন",
          description: "সেরা উত্তর বেছে মূল Chat-এ কথোপকথন চালিয়ে যান।",
          features: ["বিজয়ী", "চালিয়ে যান", "একই থ্রেড"],
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Model Compare প্রশ্ন",
      description: "মডেল, ক্রেডিট ও Eury-র বাকি অংশের সাথে Compare-এর সম্পর্ক।",
      contact: "বাছতে সাহায্য চান?",
      contactLink: "যোগাযোগ করুন",
      items: [
        {
          question: "কতটি মডেল তুলনা করা যায়?",
          answer: "এক প্রম্পটে সর্বোচ্চ চারটি মডেল, সমান্তরাল কলামে পাশাপাশি।",
        },
        {
          question: "Compare-এ কি বাড়তি খরচ?",
          answer: "না। চ্যাটের মতোই ক্রেডিট লাগে — প্রতিটি মডেল রান সাধারণ মেসেজের মতো গোনা হয়।",
        },
        {
          question: "একটি উত্তর রেখে চ্যাট চালানো যায়?",
          answer: "হ্যাঁ। বিজয়ী বেছে মূল Chat-এ চালিয়ে যান — নির্বাচিত উত্তর কনটেক্সট হিসেবে সাথে যায়।",
        },
        {
          question: "Eury AI-তে মডেল বদল থেকে পার্থক্য?",
          answer:
            "মডেল বদলালে পরের উত্তরদাতা বদলায়। Compare একই প্রশ্ন একসাথে কয়েকটি মডেলকে করে, যাতে আগে বিচার করতে পারেন।",
        },
      ],
    },
    cta: {
      title: "প্রতিটি প্রম্পটের সেরা মডেল খুঁজুন",
      subtitle: "ওয়ার্কস্পেস থেকে Compare খুলে সেকেন্ডে পার্থক্য দেখুন।",
      note: "Eury-তে নতুন? ফ্রি শুরু করে নিজের প্রম্পটে Compare চেষ্টা করুন।",
    },
  },
  projectMemoryPage: {
    meta: {
      title: "Projects & Memory — গোছানো AI কাজ যা মনে রাখে",
      description:
        "ক্লায়েন্ট বা কোর্স অনুযায়ী চ্যাট সাজান, স্থায়ী নির্দেশনা দিন, আর Eury জরুরি তথ্য মনে রাখুক — প্রতিটি নতুন কথোপকথন শুরু হোক কনটেক্সট নিয়ে।",
      keywords: ["AI প্রজেক্ট", "AI মেমরি", "স্থায়ী নির্দেশনা", "Eury Projects"],
    },
    companionCta: "Eury AI দেখুন",
    companionHref: "/work/eury-ai",
    nav: {
      why: "কেন Projects & Memory",
      features: "ফিচার",
      howItWorks: "কিভাবে কাজ করে",
      faq: "FAQ",
      cta: "শুরু করুন",
      backToEury: "Eury AI",
    },
    hero: {
      badge: "Eury Workspace · Projects & Memory",
      headline: "যে প্রজেক্ট",
      headlineLine2: "মনে রাখে,",
      headlineAccent: "প্রতিটি চ্যাট শুরু কনটেক্সট নিয়ে।",
      subtext:
        "ক্লায়েন্ট বা কোর্স অনুযায়ী কথোপকথন সাজান, স্থায়ী নির্দেশনা দিন, আর Eury টোন, তারিখ, পছন্দ — সব নতুন চ্যাটে মনে রাখুক।",
      primaryCta: "Projects খুলুন",
      secondaryCta: "কেন Projects & Memory",
      stats: [
        { value: "∞", label: "প্রতি প্রজেক্টে চ্যাট" },
        { value: "Memory", label: "সেশন জুড়ে সংরক্ষিত" },
        { value: "১", label: "কনটেক্সটের এক জায়গা" },
      ],
    },
    features: [
      "পিন করা চ্যাটসহ প্রজেক্ট ফোল্ডার",
      "প্রতিটি চ্যাটে প্রযোজ্য স্থায়ী নির্দেশনা",
      "সেশন জুড়ে বহনযোগ্য মেমরি",
      "দরকারে সার্চ, এক্সপোর্ট ও শেয়ার",
    ],
    featuresSection: {
      label: "ফিচার",
      title: "কনটেক্সট যা",
      titleAccent: "আপনার সাথে চলে।",
      subtitle: "নির্দেশনা একবার দিন, বাকিটা মেমরি ভরবে। প্রজেক্টের প্রতিটি নতুন চ্যাট শুরু হয় Eury যা জানে তা নিয়ে।",
      callout: "প্রতিদিনের এক থ্রেড চান? Eury AI খুলে চলার পথে মডেল বদলান।",
    },
    whyChoose: {
      label: "কেন Projects & Memory",
      title: "বারবার বলা বন্ধ করুন।",
      titleAccent: "কনটেক্সট থেকে শুরু করুন।",
      subtitle: "ফ্রিল্যান্সার, শিক্ষার্থী ও দল ক্লায়েন্ট ও কোর্সের কাজ গুছিয়ে রাখে — বারবার বোঝানো ছাড়াই।",
      items: [
        {
          title: "প্রজেক্ট ফোল্ডার",
          description: "ক্লায়েন্ট, কোর্স বা প্রোডাক্টের জন্য এক ঠিকানা — পিন করা চ্যাট ও সার্চসহ।",
          wide: true,
        },
        {
          title: "স্থায়ী নির্দেশনা",
          description: "টোন, নিয়ম ও গার্ডরেইল প্রজেক্টের প্রতিটি চ্যাটে নিজে থেকে প্রযোজ্য।",
          wide: true,
        },
        {
          title: "চ্যাট জুড়ে মেমরি",
          description: "Eury জরুরি তথ্য রাখে, তাই নতুন কথোপকথন শূন্য থেকে শুরু হয় না।",
          wide: false,
        },
        {
          title: "সবকিছুতে সার্চ",
          description: "ওয়ার্কস্পেস ইতিহাসে যেকোনো চ্যাট, ফাইল বা মেমরি খুঁজুন।",
          wide: false,
        },
        {
          title: "এক্সপোর্ট ও শেয়ার",
          description: "কাজ সাথে নিন বা সহযোগিতার জন্য প্রজেক্ট শেয়ার করুন।",
          wide: false,
        },
      ],
    },
    howItWorks: {
      label: "কিভাবে কাজ করে",
      title: "Projects & Memory",
      titleAccent: "ধাপে ধাপে।",
      description: "খালি Projects পেজ থেকে এমন চ্যাট যা আপনার কনটেক্সট আগেই জানে।",
      livePreview: "Projects & Memory",
      stepStatus: ["কোনো প্রজেক্ট নেই", "Client — Acme", "৪টি মেমরি সংরক্ষিত", "৪টি মেমরি ব্যবহৃত"],
      steps: [
        {
          step: "০১",
          title: "Projects খুলুন",
          description: "Projects পেজ থেকে শুরু করে + New project দিয়ে প্রজেক্ট বানান।",
          features: ["Projects", "New project", "সাইডবার"],
        },
        {
          step: "০২",
          title: "নির্দেশনা যোগ করুন",
          description: "নাম দিন, স্থায়ী নির্দেশনা লিখুন, প্রজেক্টের জন্য মেমরি চালু করুন।",
          features: ["নাম", "নির্দেশনা", "Memory on"],
        },
        {
          step: "০৩",
          title: "মেমরি গড়ে উঠুক",
          description: "Eury চ্যাট ও নির্দেশনা থেকে জরুরি তথ্য সম্পাদনাযোগ্য মেমরি হিসেবে রাখে।",
          features: ["মেমরি", "সম্পাদনাযোগ্য", "সার্চযোগ্য"],
        },
        {
          step: "০৪",
          title: "কনটেক্সটসহ চ্যাট",
          description: "প্রজেক্টের প্রতিটি নতুন চ্যাটে নির্দেশনা ও মেমরি নিজে থেকে প্রযোজ্য।",
          features: ["প্রযোজ্য", "নতুন চ্যাট", "যেকোনো মডেল"],
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Projects & Memory প্রশ্ন",
      description: "গোপনীয়তা, নিয়ন্ত্রণ এবং প্রজেক্ট ও মেমরি কীভাবে একসাথে কাজ করে।",
      contact: "গোপনীয়তা নিয়ে প্রশ্ন?",
      contactLink: "যোগাযোগ করুন",
      items: [
        {
          question: "মেমরি কী মনে রাখে?",
          answer:
            "চ্যাট ও নির্দেশনা থেকে জরুরি তথ্য — যেমন টোন, শ্রোতা বা তারিখ। প্রতিটি মেমরি দেখা, সম্পাদনা ও মুছে ফেলা যায়।",
        },
        {
          question: "মেমরি কি বন্ধ করা যায়?",
          answer: "হ্যাঁ। মেমরি প্রজেক্ট অনুযায়ী টগল, তাই সংবেদনশীল কাজ সম্পূর্ণ স্টেটলেস রাখা যায়।",
        },
        {
          question: "নির্দেশনা কি প্রতিটি চ্যাটে প্রযোজ্য?",
          answer: "হ্যাঁ। স্থায়ী নির্দেশনা প্রজেক্টের ভেতরের প্রতিটি কথোপকথনে নিজে থেকে যোগ হয়।",
        },
        {
          question: "দলের সাথে প্রজেক্ট শেয়ার করা যায়?",
          answer:
            "শেয়ার্ড প্রজেক্টের জন্য Teams-এ Collab আছে। ব্যক্তিগত প্রজেক্ট এক্সপোর্ট বা শেয়ার না করলে আপনার অ্যাকাউন্টেই থাকে।",
        },
      ],
    },
    cta: {
      title: "প্রতিটি প্রজেক্টকে মেমরি দিন",
      subtitle: "প্রথম প্রজেক্ট বানান, বাকিটা Eury মনে রাখবে।",
      note: "ফ্রি শুরু করুন — প্ল্যান অনুযায়ী যত খুশি প্রজেক্ট গুছিয়ে রাখুন।",
    },
  },
  euryCode: {
    meta: {
      title: "Eury Desktop — সাশ্রয়ী AI IDE",
      description:
        "Cursor-স্টাইল AI কোড এডিটর — এজেন্ট মোড, ইনলাইন এডিট এবং সব leading মডেল, স্থানীয় পেমেন্ট পেমেন্ট সহ সাশ্রয়ী মূল্যে।",
      keywords: ["Eury Desktop", "AI কোড এডিটর", "Cursor বিকল্প", "AI IDE", "এজেন্ট মোড"],
    },
    nav: {
      why: "কেন Eury Desktop",
      features: "ফিচার",
      howItWorks: "কিভাবে কাজ করে",
      compare: "তুলনা",
      faq: "FAQ",
      download: "ডাউনলোড",
      backToEury: "Eury AI",
      joinWaitlist: "ওয়েটলিস্টে যোগ দিন",
    },
    homeSection: {
      label: "Eury Desktop",
      title: "এজেন্ট মোড, টার্মিনাল,",
      titleAccent: "পূর্ণ IDE",
      description:
        "Eury Desktop একটি Cursor-স্তরের ডেস্কটপ অ্যাপ — মাল্টি-মডেল AI, ইনলাইন এডিট ও সত্যিকারের ফাইল অ্যাক্সেস, একটি সাবস্ক্রিপশনে।",
      bullets: [
        "রিভিউযোগ্য ডিফ সহ পুরো রিপোজেটরিতে এজেন্ট মোড",
        "macOS, Windows ও Linux-এ টার্মিনাল, git ও এক্সটেনশন",
        "IDE ছাড়াই GPT, Claude, Gemini আরও বেছে নিন",
        "ওয়েব ওয়ার্কস্পেসের মতোই একই Eury অ্যাকাউন্ট ও ক্রেডিট",
      ],
      exploreCta: "Eury Desktop দেখুন",
      downloadCta: "ডাউনলোড",
      extensionNote: "VS Code বা Cursor-ই রাখতে চান?",
      extensionLink: "Eury Extension দেখুন",
    },
    hero: {
      badge: "ডেস্কটপ IDE · macOS, Windows ও Linux",
      headline: "সব leading মডেল।",
      headlineLine2: "এক ডেস্কটপ IDE।",
      headlineAccent: "",
      subtext:
        "Eury Desktop-এ এজেন্ট মোড, ইনলাইন এডিট, টার্মিনাল ও ৫০+ AI মডেল — শুধু ব্রাউজারে চ্যাট নয়, আপনার মেশিনে। ওয়েব ওয়ার্কস্পেসের মতোই একই প্ল্যান, ক্রেডিট ও চেকআউট।",
      highlights: ["এজেন্ট মোড", "ইনলাইন এডিট", "টার্মিনাল ও git", "এক Eury প্ল্যান"],
      primaryCta: "আপনার ডিভাইসের জন্য ডাউনলোড",
      secondaryCta: "ফিচার",
      stats: [
        { value: "৫০+", label: "AI মডেল" },
        { value: "৩", label: "প্ল্যাটফর্ম" },
        { value: "১", label: "সাবস্ক্রিপশন" },
      ],
    },
    whyChoose: {
      label: "কেন Eury Desktop",
      title: "কোড শিপ করতে যা কিছু দরকার —",
      titleAccent: "গ্লোবাল মূল্য ছাড়াই।",
      subtitle:
        "সোলো ফ্রিল্যান্সার থেকে স্টার্টআপ দল — Eury Desktop Cursor-এর মতো AI সুপারপাওয়ার দেয়, সাশ্রয়ী স্থানীয় মূল্যে ও পেমেন্টে।",
      items: [
        {
          title: "Cursor-স্তরের AI, স্থানীয় মূল্য",
          description:
            "এজেন্ট মোড, Cmd+K ইনলাইন এডিট, ট্যাব কমপ্লিশন ও কোডবেস কনটেক্সট — গ্লোবাল সাবস্ক্রিপশনের একটি ভগ্নাংশে সম্পূর্ণ AI IDE অভিজ্ঞতা।",
          wide: true,
        },
        {
          title: "আপনার মতো পে করুন",
          description:
            "স্থানীয় পেমেন্ট দিয়ে সাবস্ক্রাইব করুন। আন্তর্জাতিক কার্ড নয়, PayPal ট্রিক নয়, মুদ্রা রূপান্তর ফি নয়।",
          highlight: "৳১৪৯ থেকে",
          highlightCaption: "Student প্ল্যান · সব মডেল",
          wide: false,
        },
        {
          title: "আপনার মেশিন, আপনার ওয়ার্কফ্লো",
          description:
            "সম্পূর্ণ ফাইল সিস্টেম, ইন্টিগ্রেটেড টার্মিনাল, git ও এক্সটেনশন — সীমিত কনটেক্সটের ব্রাউজার ট্যাব নয়।",
          wide: false,
        },
        {
          title: "ফিচার শিপ করুন, বয়লারপ্লেট নয়",
          description:
            "এজেন্টকে API স্ক্যাফোল্ড, টেস্ট লেখা, বাগ ফিক্স ও মাল্টি-ফাইল রিফ্যাক্টর করতে দিন — আপনি প্রতিটি পরিবর্তন রিভিউ করুন।",
          wide: false,
        },
        {
          title: "পরিচিত VS Code অভিজ্ঞতা",
          description: "আপনার এক্সটেনশন, থিম ও মাউস মেমরি রাখুন। VS Code বা Cursor থেকে মিনিটে স্যুইচ করুন।",
          wide: false,
        },
        {
          title: "নিরাপত্তা ডিজাইনে",
          description:
            "Eury ব্যাকএন্ডে এনক্রিপ্টেড সংযোগ। আপনার কোড আপনার মেশিনে থাকে — AI সহায়তা করে, রিপো মালিকানা নেয় না।",
          wide: true,
        },
      ],
    },
    modes: {
      label: "AI মোড",
      title: "কোডবেসে কাজ করার",
      titleAccent: "তিনটি উপায়।",
      subtitle: "কাজের জন্য সঠিক মোড বেছে নিন — দ্রুত প্রশ্ন, কাঠামোগত প্ল্যান, বা সম্পূর্ণ স্বায়ত্তশাসিত রিফ্যাক্টর।",
      footnote: "চ্যাট কনটেক্সট হারানো ছাড়াই সাইডবার থেকে যেকোনো সময় মোড পরিবর্তন করুন।",
      items: [
        {
          badge: "Ask",
          name: "Ask মোড",
          description: "আপনার প্রজেক্ট ফাইলে ভিত্তি করে দ্রুত উত্তর।",
          bullets: [
            "@-mention দিয়ে ফাইল, ফোল্ডার ও সিম্বল",
            "লেগাসি কোড সহজ ভাষায় ব্যাখ্যা",
            "সম্পূর্ণ স্ট্যাক ট্রেস কনটেক্সটে ডিবাগ",
          ],
        },
        {
          badge: "Plan",
          name: "Plan মোড",
          description: "কোড পরিবর্তনের আগে বড় ফিচারকে রিভিউযোগ্য ধাপে ভাগ করুন।",
          bullets: [
            "কমিট করার আগে আর্কিটেকচার প্রস্তাব",
            "ধাপে ধাপে ইমপ্লিমেন্টেশন আউটলাইন",
            "মাইগ্রেশন ও নতুন মডিউলের জন্য আদর্শ",
          ],
        },
        {
          badge: "Agent",
          name: "Agent মোড",
          description: "AI পড়ে, এডিট করে, কমান্ড চালায় ও ইটারেট করে — আপনার অনুমোদনে।",
          bullets: [
            "রিপো জুড়ে মাল্টি-ফাইল রিফ্যাক্টর",
            "টেস্ট চালিয়ে স্বয়ংক্রিয়ভাবে ফিক্স",
            "প্রয়োগের আগে প্রতিটি ডিফ গ্রহণ বা প্রত্যাখ্যান",
          ],
        },
      ],
    },
    productStories: {
      slides: [
        {
          kicker: "Home",
          title: "যেকোনো মডেলের সাথে চ্যাট",
          tagline: "GPT, Claude, Gemini ও আরও — এক অ্যাপেই জিজ্ঞেস করুন।",
          body: "Home ট্যাব আপনার রোজকার সহকারী: আইডিয়া, লেখা ও রিসার্চ — সব হিস্ট্রি সাইডবারে সেভ থাকে।",
          tags: ["৫০+ মডেল", "সেভড হিস্ট্রি", "ছবি ও ফাইল"],
          variant: "workspace",
        },
        {
          kicker: "Code",
          title: "Agent, Plan, Ask, Build",
          tagline: "AI কতটা করবে, আপনিই ঠিক করুন।",
          body: "Agent প্রজেক্ট এডিট করে, ঝুঁকিপূর্ণ ধাপের আগে জিজ্ঞেস করে। Plan ফাইল না বদলে ধাপ লেখে। Ask কোড বোঝায়। Build অনুমোদিত প্ল্যান চালায়।",
          tags: ["Agent", "Plan", "Ask", "Build"],
          variant: "agent",
        },
        {
          kicker: "Settings",
          title: "আপনার ডিফল্ট, আপনার রাউটিং",
          tagline: "মডেল, রিজনিং ও ব্যাকএন্ড একবার সেট করুন।",
          body: "টোকেন বাঁচাতে Eury কম্প্রেশন, অথবা সরাসরি মডেলে পাঠাতে Direct Routing বেছে নিন। সাথে MCP সার্ভার, এক্সটেনশন ও মেমোরি।",
          tags: ["ডিফল্ট মডেল", "রিজনিং লেভেল", "Direct Routing"],
          variant: "models",
        },
      ],
    },
    useCases: {
      label: "কার জন্য",
      title: "প্রতিটি ধরনের",
      titleAccent: "বিল্ডারদের জন্য।",
      subtitle:
        "প্রথম ফ্রেমওয়ার্ক শিখছেন বা প্রোডাক্ট দল নেতৃত্ব দিচ্ছেন — Eury Desktop আপনার কাজের ধরনে মানিয়ে নেয়।",
      items: [
        {
          title: "শিক্ষার্থী ও লার্নার",
          description:
            "অ্যাসাইনমেন্ট দ্রুত বুঝুন, বাগে আটকে যান না, এবং জেনেরিক ChatGPT উত্তর নয় — রিয়েল প্রজেক্ট কনটেক্সট থেকে প্যাটার্ন শিখুন।",
          perk: "শিক্ষার্থীদের সাশ্রয়ী",
        },
        {
          title: "ফ্রিল্যান্সার ও সোলো ডেভ",
          description:
            "এজেন্ট-সহায়তায় স্ক্যাফোল্ডিং, টেস্ট ও রিফ্যাক্টর দিয়ে ক্লায়েন্ট প্রজেক্ট দ্রুত ডেলিভারি — বিদেশি টুল সাবস্ক্রিপশন ছাড়াই।",
          perk: "আরও বিলেবল ঘণ্টা",
        },
        {
          title: "স্টার্টআপ ইঞ্জিনিয়ার",
          description:
            "আইডিয়া থেকে MVP দ্রুত। AI যা আপনার পুরো রিপো বোঝে তার সাথে auth, API ও UI কম্পোনেন্ট শিপ করুন।",
          perk: "দ্রুত ইটারেশন",
        },
        {
          title: "দল ও এজেন্সি",
          description:
            "শেয়ার্ড Eury অ্যাকাউন্ট, সামঞ্জস্যপূর্ণ মডেল ও প্রতিটি সিটের জন্য পূর্বানুমানযোগ্য স্থানীয় বিলিংয়ে এক AI IDE-তে স্ট্যান্ডার্ডাইজ করুন।",
          perk: "টিম-রেডি",
        },
      ],
    },
    models: {
      label: "মডেল",
      title: "সব প্রধান মডেল",
      titleAccent: "এক IDE-তে।",
      subtitle: "কাজের মাঝেই GPT, Claude, Gemini, DeepSeek ও Grok-এ যান — আলাদা সাবস্ক্রিপশন নয়, ট্যাব জগল নয়।",
      benefits: [
        {
          title: "কাজ অনুযায়ী সেরা মডেল",
          description: "রিজনিংয়ে Claude, গতিতে GPT, খরচে DeepSeek — এক ক্লিকে মডেল পরিবর্তন।",
        },
        {
          title: "সবসময় আপডেট",
          description: "নতুন প্রোভাইডার ও মডেল Eury-তে যোগ হয় — অতিরিক্ত ফি ছাড়াই আপনার প্ল্যানে অন্তর্ভুক্ত।",
        },
        {
          title: "এক বিল, এক লগইন",
          description: "এখানে ৳২,০০০, সেখানে ৳২,৫০০ দেওয়া বন্ধ করুন। Eury Desktop সব কিছু একসাথে দেয়।",
        },
      ],
      modelStepLabel: "মডেল",
      layers: [
        {
          name: "GPT",
          provider: "OpenAI",
          tagline: "দ্রুত ড্রাফ্ট ও রুটিন এডিটে ট্যাব-কমপ্লিশন।",
        },
        {
          name: "Claude",
          provider: "Anthropic",
          tagline: "দীর্ঘ কনটেক্সটে যুক্তি ও সাবধান রিফ্যাক্টরিং।",
        },
        {
          name: "Gemini",
          provider: "Google",
          tagline: "গবেষণা, ডকুমেন্ট ও মাল্টিমোডাল কনটেক্সট।",
        },
        {
          name: "DeepSeek",
          provider: "DeepSeek",
          tagline: "জটিল টেকনিক্যাল কাজে শক্তিশালী কোডিং, সাশ্রয়ী খরচ।",
        },
        {
          name: "Grok",
          provider: "xAI",
          tagline: "তীক্ষ্ণ টেকনিক্যাল স্বরে দ্রুত ইটারেশন।",
        },
      ],
    },
    productivity: {
      label: "উৎপাদনশীলতা",
      title: "ব্যস্ত কাজে কম সময়,",
      titleAccent: "শিপিংয়ে বেশি।",
      subtitle:
        "AI-native IDE ব্যবহারকারী ডেভেলপাররা পুনরাবৃত্তিমূলক কাজে নাটকীয় লাভ রিপোর্ট করে। Eury Desktop সেটা আপনার ডেস্কে নিয়ে আসে।",
      callout:
        "দলগুলো রিপোর্ট করে রুটিন ফিচার দিনের বদলে ঘণ্টায় শেষ করে — AI যে প্রতিটি লাইন সাজেস্ট করে তার উপর সম্পূর্ণ নিয়ন্ত্রণ সহ।",
      stats: [
        {
          value: "৭০%",
          label: "কম বয়লারপ্লেট লেখা",
          description: "মিনিটে API, DTO ও টেস্ট স্ক্যাফোল্ড",
        },
        {
          value: "৩x",
          label: "দ্রুত ডিবাগিং",
          description: "AI আপনার স্ট্যাক ট্রেস ও রিপো কনটেক্সট পড়ে",
        },
        {
          value: "৫০%",
          label: "কম কনটেক্সট স্যুইচ",
          description: "চ্যাট, এডিট, টার্মিনাল — এক উইন্ডোতে",
        },
        {
          value: "১০+",
          label: "সাপ্তাহিক ঘণ্টা সাশ্রয়",
          description: "সক্রিয় প্রোডাক্ট দলের ডেভেলপারদের জন্য",
        },
      ],
    },
    value: {
      label: "মূল্য",
      title: "বিশ্বমানের টুল",
      titleAccent: "সাশ্রয়ী মূল্যে।",
      subtitle:
        "গ্লোবাল AI IDE মাসে সাধারণত ২,০০০–৪,০০০+ টাকার মতো খরচ হয় এবং আন্তর্জাতিক পেমেন্ট চায়। Eury Desktop আপনি যেভাবে জীবনযাপন ও পেমেন্ট করেন তার জন্য মূল্য নির্ধারিত।",
      compareGlobal: "সাধারণ AI IDE স্ট্যাক",
      compareGlobalPrice: "৳২,০০০–৪,০০০+",
      compareEury: "Eury Desktop Pro",
      pricing: {
        title: "Pro প্ল্যানে Eury Desktop অন্তর্ভুক্ত",
        description: "ডেস্কটপ IDE + ওয়েব ওয়ার্কস্পেস + সব মডেল এক সাবস্ক্রিপশনে।",
        price: "৳১৪৯/মাস থেকে",
        caption: "স্থানীয় পেমেন্ট দিয়ে পে করুন",
        includes: [
          "সম্পূর্ণ Eury Desktop IDE",
          "Agent, Plan ও Ask মোড",
          "৫+ AI মডেল (GPT, Claude, Gemini, আরও)",
          "VS Code এক্সটেনশন ও থিম",
          "ইংরেজি ও বাংলায় প্রায়োরিটি সাপোর্ট",
        ],
      },
      points: [
        {
          title: "টাকায় বিল — রূপান্তর চমক নয়",
          description: "স্থানীয় পেমেন্ট পদ্ধতিতে টাকায় পে করুন। সাবস্ক্রিপশন মাসে মাসে পূর্বানুমানযোগ্য থাকে।",
        },
        {
          title: "Eury Pro-তে অন্তর্ভুক্ত",
          description: "ইতিমধ্যে Eury AI-তে? Eury Desktop অ্যাক্সেস বান্ডল — এক অ্যাকাউন্ট, এক ড্যাশবোর্ড, এক বিল।",
        },
        {
          title: "ইনস্টল ফ্রি",
          description: "ডেস্কটপ অ্যাপ বিনামূল্যে ডাউনলোড করুন। AI ফিচার আনলক করতে Eury অ্যাকাউন্ট দিয়ে সাইন ইন করুন।",
        },
      ],
    },
    trust: {
      label: "বিশ্বাস ও নিরাপত্তা",
      title: "আপনার কোড থাকে",
      titleAccent: "আপনার মেশিনে।",
      subtitle:
        "Eury Desktop একটি ডেস্কটপ অ্যাপ যা আপনার Eury ব্যাকএন্ডে সংযুক্ত — পুরো রিপো আপলোড করে এমন ক্লাউড IDE নয়।",
      statusLabels: ["TLS ট্রানজিট", "লোকাল ফাইল", "মডেল ট্রেনিং নয়"],
      items: [
        {
          title: "লোকাল-ফার্স্ট ওয়ার্কফ্লো",
          description:
            "ফাইল আপনার ডিস্কে থাকে। AI যা আপনি শেয়ার করেন তা পড়ে — @-mention দিয়ে স্কোপ নিয়ন্ত্রণ করুন।",
        },
        {
          title: "ট্রানজিটে এনক্রিপ্টেড",
          description: "অ্যাপ ও Eury ব্যাকএন্ডের মধ্যে সব API ট্রাফিক TLS এনক্রিপশন ব্যবহার করে।",
        },
        {
          title: "আপনার কোডে ট্রেনিং নয়",
          description: "আপনার মালিকানাধীন কোড আপনার স্পষ্ট সম্মতি ছাড়া মডেল ট্রেনিংয়ে ব্যবহার হয় না।",
        },
        {
          title: "স্থানীয় পেমেন্ট, স্থানীয় সাপোর্ট",
          description: "বিলিং ও সাপোর্ট স্থানীয়ভাবে ডিজাইন — অজুবা হেল্প ডেস্ক নয়।",
        },
      ],
    },
    testimonials: {
      label: "প্রাথমিক মতামত",
      title: "ডেভেলপাররা ইতিমধ্যে",
      titleAccent: "স্যুইচ করছেন।",
      subtitle: "ফ্রিল্যান্সার থেকে স্টার্টআপ প্রতিষ্ঠাতা — প্রাথমিক ইউজাররা Eury Desktop সম্পর্কে যা বলেন।",
      items: [
        {
          quote:
            "প্রতি মাসে বিদেশি মুদ্রায় Cursor পেমেন্ট করতাম। Eury Desktop একই এজেন্ট ওয়ার্কফ্লো দেয় এবং আমি স্থানীয় পেমেন্ট দিয়ে পে করি — সহজ সিদ্ধান্ত।",
          name: "রহিম হ.",
          role: "ফুল-স্ট্যাক ফ্রিল্যান্সার",
        },
        {
          quote:
            "এজেন্ট মোডে NestJS মাইগ্রেশনে আমাদের দুই দিন বাঁচলো। প্রতিটি ডিফ রিভিউ করেছি, কিন্তু রিফ্যাক্টরের বেশিরভাগ এক বিকেলে হয়ে গেছে।",
          name: "সাদিয়া ক.",
          role: "ব্যাকএন্ড ইঞ্জিনিয়ার, স্টার্টআপ",
        },
        {
          quote:
            "শিক্ষার্থী হিসেবে মাসে ৳২,০০০+ বাজেট মেলাতে পারতাম না। Eury Desktop রিয়েল কোডবেস কনটেক্সটে React শিখতে ও অ্যাসাইনমেন্ট ডিবাগ করতে দেয় সাশ্রয়ী মূল্যে।",
          name: "আরিফ ম.",
          role: "সিএস শিক্ষার্থী, BUET",
        },
        {
          quote:
            "ছোট এজেন্সিকে Eury Desktop-তে নিয়েছি কারণ প্রতিটি ডেভেলপার একই মডেল পায় এবং বিলিং টাকায়। অনবোর্ডিং এক বিকেলে হয়েছে।",
          name: "নুসরাত আ.",
          role: "টেক লিড, ডিজিটাল এজেন্সি",
        },
      ],
    },
    download: {
      label: "ডাউনলোড",
      navCta: "ডাউনলোড",
      title: "Eury Desktop ইনস্টল করুন",
      titleAccent: "আপনার কম্পিউটারে।",
      subtitle:
        "আমরা আপনার অপারেটিং সিস্টেম শনাক্ত করে সঠিক ইনস্টলার সুপারিশ করি। নিচ থেকে অন্য প্ল্যাটফর্মের বিল্ডও ডাউনলোড করতে পারবেন।",
      version: "সর্বশেষ রিলিজ · v{version}",
      detectedLabel: "আপনার ডিভাইসের জন্য সুপারিশকৃত",
      otherPlatforms: "সব প্ল্যাটফর্ম",
      thisDevice: "এই ডিভাইস",
      downloadFor: "{platform}-এর জন্য ডাউনলোড",
      downloadShort: "ডাউনলোড",
      viewAll: "ডাউনলোড দেখুন",
      loading: "সর্বশেষ রিলিজ লোড হচ্ছে…",
      unavailable: "ডাউনলোড এখনও কনফিগার করা হয়নি। ইনস্টলার প্রকাশিত হলে জানতে ওয়েটলিস্টে যোগ দিন।",
      releaseNotes: "নতুন কী আছে",
      platforms: {
        darwin: "macOS",
        win32: "Windows",
        linux: "Ubuntu / Linux",
      },
      fileTypes: {
        darwin: "Apple Silicon ও Intel · .dmg",
        win32: "Windows 10+ · .msi বা .exe",
        linux: "Ubuntu 22.04+ · .deb",
      },
      install: {
        darwin: ".dmg খুলে Eury Desktop Applications ফোল্ডারে টেনে আনুন, তারপর ডক থেকে চালু করুন।",
        win32: "ইনস্টলার চালিয়ে সেটআপ উইজার্ড অনুসরণ করুন।",
        linux: "ইনস্টল: sudo apt install ./Eury-Code-{version}.deb",
      },
      requirements: {
        title: "সিস্টেম রিকোয়ারমেন্ট",
        items: [
          "macOS 12+ (Apple Silicon বা Intel)",
          "Windows 10 বা পরবর্তী (৬৪-বিট)",
          "Ubuntu 22.04+ বা সামঞ্জস্যপূর্ণ Debian-based Linux",
          "Eury ব্যাকএন্ডে সংযোগের জন্য ইন্টারনেট",
        ],
      },
    },
    features: {
      label: "ফিচার",
      title: "আধুনিক ডেভেলপার যা",
      titleAccent: "আশা করে — বিল্ট-ইন।",
      items: [
        {
          title: "AI Agent মোড",
          description:
            "টার্মিনাল অ্যাক্সেস সহ স্বায়ত্তশাসিত মাল্টি-ফাইল এডিট। এজেন্ট প্ল্যান করে, ইমপ্লিমেন্ট করে, টেস্ট চালায় ও এরর ফিক্স করে — আপনি প্রতিটি পরিবর্তন অনুমোদন করেন।",
        },
        {
          title: "ইনলাইন এডিট (Cmd+K)",
          description:
            "কোড হাইলাইট করুন, পরিবর্তন বর্ণনা করুন, ইনলাইন ডিফ প্রিভিউ করুন। গ্রহণ, টুইক বা প্রত্যাখ্যান — ফ্লো ভাঙা ছাড়াই দ্রুততম রিফ্যাক্টর।",
        },
        {
          title: "কোডবেস কনটেক্সট",
          description:
            "@-mention দিয়ে ফাইল, সিম্বল ও ফোল্ডার যোগ করুন যাতে প্রতিটি উত্তর আপনার প্রকৃত প্রজেক্টে ভিত্তি করে — হ্যালুসিনেটেড API নয়।",
        },
        {
          title: "ট্যাব কমপ্লিশন",
          description:
            "টাইপ করতে Copilot-স্টাইল ghost text। আপনার পছন্দের মডেল দিয়ে চালিত — আপনার কোডিং স্টাইলে মিলে দ্রুত সাজেশন।",
        },
        {
          title: "VS Code সামঞ্জস্যপূর্ণ",
          description: "প্রিয় এক্সটেনশন, থিম ও কীবাইন্ডিং ইনস্টল করুন। VS Code-এ যা কাজ করে Eury Desktop-এও কাজ করে।",
        },
        {
          title: "ইন্টিগ্রেটেড টার্মিনাল ও git",
          description:
            "IDE ছাড়াই বিল্ড, টেস্ট ও git কমান্ড চালান। এজেন্টও টার্মিনাল ব্যবহার করতে পারে — আপনার অনুমতিতে।",
        },
        {
          title: "Plan ও Ask মোড",
          description:
            "কোড করার আগে আর্কিটেকচার পরামর্শ, বা ডিবাগের মাঝে দ্রুত উত্তর। কথোপকথন ইতিহাস হারানো ছাড়াই মোড পরিবর্তন।",
        },
        {
          title: "স্থানীয় পেমেন্ট",
          description:
            "স্থানীয় পেমেন্ট দিয়ে সাবস্ক্রাইব করুন। আন্তর্জাতিক কার্ড নয়, VPN ট্রিক নয় — স্থানীয় বিলিং।",
        },
        {
          title: "ক্রস-প্ল্যাটফর্ম ডেস্কটপ",
          description:
            "macOS, Windows ও Ubuntu-র নেটিভ ইনস্টলার। এক অ্যাপ, তিন প্ল্যাটফর্ম — সব জায়গায় একই AI অভিজ্ঞতা।",
        },
      ],
    },
    howItWorks: {
      label: "কিভাবে কাজ করে",
      title: "প্রম্পট থেকে মার্জ করা কোড পর্যন্ত",
      description: "রিপো খুলুন, এজেন্টকে নির্দেশ দিন, ডিফ রিভিউ করুন, শিপ করুন — পরিচিত লুপ, এখন AI সহ।",
      livePreview: "IDE-তে লাইভ",
      steps: [
        {
          step: "০১",
          title: "প্রজেক্ট খুলুন",
          description:
            "Code ট্যাবে ফোল্ডার বেছে নিন। Eury Desktop সেটি ইনডেক্স করে, তাই উত্তর আসে আপনার আসল ফাইল থেকে।",
          features: ["লোকাল ফোল্ডার", "প্রজেক্ট হিস্ট্রি", "@file কনটেক্সট"],
        },
        {
          step: "০২",
          title: "জিজ্ঞাসা বা নির্দেশ দিন",
          description:
            "Ask, Plan বা Agent বেছে নিন। Plan আগে ধাপ লেখে — আপনি অনুমোদন না দেওয়া পর্যন্ত কিছুই বদলায় না।",
          features: ["Ask", "Plan", "Agent"],
        },
        {
          step: "০৩",
          title: "রিভিউ ও প্রয়োগ",
          description: "প্রতিটি বদলানো ফাইল ডিফ হিসেবে দেখুন। গ্রহণ, প্রত্যাখ্যান, বা আবার চেষ্টা করতে বলুন।",
          features: ["ফাইল ডিফ", "গ্রহণ / প্রত্যাখ্যান", "ইটারেট"],
        },
        {
          step: "০৪",
          title: "আত্মবিশ্বাসে শিপ করুন",
          description: "বিল্ট-ইন টার্মিনালে টেস্ট ও git চালান, সব ঠিক থাকলে পুশ করুন।",
          features: ["টার্মিনাল", "pnpm / git", "আপনার মেশিন"],
        },
      ],
    },
    comparison: {
      label: "তুলনা",
      title: "Eury Desktop কোথায় দাঁড়ায়",
      titleAccent: "Cursor ও Claude Code-এর বিপরীতে।",
      subtitle: "একই AI-native কোডিং অভিজ্ঞতা — বিদেশি মূল্য ছাড়াই, এক মডেলে লক বা পেমেন্ট বাধা ছাড়াই।",
      columns: {
        feature: "ফিচার",
        cursor: "Cursor",
        claudeCode: "Claude Code",
        us: "Eury Desktop",
      },
      rows: [
        {
          label: "মাসিক মূল্য",
          cursor: "৳২,০০০+",
          claudeCode: "৳২,০০০+ (Pro)",
          us: "৳১৪৯ থেকে",
        },
        {
          label: "পেমেন্ট পদ্ধতি",
          cursor: "আন্তর্জাতিক কার্ড",
          claudeCode: "আন্তর্জাতিক কার্ড",
          us: "স্থানীয় পেমেন্ট",
        },
        {
          label: "AI মডেল",
          cursor: "প্ল্যান অনুযায়ী কয়েকটি",
          claudeCode: "শুধু Claude",
          us: "এক সাবস্ক্রিপশনে ৫+",
        },
        { label: "Agent মোড", cursor: "হ্যাঁ", claudeCode: "হ্যাঁ", us: "হ্যাঁ" },
        { label: "ইনলাইন Cmd+K এডিট", cursor: "হ্যাঁ", claudeCode: "সীমিত", us: "হ্যাঁ" },
        { label: "VS Code এক্সটেনশন", cursor: "আংশিক", claudeCode: "এক্সটেনশন-ভিত্তিক", us: "সম্পূর্ণ সামঞ্জস্য" },
        { label: "Plan ও Ask মোড", cursor: "সীমিত", claudeCode: "সীমিত", us: "বিল্ট-ইন" },
        {
          label: "ডেস্কটপ IDE (macOS/Win/Linux)",
          cursor: "হ্যাঁ",
          claudeCode: "টার্মিনাল + ext.",
          us: "হ্যাঁ",
        },
        { label: "বহুভাষিক সাপোর্ট", cursor: "সীমিত", claudeCode: "সীমিত", us: "ইংরেজি ও বাংলা" },
        { label: "স্থানীয়-প্রথম", cursor: "না", claudeCode: "না", us: "হ্যাঁ" },
      ],
    },
    faq: {
      label: "FAQ",
      title: "সাধারণ প্রশ্ন",
      description: "মডেল, পেমেন্ট, প্রাইভেসি ও প্ল্যান — দ্রুত উত্তর।",
      contact: "প্রশ্নের উত্তর পেলেন না?",
      contactLink: "আপনার ডিভাইসের জন্য ডাউনলোড",
      items: [
        {
          question: "Eury Desktop কী?",
          answer:
            "Eury Desktop একটি ডেস্কটপ AI IDE — VS Code-ভিত্তিক এডিটর যাতে বিল্ট-ইন চ্যাট, এজেন্ট মোড, প্ল্যান মোড, আস্ক মোড, ইনলাইন এডিট ও ট্যাব কমপ্লিশন আছে। Eury AI-এর মতো একই মডেল দিয়ে চালিত, আপনার মেশিনে সম্পূর্ণ ফাইল সিস্টেম অ্যাক্সেস সহ।",
        },
        {
          question: "Cursor বা Claude Code থেকে কী আলাদা?",
          answer:
            "Eury Desktop একই মূল AI IDE ফিচার দেয় — এজেন্ট মোড, ইনলাইন এডিট, কোডবেস কনটেক্সট — কিন্তু টাকায় মূল্য নির্ধারিত এবং স্থানীয় পেমেন্ট পেমেন্ট সহ এক সাবস্ক্রিপশনে একাধিক AI মডেল (GPT, Claude, Gemini, আরও) অন্তর্ভুক্ত। Claude Code-এর মতো এক প্রোভাইডারে লক হন না। এটি বিশেষভাবে ডেভেলপারদের জন্য তৈরি।",
        },
        {
          question: "কিভাবে ডাউনলোড ও ইনস্টল করব?",
          answer:
            "এই পেজ থেকে আপনার প্ল্যাটফর্মের ইনস্টলার ডাউনলোড করুন (macOS .dmg, Windows .msi বা .exe, বা Ubuntu .deb)। ইনস্টল করে Eury Desktop চালু করুন এবং AI দিয়ে কোড করতে Eury অ্যাকাউন্ট দিয়ে সাইন ইন করুন।",
        },
        {
          question: "আমার Eury AI প্ল্যানে অন্তর্ভুক্ত?",
          answer:
            "Eury Desktop Pro ও Business প্ল্যানে অন্তর্ভুক্ত। ফ্রি টিয়ার ইউজাররা ওয়েব কোডিং ওয়ার্কস্পেসে সীমিত ফিচার ট্রাই করতে পারেন। ডেস্কটপ এজেন্ট মোডের জন্য সক্রিয় সাবস্ক্রিপশন প্রয়োজন।",
        },
        {
          question: "আমার VS Code এক্সটেনশন কাজ করবে?",
          answer:
            "হ্যাঁ। Eury Desktop VS Code ওপেন-সোর্স কোরের উপর তৈরি, তাই বেশিরভাগ এক্সটেনশন, থিম ও কীবাইন্ডিং সরাসরি কাজ করে। প্রথম লঞ্চে বিদ্যমান VS Code সেটিংস ইমপোর্ট করুন।",
        },
        {
          question: "আমার কোড ক্লাউডে যায়?",
          answer:
            "আপনার ফাইল স্থানীয় মেশিনে থাকে। AI ফিচার ব্যবহার করলে প্রাসঙ্গিক কোড কনটেক্সট এনক্রিপ্টেড সংযোগে Eury ব্যাকএন্ডে যায় — @-mention দিয়ে আপনি নিয়ন্ত্রণ করেন কী অন্তর্ভুক্ত হয়। আপনার কোড মডেল ট্রেনিংয়ে ব্যবহার হয় না।",
        },
        {
          question: "কোন অপারেটিং সিস্টেম সাপোর্টেড?",
          answer:
            "macOS 12+ (Apple Silicon ও Intel), Windows 10+ (৬৪-বিট), এবং Ubuntu 22.04+ বা সামঞ্জস্যপূর্ণ Debian-based Linux। উপরের ডাউনলোড সেকশন থেকে মিলে যাওয়া ইনস্টলার ডাউনলোড করুন।",
        },
        {
          question: "ওয়েব কোডিং চ্যাট থেকে কী আলাদা?",
          answer:
            "ওয়েব ওয়ার্কস্পেস দ্রুত প্রশ্নের জন্য ভালো। Eury Desktop একটি সম্পূর্ণ ডেস্কটপ IDE — ফাইল সিস্টেম, ইন্টিগ্রেটেড টার্মিনাল, এজেন্ট টুল, git ও ইনলাইন এডিটিং সহ, আপনার মেশিনে Cursor-এর মতো Eury মডেলে সংযুক্ত।",
        },
      ],
    },
    cta: {
      title: "আজই দ্রুত শিপিং শুরু করুন",
      subtitle:
        "Eury Desktop ব্যবহারকারী হাজারো ডেভেলপারের সাথে যোগ দিন। বিনামূল্যে ডাউনলোড করুন, সাইন ইন করুন, এবং AI বয়লারপ্লেট সামলাক — আপনি গুরুত্বপূর্ণ কাজে মন দিন।",
      button: "Eury Desktop ডাউনলোড",
      note: "ইনস্টল ফ্রি · macOS, Windows ও Ubuntu · Eury অ্যাকাউন্ট প্রয়োজন",
    },
    preview: {
      agent: "Agent",
      thinking: "auth মডিউল রিফ্যাক্টর হচ্ছে…",
      userMessage: "JWT refresh token সাপোর্ট যোগ করুন",
      agentReply: "আমি auth.service.ts আপডেট করব এবং refresh endpoint যোগ করব।",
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
      newChat: "নতুন চ্যাট",
      newCompareChat: "নতুন তুলনা",
      pinned: "পিন করা",
      projects: "প্রজেক্ট",
    },
  },
  ui: {
    dashboard: "ড্যাশবোর্ড",
    login: "লগ ইন",
    logout: "লগ আউট",
    startFree: "বিনামূল্যে শুরু",
    getStart: "Get Start",
    toggleMenu: "মেনু টগল",
    workspace: "ওয়ার্কস্পেস",
    message: "মেসেজ",
    modelsCount: "মডেল",
    oneWorkspace: "এক ওয়ার্কস্পেস",
    capabilities: {
      chat: "চ্যাট",
      code: "কোড",
      documents: "ডকুমেন্ট",
    },
    footer: {
      taglineSuffix: "প্রতিটি leading AI মডেলের জন্য একটি subscription।",
      explore: "এই পেজে",
      product: "প্রোডাক্ট",
      account: "অ্যাকাউন্ট",
      company: "কোম্পানি",
      aboutUs: "আমাদের সম্পর্কে",
      euryCode: "Eury Desktop",
      euryExtension: "Eury Extension",
      downloadEuryDesktop: "Eury Desktop ডাউনলোড",
      viewPricing: "মূল্য দেখুন",
      compare: "তুলনা",
      contactUs: "যোগাযোগ করুন",
      website: "hub.eury.ai",
      ourCharter: "Our Charter",
      careers: "Careers",
      blog: "ব্লগ",
      press: "Press",
      security: "Security",
      helpCenter: "সাহায্য কেন্দ্র",
      support: "সহায়তা",
      sales: "Sales",
      partnerships: "Partnerships",
      documentation: "ডকুমেন্টেশন",
      allModels: "সব মডেল",
      acceptableUse: "গ্রহণযোগ্য ব্যবহার",
      legal: "শর্ত ও নীতিমালা",
      contact: "যোগাযোগ",
      aiModels: "AI মডেল",
      modelsIncluded: "অন্তর্ভুক্ত মডেল",
      providers: "প্রোভাইডার",
      privacy: "গোপনীয়তা নীতি",
      terms: "সেবার শর্তাবলী",
      cookies: "কুকি নীতি",
      cookieSettings: "কুকি সেটিংস",
      refund: "রিফান্ড নীতি",
      billing: "বিলিং ও রিফান্ড",
      rights: "সর্বস্বত্ব সংরক্ষিত।",
      madeFor: "সবার জন্য তৈরি",
      phone: "",
      login: "লগ ইন",
    },
    contactForm: {
      name: "আপনার নাম",
      email: "ইমেইল ঠিকানা",
      phone: "ফোন (ঐচ্ছিক)",
      interest: "আমি interested...",
      interestFree: "Free শুরু",
      interestPro: "Pro plan",
      interestBusiness: "Business / teams",
      interestSupport: "Support",
      message: "{name} কিভাবে ব্যবহার করবেন জানান (ঐচ্ছিক)",
      submit: "Free account তৈরি করুন",
      termsPrefix: "Sign up করলে আপনি আমাদের",
      terms: "Terms",
      and: "ও",
      privacy: "Privacy Policy",
      basedIn: "অবস্থিত",
      emailLabel: "ইমেইল",
      paymentsAccepted: "গ্রহণযোগ্য পেমেন্ট",
      paymentsList: "স্থানীয় পেমেন্ট",
    },
    language: {
      en: "English",
      bn: "বাংলা",
    },
    checkout: {
      title: "চেকআউট",
      subtitle: "স্থানীয় পেমেন্ট পদ্ধতিতে আপনার সাবস্ক্রিপশন সম্পন্ন করুন।",
      planSummary: "প্ল্যান সারাংশ",
      selectPlan: "একটি প্ল্যান বেছে নিন",
      currentPlan: "বর্তমান",
      perMonth: "/ মাস",
      perYear: "/ বছর",
      perUserPerMonth: "/ইউজার/মাস",
      perUserPerYear: "/ইউজার/বছর",
      custom: "Custom",
      freePrice: "ফ্রি",
      mostPopular: "সবচেয়ে জনপ্রিয়",
      planSelected: "নির্বাচিত",
      planSelectHint: "এই প্ল্যান বেছে নিন",
      continueToPayment: "পেমেন্টে এগিয়ে যান",
      mobileLabel: "মোবাইল নম্বর",
      mobilePlaceholder: "01XXXXXXXXX",
      pinLabel: "Wallet PIN",
      pinPlaceholder: "৪-অঙ্কের PIN দিন",
      confirmPay: "পেমেন্ট নিশ্চিত করুন",
      payWithStripe: "পেমেন্ট চালিয়ে যান",
      processing: "পেমেন্ট প্রক্রিয়া হচ্ছে…",
      processingHint: "{method}-এ সংযোগ হচ্ছে। এই উইন্ডো বন্ধ করবেন না।",
      successTitle: "পেমেন্ট সফল!",
      successSubtitle: "আপনার {plan} প্ল্যান এখন active।",
      transactionId: "Transaction ID",
      paidWith: "পেমেন্ট",
      continueDashboard: "ড্যাশবোর্ডে যান",
      back: "পেছনে",
      invalidMobile: "সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)।",
      invalidPin: "৪-অঙ্কের wallet PIN দিন।",
      freeActivate: "Free প্ল্যান activate করুন",
      freeSuccess: "আপনার free প্ল্যান প্রস্তুত।",
      contactSales: "সেলসে যোগাযোগ",
      teamHeading: "আপনার টিম সম্পর্কে বলুন",
      teamNote: "Team-এ শেয়ার্ড সিট, অর্গানাইজেশন নলেজ ফাইল ও শেয়ার্ড AI কনটেক্স্ট অন্তর্ভুক্ত।",
      redirectingToStripe: "নিরাপদ চেকআউট খোলা হচ্ছে…",
      paymentCancelled: "পেমেন্ট বাতিল হয়েছে। আপনি যেকোনো সময় আবার চেষ্টা করতে পারেন।",
      organizationNameLabel: "টিমের নাম",
      organizationNamePlaceholder: "আমার টিম",
      seatTypeLabel: "সিট টাইপ",
      seatTypeHint:
        "এটি আপনার কেনা {count}টি সিটের সবগুলোর জন্য টায়ার নির্ধারণ করে। টিম সেটআপ হয়ে গেলে, কোন সহকর্মী প্রিমিয়াম মাল্টিপ্লায়ার ব্যবহার করবে তা Organization Settings → Members থেকে বেছে নিতে পারবেন।",
      seatTypeStandard: "স্ট্যান্ডার্ড",
      seatTypePremium: "প্রিমিয়াম",
      seatTypePremiumBadge: "{multiplier}x ব্যবহার",
      billingPreferenceLabel: "বিলিং পছন্দ",
      billingYearly: "বার্ষিক",
      billingMonthly: "মাসিক",
      billingSaveBadge: "{percent}% সাশ্রয়",
      shareAnalyticsLabel: "Eury অ্যানালিটিক্স শেয়ার করুন",
      shareAnalyticsDesc: "আমার টিমের ডেটা সকল ব্যবহারকারীর জন্য Eury উন্নত করতে ব্যবহৃত হতে পারে।",
      dueTodayLabel: "আজ পরিশোধযোগ্য",
      paymentMethod: "পেমেন্ট পদ্ধতি",
      seatsLabel: "সিট সংখ্যা",
      seatsPriceBreakdown: "{count} সিট × {price}",
      seatsMinHint: "টিম প্ল্যানে সর্বনিম্ন {count}টি সিট অন্তর্ভুক্ত থাকে।",
      seatsDecrease: "সিট কমান",
      seatsIncrease: "সিট বাড়ান",
      steps: {
        review: "রিভিউ",
        confirm: "নিশ্চিত",
        done: "সম্পন্ন",
      },
      couponLabel: "কুপন কোড",
      couponPlaceholder: "কোড লিখুন",
      couponApply: "প্রয়োগ করুন",
      couponApplying: "যাচাই হচ্ছে…",
      couponApplied: "কুপন প্রয়োগ হয়েছে",
      couponInvalid: "এই কুপন কোডটি সঠিক নয়।",
      couponSavings: "আপনি {amount} সাশ্রয় করছেন",
    },
    adjustTeamSeats: {
      title: "সিট পরিচালনা করুন",
      subtitle: "আপনার টিমের সিট সংখ্যা পরিবর্তন করুন।",
      currentNote: "বর্তমানে: {count}টি সিট, {tier} টিয়ার।",
      minSeatsHint: "{count}-এর নিচে যাওয়া যাবে না — আপনার টিমে এখন এতজন সক্রিয় সদস্য আছেন।",
      proratedRefundLabel: "প্রো-রেটেড ক্রেডিট",
      confirm: "সিট আপডেট করুন",
      saving: "আপডেট হচ্ছে…",
      saveFailed: "আপনার সিট আপডেট করা যায়নি। আবার চেষ্টা করুন।",
    },
    creditPackCheckout: {
      title: "AI ক্রেডিট কিনুন",
      subtitle: "অতিরিক্ত AI ব্যবহার ক্রেডিট দিয়ে আপনার অ্যাকাউন্ট টপ-আপ করুন — ৳১ দিয়ে ৳১.০০ ক্রেডিট পাবেন।",
      selectPack: "একটি পরিমাণ বেছে নিন",
      creditGranted: "AI ক্রেডিট",
      successSubtitle: "{amount} AI ক্রেডিট আপনার অ্যাকাউন্টে যোগ হয়েছে।",
    },
    changePlan: {
      title: "প্ল্যান সমন্বয় করুন",
      subtitle: "ভিন্ন প্ল্যানে পরিবর্তন করুন।",
      currentPlanLabel: "বর্তমান প্ল্যান",
      upgradeNote: "আপগ্রেড সাথে সাথে কার্যকর হবে — এই চক্রের বাকি সময়ের জন্য একটি আনুপাতিক পরিমাণ চার্জ করা হবে।",
      downgradeNote:
        "আজ কোনো পেমেন্ট নেই। ডাউনগ্রেড আপনার বর্তমান বিলিং পিরিয়ড শেষে, {date} তারিখে কার্যকর হবে। ততক্ষণ বর্তমান প্ল্যান থাকবে।",
      proratedCredit: "বর্তমান প্ল্যানের অব্যবহৃত সময়ের ক্রেডিট: {amount}",
      dueTodayProrated: "আজ দেয় (আনুপাতিক)",
      noPaymentDue: "আজ কোনো পেমেন্ট নেই",
      renewsAt: "তারপর {date} তারিখে {price}",
      confirmButton: "পরিবর্তন নিশ্চিত করুন",
      cancelPendingButton: "বর্তমান প্ল্যান রাখুন",
      pendingBanner: "{plan}-এ ডাউনগ্রেড হবে {date} তারিখে",
      changeApplied: "আপনার প্ল্যান আপডেট হয়েছে।",
      changeScheduled: "{plan}-এ আপনার ডাউনগ্রেড {date} তারিখে নির্ধারিত হয়েছে।",
      pendingCancelled: "নির্ধারিত ডাউনগ্রেড বাতিল হয়েছে।",
      monthlyToggle: "মাসিক",
      annualToggle: "বার্ষিক",
      annualSavingsBadge: "বার্ষিক বিলিং-এ {percent}% সাশ্রয় করুন",
      yourCurrentPlanButton: "আপনার বর্তমান প্ল্যান",
      downgradeButton: "ডাউনগ্রেড",
      choosePlanButton: "প্ল্যান বেছে নিন",
      getTeamButton: "Team নিন",
      alreadyOnTeamTitle: "আপনি ইতিমধ্যে Teams-এ আছেন",
      alreadyOnTeamSubtitle:
        "সিট সংখ্যা বা Standard বনাম Premium Settings থেকে পরিবর্তন করুন। Pro বা অন্য ব্যক্তিগত প্ল্যানে যেতে উপরে থেকে বেছে নিন।",
      manageSeatsFromCheckout: "সিট পরিচালনা",
      freeLabel: "ফ্রি",
      perMonthShort: "/মাস",
      perUserPerMonthShort: "/ইউজার/মাস",
      enterpriseFooter: "আপনার ব্যবসার জন্য আরও সক্ষমতা প্রয়োজন?",
      enterpriseLearnMore: "আমাদের Enterprise প্ল্যান সম্পর্কে জানুন —",
    },
  },
};

export default bn;
