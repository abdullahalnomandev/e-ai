/**
 * This project is the Bangladesh landing site: region is fixed at build time and no
 * environment variable switches it. (The international site lives in `website-int`.)
 */
export type SiteRegion = "bd";

export const SITE_REGION: SiteRegion = "bd";

export function getSiteRegion(): SiteRegion {
  return SITE_REGION;
}

export function isBdRegion(): boolean {
  return true;
}
