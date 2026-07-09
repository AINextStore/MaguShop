import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Normalizacija brez trailing slash → z trailing slash (razen root assets)
  if (
    !pathname.endsWith("/") &&
    !pathname.includes(".") &&
    pathname !== "/"
  ) {
    return NextResponse.redirect(
      new URL(`${pathname}/`, request.url),
      308,
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
