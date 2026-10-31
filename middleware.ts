import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { seoRedirects } from "@/config/redirects";
import { legacyWpIds } from "@/config/legacy-wp-ids";

const exactRedirects = new Map<string, string>();
for (const rule of seoRedirects) {
  if (!rule.source.includes(":")) {
    exactRedirects.set(rule.source, rule.destination);
  }
}

function go(
  request: NextRequest,
  destination: string,
  keepSearch = false,
) {
  const url = request.nextUrl.clone();
  const target = new URL(destination, request.url);
  url.pathname = target.pathname.endsWith("/")
    ? target.pathname
    : `${target.pathname}/`;
  url.search = keepSearch ? request.nextUrl.search : target.search;
  url.hash = "";
  if (
    url.pathname === request.nextUrl.pathname &&
    url.search === request.nextUrl.search
  ) {
    return NextResponse.next();
  }
  return NextResponse.redirect(url, 308);
}

function withSlash(pathname: string) {
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

function exactDestination(pathname: string) {
  return (
    exactRedirects.get(pathname) ??
    exactRedirects.get(withSlash(pathname)) ??
    null
  );
}

/** Vzorci, ki jih točna mapa ne pokrije (paginacija, račun, star checkout). */
function patternDestination(pathname: string) {
  const path = withSlash(pathname);
  let match = path.match(/^\/checkout\/order-received\/([^/]+)\/$/);
  if (match) return `/narocilo-uspesno/?order=${encodeURIComponent(match[1])}`;

  match = path.match(/^(.*)\/page\/\d+\/$/);
  if (match) {
    const base = match[1] ? `${match[1]}/` : "/";
    return exactDestination(base) ?? base;
  }

  if (
    path !== "/feed/" &&
    path !== "/comments/feed/" &&
    /\/feed\/$/.test(path)
  ) {
    const base = path.replace(/\/feed\/$/, "/");
    return exactDestination(base) ?? base;
  }

  if (/^\/search\/[^/]+\/$/.test(path)) return "/trgovina/";
  if (/^\/my-account\/.+/.test(path)) return "/";
  if (/^\/moj-racun\/.+/.test(path)) return "/";

  match = path.match(/^\/product-category\/[^/]+\/([^/]+)\/$/);
  if (match && match[1] !== "page") {
    return "/trgovina/";
  }

  return null;
}

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  const addToCart = searchParams.get("add-to-cart");
  if (addToCart) {
    return go(request, legacyWpIds[addToCart] ?? "/trgovina/");
  }

  const wpId = searchParams.get("p") ?? searchParams.get("page_id");
  if (wpId && legacyWpIds[wpId]) {
    return go(request, legacyWpIds[wpId]);
  }

  if (searchParams.has("s")) {
    return go(request, "/trgovina/");
  }

  if (
    searchParams.has("ic_mega_menu") ||
    searchParams.has("mailpoet_page")
  ) {
    return go(request, withSlash(pathname));
  }

  const mapped = exactDestination(pathname) ?? patternDestination(pathname);
  if (mapped) return go(request, mapped);

  if (
    !pathname.endsWith("/") &&
    !pathname.includes(".") &&
    pathname !== "/"
  ) {
    return go(request, `${pathname}/`, true);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
