/** Bengali overlays for blog listing + article chrome (body stays English until fully translated). */
export const blogPostBnBySlug: Record<
  string,
  { title: string; excerpt: string; date: string; category: string }
> = {
  "one-subscription-five-models": {
    title: "একটি Eury সাবস্ক্রিপশন কেন পাঁচটি AI ট্যাবের চেয়ে ভালো",
    excerpt:
      "GPT, Claude, Gemini, DeepSeek ও Grok এক ওয়ার্কস্পেসে — আলাদা লগইন, বিল ও হারিয়ে যাওয়া কনটেক্স্ট কীভাবে কমায়।",
    date: "১০ মার্চ, ২০২৬",
    category: "প্রোডাক্ট",
  },
  "compare-models-without-copy-paste": {
    title: "Eury-তে GPT, Claude ও Gemini তুলনা করুন",
    excerpt:
      "এক প্রম্পটে পাশাপাশি মডেল চালান — জয়ী উত্তর চ্যাটে চালিয়ে যান, কনটেক্স্ট হারাবেন না।",
    date: "২৮ ফেব্রুয়ারি, ২০২৬",
    category: "ওয়ার্কফ্লো",
  },
  "global-checkout-for-ai-saas": {
    title: "Eury-তে বিলিং: স্থানীয় পেমেন্ট ও স্বচ্ছ প্ল্যান",
    excerpt:
      "Free থেকে Pro, Pro+, Ultra ও Teams-এ আপগ্রেড — স্থানীয় পেমেন্ট দিয়ে দ্রুত চেকআউট।",
    date: "১৪ ফেব্রুয়ারি, ২০২৬",
    category: "প্রোডাক্ট",
  },
  "document-analysis-in-one-thread": {
    title: "Eury চ্যাটে PDF, Excel ও ইমেজ",
    excerpt:
      "Pro প্ল্যানে ডকুমেন্ট ও স্প্রেডশিট বিশ্লেষণ একই থ্রেডে — কোডিং ও রিসার্চের পাশাপাশি।",
    date: "৩০ জানুয়ারি, ২০২৬",
    category: "ওয়ার্কফ্লো",
  },
  "shipping-faster-with-eury-code": {
    title: "Eury Desktop: চ্যাটের একই অ্যাকাউন্টে IDE AI",
    excerpt:
      "Eury Desktop এডিটর-গ্রেড সহায়তা আপনার Eury লগইনে — আলাদা সাবস্ক্রিপশন ছাড়াই মাল্টি-মডেল।",
    date: "১২ জানুয়ারি, ২০২৬",
    category: "ইঞ্জিনিয়ারিং",
  },
  "team-knowledge-without-another-silo": {
    title: "Eury-তে Teams, প্রজেক্ট ও org knowledge",
    excerpt:
      "Teams প্ল্যানে শেয়ারড প্রজেক্ট, নলেজ ফাইল ও per-seat বিলিং — আরেকটি “wiki AI” ছাড়াই।",
    date: "১৮ ডিসেম্বর, ২০২৫",
    category: "ইঞ্জিনিয়ারিং",
  },
  "switch-models-during-a-live-project": {
    title: "থ্রেড হারানো ছাড়াই মাঝপথে মডেল বদল",
    excerpt:
      "মডেল মেনু, পিন করা চ্যাট ও এক্সপোর্ট — সপ্তাহ ধরে চলা প্রজেক্টে ধাপে ধাপে গাইড।",
    date: "২২ নভেম্বর, ২০২৫",
    category: "ওয়ার্কফ্লো",
  },
  "free-plan-to-pro-upgrade-guide": {
    title: "Eury-তে Free থেকে Pro-তে কখন আপগ্রেড করবেন",
    excerpt:
      "দৈনিক লিমিট, ডকুমেন্ট আপলোড, ওয়েব সার্চ ও প্রায়োরিটি স্পিড — Pro দরকারের স্পষ্ট সংকেত।",
    date: "৮ নভেম্বর, ২০২৫",
    category: "প্রোডাক্ট",
  },
  "provider-pages-and-model-trust": {
    title: "Eury মডেল গ্যালারিতে প্রোভাইডার বেছে নেওয়া",
    excerpt:
      "OpenAI, Anthropic, Google, DeepSeek বা xAI — কাজ অনুযায়ী প্রোভাইডার পেজ কীভাবে সাহায্য করে।",
    date: "১৯ অক্টোবর, ২০২৫",
    category: "প্রোডাক্ট",
  },
};

export function localizeBlogPostsForBn<T extends { slug: string; title: string; excerpt: string; date: string; category: string; body: string[] }>(
  posts: T[],
): T[] {
  return posts.map((post) => {
    const bn = blogPostBnBySlug[post.slug];
    if (!bn) return { ...post, body: [...post.body] };
    return { ...post, ...bn, body: [...post.body] };
  });
}
