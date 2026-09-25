import { NextResponse } from "next/server";
import { constructStripeEvent } from "@/lib/stripe-server";
import { updateRestOrderStatus } from "@/lib/woocommerce/rest-orders";
import type Stripe from "stripe";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const SESSION_STATUS: Partial<Record<Stripe.Event["type"], string>> = {
  "checkout.session.completed": "processing",
  "checkout.session.async_payment_succeeded": "processing",
  "checkout.session.async_payment_failed": "failed",
  "checkout.session.expired": "cancelled",
};

const INTENT_STATUS: Partial<Record<Stripe.Event["type"], string>> = {
  "payment_intent.succeeded": "processing",
  "payment_intent.payment_failed": "failed",
  "payment_intent.canceled": "cancelled",
};

async function handleSessionEvent(
  session: Stripe.Checkout.Session,
  targetStatus: string,
): Promise<NextResponse | null> {
  const orderId = Number(session.metadata?.wc_order_id);
  if (!orderId) {
    console.warn(
      "[stripe webhook] session has no wc_order_id metadata — skipping",
    );
    return null;
  }

  const status =
    targetStatus === "processing" && session.payment_status !== "paid"
      ? "on-hold"
      : targetStatus;

  try {
    await updateRestOrderStatus(orderId, status);
    console.log(`[stripe webhook] WC order ${orderId} → ${status}`);
  } catch (err) {
    console.error(
      `[stripe webhook] failed to update WC order ${orderId}:`,
      err,
    );
    return NextResponse.json(
      { error: "Failed to update WooCommerce order status. Will retry." },
      { status: 500 },
    );
  }

  return null;
}

async function handlePaymentIntent(
  intent: Stripe.PaymentIntent,
  targetStatus: string,
): Promise<NextResponse | null> {
  const orderId = Number(intent.metadata?.wc_order_id);
  if (!orderId) return null;

  const status =
    targetStatus === "processing" && intent.status !== "succeeded"
      ? "on-hold"
      : targetStatus;

  try {
    await updateRestOrderStatus(orderId, status, intent.id);
  } catch (err) {
    console.error(`[stripe webhook] failed to update WC order ${orderId}:`, err);
    return NextResponse.json(
      { error: "Failed to update WooCommerce order status. Will retry." },
      { status: 500 },
    );
  }

  return null;
}

export async function POST(req: Request): Promise<NextResponse> {
  const rawBody = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 },
    );
  }

  let event: Stripe.Event;
  try {
    event = await constructStripeEvent(rawBody, sig);
  } catch (err) {
    console.error("[stripe webhook] signature verification failed:", err);
    return NextResponse.json(
      { error: `Webhook verification failed: ${(err as Error).message}` },
      { status: 400 },
    );
  }

  const sessionStatus = SESSION_STATUS[event.type];
  if (sessionStatus) {
    const session = event.data.object as Stripe.Checkout.Session;
    const errResponse = await handleSessionEvent(session, sessionStatus);
    if (errResponse) return errResponse;
  }

  const intentStatus = INTENT_STATUS[event.type];
  if (intentStatus) {
    const intent = event.data.object as Stripe.PaymentIntent;
    const errResponse = await handlePaymentIntent(intent, intentStatus);
    if (errResponse) return errResponse;
  }

  return NextResponse.json({ received: true });
}
