import { NextResponse } from "next/server";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import {
  getFallbackPaymentMethods,
  getPaymentGatewaysCached,
  getPaymentMethodOptions,
  stripePublishableKeyFromGateways,
} from "@/lib/woocommerce/payment-gateways";

export const dynamic = "force-dynamic";

/** Enabled WooCommerce gateways only — does not rebuild the Store API cart. */
export async function GET() {
  try {
    if (!isWooCommerceConfigured()) {
      return NextResponse.json({
        paymentMethods: getFallbackPaymentMethods(),
      });
    }

    const [paymentMethods, gateways] = await Promise.all([
      getPaymentMethodOptions([]),
      getPaymentGatewaysCached(),
    ]);
    return NextResponse.json({
      paymentMethods,
      stripePublishableKey: stripePublishableKeyFromGateways(gateways),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Payment methods failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
