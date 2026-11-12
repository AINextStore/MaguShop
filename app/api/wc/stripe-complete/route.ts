import { NextResponse } from "next/server";
import { limitRequests } from "@/lib/security/rate-limit";
import { retrieveStripePaymentIntent } from "@/lib/stripe-server";
import { CART_COOKIE } from "@/lib/woocommerce/store-api";
import { updateRestOrderStatus } from "@/lib/woocommerce/rest-orders";

export const dynamic = "force-dynamic";

const COOKIE_CLEAR = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 0,
};

/**
 * Confirms a card payment that already succeeded on this page, then marks
 * the WooCommerce order paid. The PaymentIntent is verified with Stripe
 * before the order status changes.
 */
export async function POST(request: Request) {
  const limited = limitRequests(request, "stripe-complete", 20, 10 * 60 * 1000);
  if (limited) return limited;

  const body = ((await request.json().catch(() => null)) ?? {}) as {
    orderId?: unknown;
    paymentIntentId?: unknown;
  };

  const orderId = Number(body.orderId);
  const paymentIntentId =
    typeof body.paymentIntentId === "string" ? body.paymentIntentId.trim() : "";
  if (
    !Number.isInteger(orderId) ||
    orderId <= 0 ||
    !/^pi_[A-Za-z0-9_]{6,120}$/.test(paymentIntentId)
  ) {
    return NextResponse.json(
      { error: "Manjkajo podatki o plačilu." },
      { status: 400 },
    );
  }

  let intent;
  try {
    intent = await retrieveStripePaymentIntent(paymentIntentId);
  } catch (error) {
    console.error("[stripe-complete] payment lookup failed:", error);
    return NextResponse.json(
      {
        error:
          "Plačila ni bilo mogoče preveriti. Če je bil znesek bremenjen, nas pokličite.",
      },
      { status: 502 },
    );
  }

  if (intent.metadata?.wc_order_id !== String(orderId)) {
    return NextResponse.json(
      { error: "Plačilo ne ustreza temu naročilu." },
      { status: 400 },
    );
  }

  if (intent.status !== "succeeded" && intent.status !== "processing") {
    return NextResponse.json(
      { error: "Plačilo s kartico ni bilo potrjeno." },
      { status: 402 },
    );
  }

  const status = intent.status === "succeeded" ? "processing" : "on-hold";
  try {
    await updateRestOrderStatus(orderId, status, intent.id);
  } catch (error) {
    console.error(`[stripe-complete] order ${orderId} not marked paid:`, error);
    return NextResponse.json(
      {
        error:
          "Plačilo je uspelo, naročila pa nismo mogli potrditi. Pokličite nas in navedite številko naročila.",
      },
      { status: 502 },
    );
  }

  const response = NextResponse.json({
    orderId: String(orderId),
    redirectUrl: `/narocilo-uspesno/?order=${encodeURIComponent(String(orderId))}`,
  });
  response.cookies.set(CART_COOKIE, "", COOKIE_CLEAR);
  return response;
}
