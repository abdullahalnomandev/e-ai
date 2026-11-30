import type { MetadataRoute } from "next";
import { locales } from "@/shared/lib/i18n/config";
import { getPublicSiteUrl } from "@/shared/lib/site-url";

const PRIVATE_SEGMENTS = [
  "dashboard",
  "admin",
  "projects",
  "login",
  "register",
  "forgot-password",
  "reset-password",
  "check-email",
  "verify-email",
  "checkout",
  "settings",
  "agent",
  "webagent",
];

export default function robots(): MetadataRoute.Robots {
  const base = getPublicSiteUrl();
  const disallow = [
    "/api/",
    ...locales.flatMap((locale) =>
      PRIVATE_SEGMENTS.map((segment) => `/${locale}/${segment}`),
    ),
  ];

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow,
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
