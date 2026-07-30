import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  SHIPPING_METHODS,
  type ShippingMethodId,
} from "@/config/shipping";
import { calculateShippingCost } from "@/lib/commerce/shipping";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import {
  getEnabledStorePaymentMethods,
  getFallbackPaymentMethods,
} from "@/lib/woocommerce/payment-gateways";
import { CART_COOKIE, parseLocalCart } from "@/lib/woocommerce/store-api";

/**
 * Instant checkout options — no WooCommerce shipping calculation.
 * Shows all configured shipping methods + all enabled payment gateways (incl. COD).
 */
export async function GET() {
  const cookieStore = await cookies();
  const cart = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);

  const rates = SHIPPING_METHODS.map((method) => ({
    rateId: method.id,
    packageId: 0,
    name: method.label,
    description: method.description,
    price: calculateShippingCost(cart.subtotal, method.id as ShippingMethodId),
    currency: "EUR",
  }));

  const paymentMethods = isWooCommerceConfigured()
    ? await getEnabledStorePaymentMethods()
    : getFallbackPaymentMethods();

  return NextResponse.json({
    source: isWooCommerceConfigured() ? "woocommerce" : "local",
    rates,
    paymentMethods,
  });
}
