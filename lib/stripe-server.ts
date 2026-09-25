/**
 * Server-only Stripe Checkout helpers.
 * Never import this file from client components.
 *
 * Pattern: WooCommerce Store API creates the order, Stripe Checkout collects
 * the card, and the webhook marks the WooCommerce order paid.
 */
import Stripe from "stripe";
import { getStripeSecretKey } from "@/lib/woocommerce/payment-gateways";
import type { StoreCart } from "@/lib/woocommerce/types";

export async function getStripeServer(): Promise<Stripe> {
  const key = await getStripeSecretKey();
  if (!key) {
    throw new Error(
      "Stripe skrivni ključ ni na voljo. Vpišite ga v WooCommerce → Plačila → Stripe.",
    );
  }
  return new Stripe(key);
}

export interface LineItemParam {
  price_data: {
    currency: string;
    product_data: { name: string };
    unit_amount: number;
  };
  quantity: number;
}

export interface CreateSessionParams {
  orderId: number;
  lineItems: LineItemParam[];
  customerEmail: string;
  successUrl: string;
  cancelUrl: string;
}

/**
 * Line items whose sum equals the Store API cart total (items + shipping + tax).
 * Unit prices follow the Store API minor-unit amounts; any gap is shipping/tax.
 */
export function lineItemsFromStoreCart(storeCart: StoreCart): LineItemParam[] {
  const currency = (storeCart.totals.currency_code || "eur").toLowerCase();
  const items: LineItemParam[] = [];

  for (const item of storeCart.items) {
    const quantity = item.quantity;
    if (quantity < 1) continue;

    const unitAmount = parseInt(item.prices.price || "0", 10);
    const lineTotal = parseInt(item.totals.line_total || "0", 10);
    const name = (item.name || "Izdelek").slice(0, 120);

    if (unitAmount > 0 && unitAmount * quantity === lineTotal) {
      items.push({
        price_data: {
          currency,
          product_data: { name },
          unit_amount: unitAmount,
        },
        quantity,
      });
      continue;
    }

    if (lineTotal > 0) {
      items.push({
        price_data: {
          currency,
          product_data: {
            name: quantity > 1 ? `${name} × ${quantity}`.slice(0, 120) : name,
          },
          unit_amount: lineTotal,
        },
        quantity: 1,
      });
    }
  }

  const total = parseInt(storeCart.totals.total_price || "0", 10);
  const summed = items.reduce(
    (sum, item) => sum + item.price_data.unit_amount * item.quantity,
    0,
  );
  const remainder = total - summed;

  if (remainder > 0) {
    const shippingMinor = parseInt(storeCart.totals.total_shipping || "0", 10);
    const shippingWithTax =
      shippingMinor + parseInt(storeCart.totals.total_shipping_tax || "0", 10);
    const label =
      remainder === shippingMinor || remainder === shippingWithTax
        ? "Dostava"
        : "Dostava in davki";
    items.push({
      price_data: {
        currency,
        product_data: { name: label },
        unit_amount: remainder,
      },
      quantity: 1,
    });
  } else if (remainder < 0) {
    let debt = -remainder;
    for (let i = items.length - 1; i >= 0 && debt > 0; i--) {
      const line = items[i];
      const amount = line.price_data.unit_amount * line.quantity;
      const cut = Math.min(amount, debt);
      line.quantity = 1;
      line.price_data.unit_amount = amount - cut;
      debt -= cut;
    }
  }

  const payable = items.filter(
    (item) => item.price_data.unit_amount > 0 && item.quantity > 0,
  );

  if (payable.length === 0 && total > 0) {
    return [
      {
        price_data: {
          currency,
          product_data: { name: "Naročilo" },
          unit_amount: total,
        },
        quantity: 1,
      },
    ];
  }

  return payable;
}

export async function createStripePaymentIntent(params: {
  orderId: number;
  amount: number;
  currency: string;
  customerEmail: string;
  description: string;
}): Promise<Stripe.PaymentIntent> {
  const stripe = await getStripeServer();
  return stripe.paymentIntents.create({
    amount: params.amount,
    currency: params.currency,
    receipt_email: params.customerEmail,
    description: params.description.slice(0, 200),
    metadata: { wc_order_id: String(params.orderId) },
    payment_method_types: ["card"],
  });
}

export async function retrieveStripePaymentIntent(
  paymentIntentId: string,
): Promise<Stripe.PaymentIntent> {
  const stripe = await getStripeServer();
  return stripe.paymentIntents.retrieve(paymentIntentId);
}

export async function createStripeCheckoutSession(
  params: CreateSessionParams,
): Promise<Stripe.Checkout.Session> {
  const stripe = await getStripeServer();
  return stripe.checkout.sessions.create({
    mode: "payment",
    line_items: params.lineItems,
    customer_email: params.customerEmail,
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    metadata: { wc_order_id: String(params.orderId) },
    billing_address_collection: "auto",
  });
}

/**
 * Verifies a Stripe webhook signature and constructs the event.
 * Must be called with the raw request body string (not parsed JSON).
 */
export async function constructStripeEvent(
  rawBody: string,
  signature: string,
): Promise<Stripe.Event> {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) throw new Error("STRIPE_WEBHOOK_SECRET is not set");
  const stripe = await getStripeServer();
  return stripe.webhooks.constructEvent(rawBody, signature, secret);
}
