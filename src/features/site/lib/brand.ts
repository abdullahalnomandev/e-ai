import { getPublicSiteContact } from "@/shared/lib/public-site-contact";

export const BRAND_NAME = "Eury AI";
export const BRAND_TAGLINE = "The AI Workspace for Modern Teams";
/** Hero kicker — product name on the dark hero band. */
export const SITE_STUDIO_KICKER = BRAND_NAME;

const contact = getPublicSiteContact();
export const BRAND_EMAIL = contact.email;
export const BRAND_MAILTO = `mailto:${BRAND_EMAIL}`;
