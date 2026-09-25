import { NextResponse } from "next/server";
import { CART_COOKIE } from "@/lib/woocommerce/store-api";

const COOKIE_CLEAR = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 0,
};

/**
 * Stripe success_url lands here so the local cart cookie is cleared only
 * after payment, then the shopper sees the order confirmation page.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const order = url.searchParams.get("order") ?? "";
  const dest = new URL("/narocilo-uspesno/", url.origin);
  if (order) dest.searchParams.set("order", order);

  const response = NextResponse.redirect(dest);
  response.cookies.set(CART_COOKIE, "", COOKIE_CLEAR);
  return response;
}
