import { NextResponse } from "next/server";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import {
  getFallbackPaymentMethods,
  getPaymentMethodOptions,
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

    const paymentMethods = await getPaymentMethodOptions([]);
    return NextResponse.json({ paymentMethods });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Payment methods failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
