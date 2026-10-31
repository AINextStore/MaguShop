import { NextResponse } from "next/server";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import {
  getFallbackPaymentMethods,
  getStripePublishableKey,
} from "@/lib/woocommerce/payment-gateways";

export const dynamic = "force-dynamic";

/**
 * Local payment methods plus the Stripe publishable key.
 * Does not download every WooCommerce gateway and does not rebuild the cart.
 */
export async function GET() {
  try {
    if (!isWooCommerceConfigured()) {
      return NextResponse.json({
        paymentMethods: getFallbackPaymentMethods(),
      });
    }

    const stripePublishableKey = await getStripePublishableKey();
    return NextResponse.json({
      paymentMethods: getFallbackPaymentMethods(),
      stripePublishableKey,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Payment methods failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
