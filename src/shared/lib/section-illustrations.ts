/** Unique illustration per landing section — no file reused twice. */
export const SECTION_ILLUSTRATIONS = {
  process: "/illustrations/remote-work.svg",
  howItWorks: "/illustrations/achievement-teal.svg",
  services: "/illustrations/creative-work-violet.svg",
  chatShowcase: "/illustrations/remote-work-blue.svg",
  features: "/illustrations/success-violet.svg",
  works: "/illustrations/creative-work-blue.svg",
  useCases: "/illustrations/remote-work-amber.svg",
  pricing: "/illustrations/success-amber.svg",
  valueSavings: "/illustrations/achievement-amber.svg",
  comparison: "/illustrations/success-blue.svg",
  whyChoose: "/illustrations/remote-work-violet.svg",
  testimonials: "/illustrations/creative-work-amber.svg",
  trust: "/illustrations/success.svg",
  faq: "/illustrations/faq-support.svg",
  contact: "/illustrations/create-account.svg",
} as const;

export type SectionIllustrationKey = keyof typeof SECTION_ILLUSTRATIONS;
