import { withMarketingPlanPrices, type MarketingPricingPlanCopy } from "@/features/pricing/lib/plans";
import type { Messages } from "@/locales/types";
import type { Locale } from "./i18n/config";
import { isBdRegion } from "./site-region";

/** Message patches: `bn` = Bangladesh deployment, `en` = international. */
export type DefineCountry = "en" | "bn";

/** Driven by `NEXT_PUBLIC_SITE_REGION` (see `getSiteRegion`). */
export function getDefineCountry(): DefineCountry {
  return isBdRegion() ? "bn" : "en";
}

export function isBangladeshDeployment(): boolean {
  return isBdRegion();
}

/** International comparison copy in `en` messages. */
export const INTERNATIONAL_PAYMENT_US = "Stripe, PayPal, Helcim";

/** Checkout / provider names — avoid in public marketing copy. */
export const LOCAL_PAYMENT_METHODS_LATIN = "bKash, Nagad, Rocket";
export const LOCAL_PAYMENT_METHODS_BN = "বিকাশ, নগদ, রকেট";

/** Public marketing — no wallet brand names. */
export const LOCAL_PAYMENT_GENERIC_EN = "Local payments";
export const LOCAL_PAYMENT_GENERIC_BN = "স্থানীয় পেমেন্ট";
export const LOCAL_PAYMENT_TRUST_EN = "Local payments";
export const LOCAL_PAYMENT_TRUST_BN = "স্থানীয় পেমেন্ট";

/** Lowest paid tier — keep in sync with `pricing-display.json` → `plans.student`. */
export const BD_STUDENT_MONTHLY_BDT = 149;

export const BD_ENTRY_PRICE_EN = `From ৳${BD_STUDENT_MONTHLY_BDT}`;
export const BD_ENTRY_PRICE_BN = "৳১৪৯ থেকে";
export const BD_ENTRY_PRICE_STAT_EN = `৳${BD_STUDENT_MONTHLY_BDT}`;
export const BD_ENTRY_PRICE_STAT_BN = "৳১৪৯";
export const BD_ENTRY_PRICE_MO_EN = `From ৳${BD_STUDENT_MONTHLY_BDT}/mo`;
export const BD_ENTRY_PRICE_MO_BN = "৳১৪৯/মাস থেকে";
export const BD_ENTRY_PRICE_PERK_BN = "৳১৪৯/মাস থেকে";
/** BDT marketing amounts — Latin digits for English UI on BD deploy. */
export const BD_STACK_MONTHLY_EN = "৳6,000–8,000+";
export const BD_IDE_RANGE_EN = "৳2,000–4,000+";
export const BD_IDE_FROM_EN = "৳2,000+";
export const BD_SAVINGS_HEADLINE_EN = "Save ৳5,000+";

type ComparisonRow = { label: string; them: string; us: string };

export function localPaymentMethodsLabel(locale: Locale): string {
  return locale === "bn" ? LOCAL_PAYMENT_GENERIC_BN : LOCAL_PAYMENT_GENERIC_EN;
}

/** Public marketing surfaces (pricing footers, contact, logos fallback). */
export function localPaymentMethodsLabelForLocale(locale: string): string {
  return locale === "bn" ? LOCAL_PAYMENT_GENERIC_BN : LOCAL_PAYMENT_GENERIC_EN;
}

