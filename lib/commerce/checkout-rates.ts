import type { ShippingRateOption } from "@/lib/woocommerce/types";

/** @deprecated Preview rates invent prices — checkout must wait for Store API. */
export function getInstantShippingRates(
  _subtotal: number,
): ShippingRateOption[] {
  return [];
}

/** Pass-through: never rewrite WooCommerce shipping prices. */
export function filterRatesByThreshold(
  rates: ShippingRateOption[],
  _subtotal: number,
): ShippingRateOption[] {
  return rates;
}

export function isPreviewRateId(rateId: string) {
  return rateId.startsWith("preview-");
}
