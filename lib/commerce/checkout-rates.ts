import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_METHODS,
  STANDARD_SHIPPING_COST,
  type ShippingMethodId,
} from "@/config/shipping";
import type { ShippingRateOption } from "@/lib/woocommerce/types";

/** Instant placeholder rates shown before WooCommerce responds. */
export function getInstantShippingRates(
  subtotal: number,
): ShippingRateOption[] {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    return [
      {
        rateId: "preview-free",
        packageId: 0,
        name: "Brezplačna dostava",
        description: `Naročila nad ${FREE_SHIPPING_THRESHOLD} €`,
        price: 0,
        currency: "EUR",
      },
    ];
  }

  return SHIPPING_METHODS.map((method) => ({
    rateId: `preview-${method.id}`,
    packageId: 0,
    name: method.label,
    description: method.description,
    price: STANDARD_SHIPPING_COST,
    currency: "EUR",
  }));
}

/**
 * Keep only free shipping when cart ≥ threshold;
 * keep only paid options when cart is under threshold.
 */
export function filterRatesByThreshold(
  rates: ShippingRateOption[],
  subtotal: number,
): ShippingRateOption[] {
  if (rates.length === 0) return getInstantShippingRates(subtotal);

  const isFree = (rate: ShippingRateOption) =>
    rate.price <= 0 ||
    rate.rateId.includes("free_shipping") ||
    /brezplač/i.test(rate.name);

  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    const free = rates.filter(isFree);
    if (free.length > 0) return free;
    // WC didn't return a free rate — show cheapest as free for UX, checkout still uses real id
    const cheapest = [...rates].sort((a, b) => a.price - b.price)[0];
    return [
      {
        ...cheapest,
        name: cheapest.price <= 0 ? cheapest.name : "Brezplačna dostava",
        description:
          cheapest.price <= 0
            ? cheapest.description
            : `Naročila nad ${FREE_SHIPPING_THRESHOLD} €`,
        price: 0,
      },
    ];
  }

  const paid = rates.filter((rate) => !isFree(rate));
  return paid.length > 0 ? paid : rates;
}

export function isPreviewRateId(rateId: string) {
  return rateId.startsWith("preview-");
}

export function matchLocalShippingAlias(
  rateId: string,
): ShippingMethodId | undefined {
  const cleaned = rateId.replace(/^preview-/, "");
  if (cleaned === "posta" || cleaned === "gls") return cleaned;
  return undefined;
}