/** English UI on BD deploy — positioning aligned with `bn.ts`, not international `en.ts`. */
function patchBangladeshEnglishCopy(messages: Messages): Messages {
  const pay = LOCAL_PAYMENT_GENERIC_EN.toLowerCase();

  return {
    ...messages,
    site: {
      ...messages.site,
      tagline: "The AI Workspace for Modern Teams",
      description:
        "One affordable subscription for every leading AI model — simple local checkout. Pricing built for how you work.",
    },
    hero: {
      ...messages.hero,
      badge: "All leading models · Local payments accepted",
      headline: "One subscription.",
      headlineLine2: "Every leading",
      headlineAccent: "AI model.",
      subtext:
        "Leading AI models in one workspace — chat, code, and documents with GPT, Claude, Gemini, DeepSeek, and more.\n\nOne Workspace. Multiple AI Models. Unlimited Possibilities.",
    },
    problems: messages.problems.map((item, index) => {
      if (index === 0) {
        return {
          ...item,
          description: `ChatGPT Plus, Claude Pro, and Gemini Advanced each cost ${BD_IDE_FROM_EN}/month — adding up fast.`,
        };
      }
      return item;
    }),
    whyChooseUs: messages.whyChooseUs.map((item, index) => {
      if (index === 1) {
        return {
          ...item,
          description: "Plans priced for everyday work — far less than paying for each tool separately",
        };
      }
      if (index === 2) {
        return {
          ...item,
          title: "Local payments",
          description: `Pay with ${pay} — no international card required`,
        };
      }
      return item;
    }),
    trustItems: messages.trustItems.map((item) =>
      item.label === "Secure payments" ? { ...item, description: LOCAL_PAYMENT_TRUST_EN } : item
    ),
    faqs: messages.faqs.map((item) =>
      item.question === "How do payments work?"
        ? {
            ...item,
            answer:
              "We offer a simple and secure payment process. Just choose your preferred payment method and complete your purchase in a few easy steps.",
          }
        : item
    ),
    sections: {
      ...messages.sections,
      problem: {
        ...messages.sections.problem,
        description:
          "Getting the best AI shouldn't require international cards, USD pricing, or juggling disconnected tools.",
      },
      pricing: {
        ...messages.sections.pricing,
        description:
          "Get access to leading AI models with simple, transparent pricing. No hidden charges, convenient local payment options, and flexible plans to match your needs.",
        tagline: "",
        taglineTags: ["Start Free", "Upgrade Anytime", "Pay Locally"],
      },
      contact: {
        ...messages.sections.contact,
        description: "Join developers, students, and creators worldwide. Start free — upgrade with local payments.",
      },
      about: {
        ...messages.sections.about,
        description:
          "We built Eury AI for builders everywhere: one workspace, every leading model, and billing that works the way you pay.",
      },
    },
    product: {
      ...messages.product,
      systemLayers: messages.product.systemLayers,
      pricing: {
        ...messages.product.pricing,
        payWith: "Pay with",
      },
    },
    ui: {
      ...messages.ui,
      contactForm: {
        ...messages.ui.contactForm,
        paymentsList: LOCAL_PAYMENT_GENERIC_EN,
      },
      checkout: {
        ...messages.ui.checkout,
        payWithStripe: "Continue to payment",
      },
    },
    legalPages: {
      ...messages.legalPages,
      compare: {
        ...messages.legalPages.compare,
        savingsHeadline: BD_SAVINGS_HEADLINE_EN,
      },
    },
    savings: {
      ...messages.savings,
      euryWay: {
        ...messages.savings.euryWay,
        price: BD_ENTRY_PRICE_STAT_EN,
        note: "Student plan · every leading model",
        perks: messages.savings.euryWay.perks.map((perk) =>
          perk === "Stripe, PayPal, or Helcim checkout" ? `Pay with ${LOCAL_PAYMENT_GENERIC_EN.toLowerCase()}` : perk
        ),
      },
    },
    useCases: {
      ...messages.useCases,
      items: messages.useCases.items.map((item, index) =>
        index === 0 ? { ...item, perk: BD_ENTRY_PRICE_MO_EN } : item
      ),
    },
  };
}

type EuryCodeMessages = Messages["euryCode"];

