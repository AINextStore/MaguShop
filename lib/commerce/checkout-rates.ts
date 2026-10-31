import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
} from "@/config/shipping";
import { formatPrice } from "@/lib/utils/format-price";
import type { ShippingRateOption } from "@/lib/woocommerce/types";

/** Shown immediately. WooCommerce still picks its matching rate when the order is placed. */
export const LOCAL_SHIPPING_RATE_ID = "local-delivery";

export function singleShippingOption(
  subtotal: number,
  couponFreeShipping = false,
): ShippingRateOption {
  const freeByThreshold = subtotal >= FREE_SHIPPING_THRESHOLD;
  const free = couponFreeShipping || freeByThreshold;
  return {
    rateId: LOCAL_SHIPPING_RATE_ID,
    packageId: 0,
    name: "Dostava",
    description: freeByThreshold
      ? `Brezplačno nad ${formatPrice(FREE_SHIPPING_THRESHOLD)}`
      : "Dostava po Sloveniji",
    price: free ? 0 : STANDARD_SHIPPING_COST,
    currency: "EUR",
  };
}

export function isLocalShippingRateId(rateId?: string) {
  return !rateId || rateId === LOCAL_SHIPPING_RATE_ID || rateId.startsWith("preview-");
}
