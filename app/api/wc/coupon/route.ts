import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { limitRequests } from "@/lib/security/rate-limit";
import { CouponError, applyCouponCode, removeCoupon } from "@/lib/woocommerce/coupons";
import { CART_COOKIE, parseLocalCart } from "@/lib/woocommerce/store-api";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 30,
};

function withCart(cart: ReturnType<typeof parseLocalCart>) {
  const response = NextResponse.json(cart);
  response.cookies.set(CART_COOKIE, JSON.stringify(cart), COOKIE_OPTIONS);
  return response;
}

export async function POST(request: Request) {
  // Slows down guessing of coupon codes from one address.
  const limited = limitRequests(request, "coupon", 12, 10 * 60 * 1000);
  if (limited) return limited;

  const body = (await request.json().catch(() => null)) as { code?: unknown } | null;
  const code = typeof body?.code === "string" ? body.code.trim() : "";
  if (code.length > 64) {
    return NextResponse.json({ error: "Te kode ni v trgovini." }, { status: 400 });
  }

  const cookieStore = await cookies();
  const cart = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);

  try {
    return withCart(await applyCouponCode(cart, code));
  } catch (error) {
    const message =
      error instanceof CouponError
        ? error.message
        : "Kode ni mogoče uporabiti.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  const cart = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);
  return withCart(removeCoupon(cart));
}