/** English locale on BD deploy — BDT symbols + Latin digits, local payment copy. */
function patchBangladeshEuryCodeEnglish(euryCode: EuryCodeMessages): EuryCodeMessages {
  const pay = LOCAL_PAYMENT_GENERIC_EN.toLowerCase();

  return {
    ...euryCode,
    hero: {
      ...euryCode.hero,
      stats:
        euryCode.hero.stats.length > 0
          ? euryCode.hero.stats.map((stat, i) =>
              i === 2 ? { ...stat, value: BD_ENTRY_PRICE_STAT_EN, label: "from / month" } : stat
            )
          : euryCode.hero.stats,
    },
    whyChoose: {
      ...euryCode.whyChoose,
      subtitle:
        "From solo freelancers to startup teams — Eury Desktop gives you Cursor-level AI superpowers with affordable local pricing and payments.",
      items: euryCode.whyChoose.items.map((item, i) => {
        if (i === 1) {
          return {
            ...item,
            title: "Pay your way",
            description: `Subscribe with ${pay}. No international card, PayPal workarounds, or FX surprise fees.`,
            highlight: BD_ENTRY_PRICE_EN,
            highlightCaption: "Student plan · all models",
          };
        }
        return item;
      }),
    },
    useCases: {
      ...euryCode.useCases,
      items: euryCode.useCases.items.map((item, i) =>
        i === 1
          ? {
              ...item,
              description:
                "Deliver client projects faster with agent-assisted scaffolding, tests, and refactors — without foreign tool subscriptions.",
            }
          : item
      ),
    },
    models: {
      ...euryCode.models,
      benefits: euryCode.models.benefits.map((b, i) =>
        i === 2
          ? {
              ...b,
              description: `Stop paying ৳2,000 here and ৳2,500 there. Eury Desktop bundles everything you need.`,
            }
          : b
      ),
    },
    value: {
      ...euryCode.value,
      title: "World-class tools at",
      titleAccent: "fair prices.",
      subtitle: `Global AI IDEs typically cost ${BD_IDE_RANGE_EN} per month and expect international payments. Eury Desktop is priced for local payments and predictable billing.`,
      compareGlobalPrice: BD_IDE_RANGE_EN,
      pricing: {
        ...euryCode.value.pricing,
        price: BD_ENTRY_PRICE_MO_EN,
        caption: `Pay with ${LOCAL_PAYMENT_GENERIC_EN.toLowerCase()}`,
      },
      points: euryCode.value.points.map((p, i) =>
        i === 0
          ? {
              ...p,
              title: "No FX surprises",
              description:
                "Pay in local currency with methods you already use. Your subscription stays predictable month to month.",
            }
          : p
      ),
    },
    testimonials: {
      ...euryCode.testimonials,
      items: euryCode.testimonials.items.map((t, i) => {
        if (i === 0) {
          return {
            ...t,
            quote: `I was paying for Cursor in foreign currency every month. Eury Desktop gives the same agent workflows with local billing — an easy switch.`,
          };
        }
        if (i === 2) {
          return {
            ...t,
            quote: `As a student, I couldn't budget ${BD_IDE_FROM_EN}/month. Eury Desktop lets me learn React and debug assignments with real codebase context at a price I can afford.`,
          };
        }
        return t;
      }),
    },
    features: {
      ...euryCode.features,
      items: euryCode.features.items.map((item) =>
        item.title === "Global checkout"
          ? {
              ...item,
              title: "Local payments",
              description: `Subscribe with ${pay}. Local billing — not corporate card-only checkout.`,
            }
          : item
      ),
    },
    comparison: {
      ...euryCode.comparison,
      subtitle:
        "Same AI-native coding experience — without single-model lock-in, foreign pricing, or payment barriers.",
    },
  };
}

/** English UI on a Bangladesh deployment — mirrors `bn.ts` comparison, no USD / Stripe copy. */
const BD_COMPARISON_ROWS_EN: ComparisonRow[] = [
  { label: "Monthly Cost", them: BD_STACK_MONTHLY_EN, us: `Starting at ৳${BD_STUDENT_MONTHLY_BDT}` },
  {
    label: "AI Providers",
    them: "Separate subscriptions for each provider",
    us: "50+ AI models in one place",
  },
  {
    label: "Payment Options",
    them: "International payment methods",
    us: "Convenient local payment options",
  },
  { label: "Chat History", them: "Scattered across different apps", us: "Unified chat history" },
  { label: "Switching Models", them: "Switch between different platforms", us: "Switch models with one click" },
  {
    label: "Pricing Approach",
    them: "Standard global pricing",
    us: "Affordable, locally focused pricing",
  },
  { label: "User Experience", them: "Multiple apps and accounts", us: "One unified workspace" },
];

type EuryCodeComparisonRow = Messages["euryCode"]["comparison"]["rows"][number];

