import { NextRequest, NextResponse } from "next/server";
import {
  defaultLocale,
  isLocale,
  localeCookie,
  locales,
  type Locale,
} from "@/shared/lib/i18n/config";
import { LEGACY_MARKETING_URL_SEGMENT } from "@/features/site/lib/legacy-marketing-url";

function resolveLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(localeCookie)?.value;
  if (cookieLocale && isLocale(cookieLocale)) return cookieLocale;
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Admin routes: no locale prefix; legacy /admin/login → shared login
  if (pathname === "/admin/login" || pathname.startsWith("/admin/login/")) {
    const locale = resolveLocale(request);
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}/login`;
    url.searchParams.set("redirect", "/admin");
    return NextResponse.redirect(url);
  }

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return NextResponse.next();
  }

  const pathnameHasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  if (pathnameHasLocale) {
    const localeSegment = pathname.split("/")[1];
    if (isLocale(localeSegment)) {
      const afterLocale = pathname.slice(`/${localeSegment}`.length) || "";
      const legacyPrefix = `/${LEGACY_MARKETING_URL_SEGMENT}`;
      if (afterLocale === legacyPrefix || afterLocale.startsWith(`${legacyPrefix}/`)) {
        const url = request.nextUrl.clone();
        const rest = afterLocale.slice(legacyPrefix.length) || "";
        url.pathname =
          rest === "" || rest === "/"
            ? `/${localeSegment}`
            : `/${localeSegment}${rest}`;
        return NextResponse.redirect(url, 308);
      }
    }
  }

  if (!pathnameHasLocale) {
    const locale = resolveLocale(request);
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
    return NextResponse.redirect(url);
  }

  const locale = pathname.split("/")[1];
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);
  if (isLocale(locale)) {
    requestHeaders.set("x-locale", locale);
  }

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  if (isLocale(locale)) {
    response.cookies.set(localeCookie, locale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|payments).*)"],
};
