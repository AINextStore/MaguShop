import { NextResponse } from "next/server";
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
  const body = (await request.json()) as {
    orderId?: string | number;
    paymentIntentId?: string;
  };

  const orderId = Number(body.orderId);
  const paymentIntentId = body.paymentIntentId?.trim() ?? "";
  if (!orderId || !paymentIntentId.startsWith("pi_")) {
    return NextResponse.json(
      { error: "Manjkajo podatki o plačilu." },
      { status: 400 },
    );
  }

  let intent;
  try {
    intent = await retrieveStripePaymentIntent(paymentIntentId);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Stripe plačila ni bilo mogoče preveriti.";
    return NextResponse.json({ error: message }, { status: 502 });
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
    const message =
      error instanceof Error
        ? error.message
        : "Naročila ni bilo mogoče označiti kot plačanega.";
    return NextResponse.json({ error: message }, { status: 502 });
  }

  const response = NextResponse.json({
    orderId: String(orderId),
    redirectUrl: `/narocilo-uspesno/?order=${encodeURIComponent(String(orderId))}`,
  });
  response.cookies.set(CART_COOKIE, "", COOKIE_CLEAR);
  return response;
}