const BD_EURY_CODE_COMPARISON_ROWS_EN: EuryCodeComparisonRow[] = [
  {
    label: "Monthly price",
    cursor: "USD 20+",
    claudeCode: "USD 20+ (Pro)",
    us: BD_ENTRY_PRICE_EN,
  },
  {
    label: "Payment methods",
    cursor: "International card",
    claudeCode: "International card",
    us: LOCAL_PAYMENT_GENERIC_EN,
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
];

function patchBnLocaleComparisonRows(rows: ComparisonRow[]): ComparisonRow[] {
  let changed = false;
  const next = rows.map((row) => {
    if (row.label !== "পেমেন্ট পদ্ধতি") return row;
    const patched = { ...row };
    const brandedUs =
      row.us === LOCAL_PAYMENT_METHODS_LATIN ||
      row.us === LOCAL_PAYMENT_METHODS_BN ||
      row.us === LOCAL_PAYMENT_GENERIC_EN;
    if (brandedUs) {
      patched.us = LOCAL_PAYMENT_GENERIC_BN;
      changed = true;
    }
    if (row.them === "শুধু আন্তর্জাতিক কার্ড" || row.them === "বিকাশ, নগদ, রকেট নেই") {
      patched.them = "স্থানীয় পেমেন্ট নেই";
      changed = true;
    }
    return patched;
  });
  return changed ? next : rows;
}

/** Bengali UI — payment names in Bengali script (any deployment). */
function patchBnLocalePaymentDisplay(messages: Messages): Messages {
  let next = messages;
  const paymentsList = LOCAL_PAYMENT_GENERIC_BN;

  if (next.ui.contactForm.paymentsList !== paymentsList) {
    next = {
      ...next,
      ui: {
        ...next.ui,
        contactForm: {
          ...next.ui.contactForm,
          paymentsList,
        },
      },
    };
  }

  const comparisonRows = patchBnLocaleComparisonRows(next.comparison.rows);
  if (comparisonRows !== next.comparison.rows) {
    next = {
      ...next,
      comparison: { ...next.comparison, rows: comparisonRows },
    };
  }

  const euryRows = next.euryCode.comparison.rows.map((row) => {
    if (row.label !== "পেমেন্ট পদ্ধতি") return row;
    if (
      row.us === LOCAL_PAYMENT_METHODS_LATIN ||
      row.us === LOCAL_PAYMENT_METHODS_BN ||
      row.us === LOCAL_PAYMENT_GENERIC_EN
    ) {
      return { ...row, us: LOCAL_PAYMENT_GENERIC_BN };
    }
    return row;
  });
  if (euryRows.some((row, i) => row !== next.euryCode.comparison.rows[i])) {
    next = {
      ...next,
      euryCode: {
        ...next.euryCode,
        comparison: { ...next.euryCode.comparison, rows: euryRows },
      },
    };
  }

  return next;
}

/** Shared BD payment + legal copy fixes (en + bn UI on this deployment). */
function patchBangladeshPaymentsAndLegal(messages: Messages, locale: Locale): Messages {
  const viewPricingMeta =
    locale === "bn"
      ? "Free, Pro, Pro+, Ultra ও Teams প্ল্যান তুলনা করুন। GPT, Claude, Gemini, DeepSeek, Grok সহ এক সাবস্ক্রিপশন — স্থানীয় পেমেন্টে চেকআউট।"
      : "Compare Free, Pro, Pro+, Ultra, and Teams. One subscription for GPT, Claude, Gemini, DeepSeek, and Grok — checkout with local payments.";

  const blogIntro =
    locale === "bn"
      ? "Eury AI-এর গভীর গাইড — চ্যাটে মডেল বদল, compare, Pro-তে ডকুমেন্ট, Eury Desktop, Teams বিলিং, ও স্থানীয় চেকআউট। ড্যাশবোর্ডে যে প্রোডাক্ট, সেই প্রোডাক্ট নিয়েই লেখা।"
      : "Deep dives on Eury AI — chat, compare, documents on Pro, Eury Desktop, Teams billing, and local checkout. Same product you use in the dashboard.";

  const checkoutHighlight =
    locale === "bn"
      ? {
          title: "স্থানীয় চেকআউট",
          description: `${LOCAL_PAYMENT_GENERIC_BN} দিয়ে পেমেন্ট — আন্তর্জাতিক কার্ডের দরকার নেই।`,
        }
      : {
          title: "Local checkout",
          description: "Pay locally — no international card required.",
        };

  const blogPlanTopic =
    locale === "bn"
      ? {
          title: "প্ল্যান ও চেকআউট",
          description: "Free → Pro → Teams — কখন আপগ্রেড করবেন ও স্থানীয় পেমেন্ট কীভাবে কাজ করে।",
        }
      : { title: "Plans & checkout", description: "Free → Pro → Teams — when to upgrade and how checkout works." };

  const topics = messages.legalPages.blog.topics.map((topic, index) =>
    index === 1 ? { ...topic, ...blogPlanTopic } : topic
  );

  const highlights = messages.legalPages.viewPricing.highlights.map((item, index) =>
    index === 1 ? { ...item, ...checkoutHighlight } : item
  );

  const agenticLabel = locale === "bn" ? "এজেন্টিক ওয়ার্কফ্লো" : "Agentic workflows";

  return {
    ...messages,
    sections: {
      ...messages.sections,
      pricing: {
        ...messages.sections.pricing,
        agenticWorkflowCompareLabel: agenticLabel,
      },
    },
    product: {
      ...messages.product,
      systemLayers: messages.product.systemLayers,
    },
    ui: {
      ...messages.ui,
      checkout: {
        ...messages.ui.checkout,
        payWithStripe: locale === "bn" ? "পেমেন্ট চালিয়ে যান" : "Continue to payment",
        redirectingToStripe: locale === "bn" ? "নিরাপদ চেকআউট খোলা হচ্ছে…" : "Opening secure checkout…",
      },
    },
    legalPages: {
      ...messages.legalPages,
      viewPricing: {
        ...messages.legalPages.viewPricing,
        meta: { ...messages.legalPages.viewPricing.meta, description: viewPricingMeta },
        highlights,
        ctaDescription:
          locale === "bn"
            ? "ডেভেলপার, শিক্ষার্থী ও দলের সাথে যোগ দিন। ফ্রি শুরু করুন — স্থানীয় পেমেন্টে আপগ্রেড করুন।"
            : "Join developers, students, and teams worldwide. Start free — upgrade with local payments.",
      },
      blog: {
        ...messages.legalPages.blog,
        intro: blogIntro,
        topics,
      },
    },
  };
}

function patchBangladeshDeployment(messages: Messages, locale: Locale): Messages {
  let next = patchBangladeshPaymentsAndLegal(messages, locale);

  if (locale === "en") {
    next = patchBangladeshEnglishCopy(next);
    next = {
      ...next,
      comparison: {
        ...next.comparison,
        rows: BD_COMPARISON_ROWS_EN,
      },
      euryCode: patchBangladeshEuryCodeEnglish({
        ...next.euryCode,
        comparison: {
          ...next.euryCode.comparison,
          rows: BD_EURY_CODE_COMPARISON_ROWS_EN,
        },
      }),
    };
    return next;
  }

  return patchBangladeshBengaliCopy(next);
}

function patchBangladeshEuryCodeBengali(euryCode: EuryCodeMessages): EuryCodeMessages {
  return {
    ...euryCode,
    hero: {
      ...euryCode.hero,
      stats:
        euryCode.hero.stats.length > 0
          ? euryCode.hero.stats.map((stat, i) =>
              i === 2 ? { ...stat, value: BD_ENTRY_PRICE_STAT_BN, label: "থেকে / মাস" } : stat
            )
          : euryCode.hero.stats,
    },
    whyChoose: {
      ...euryCode.whyChoose,
      items: euryCode.whyChoose.items.map((item, i) =>
        i === 1
          ? {
              ...item,
              highlight: BD_ENTRY_PRICE_BN,
              highlightCaption: "Student প্ল্যান · সব মডেল",
            }
          : item
      ),
    },
    value: {
      ...euryCode.value,
      pricing: {
        ...euryCode.value.pricing,
        price: BD_ENTRY_PRICE_MO_BN,
      },
    },
    comparison: {
      ...euryCode.comparison,
      rows: euryCode.comparison.rows.map((row) =>
        row.label === "মাসিক মূল্য"
          ? { ...row, cursor: "৳২,০০০+", claudeCode: "৳২,০০০+ (Pro)", us: BD_ENTRY_PRICE_BN }
          : row
      ),
    },
  };
}

/** Bengali UI on BD deploy — fix int-locale leftovers in `bn.ts` source. */
function patchBangladeshBengaliCopy(messages: Messages): Messages {
  const aboutBlurb =
    "আলাদা সাবস্ক্রিপশন ও অ্যাপ ঘোরানো বন্ধ করতে আমরা Eury AI বানিয়েছি — এক ওয়ার্কস্পেস, সব প্রধান মডেল, স্থানীয় চেকআউট যেটা আপনার মতো কাজ করে।";

  const comparisonRows = messages.comparison.rows.map((row) =>
    row.label === "মাসিক খরচ" ? { ...row, us: "৳১৪৯ থেকে শুরু" } : row
  );

  return {
    ...messages,
    comparison: { ...messages.comparison, rows: comparisonRows },
    sections: {
      ...messages.sections,
      about: { ...messages.sections.about, description: aboutBlurb },
    },
    useCases: {
      ...messages.useCases,
      items: messages.useCases.items.map((item, index) =>
        index === 0 ? { ...item, perk: BD_ENTRY_PRICE_PERK_BN } : item
      ),
    },
    savings: {
      ...messages.savings,
      euryWay: {
        ...messages.savings.euryWay,
        price: BD_ENTRY_PRICE_STAT_BN,
        note: "Student প্ল্যান · সব leading মডেল",
      },
    },
    legalPages: {
      ...messages.legalPages,
      about: { ...messages.legalPages.about, intro: aboutBlurb },
    },
    euryCode: patchBangladeshEuryCodeBengali(messages.euryCode),
  };
}

type MessagesBeforePricing = Omit<Messages, "pricingPlans"> & {
  pricingPlans: readonly MarketingPricingPlanCopy[];
};

export function applyDefineCountryToMessages(messages: MessagesBeforePricing, locale: Locale): Messages {
  let next = locale === "bn" ? patchBnLocalePaymentDisplay(messages as Messages) : (messages as Messages);

  if (isBangladeshDeployment()) {
    next = patchBangladeshDeployment(next, locale);
  }

  return withMarketingPlanPrices(next, locale);
}
