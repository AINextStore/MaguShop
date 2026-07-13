import {
  FREE_SHIPPING_THRESHOLD,
  PAYMENT_METHODS,
  STANDARD_SHIPPING_COST,
  type PaymentMethodId,
  type ShippingMethodId,
} from "@/config/shipping";

export interface OrderTotals {
  subtotal: number;
  shipping: number;
  paymentSurcharge: number;
  total: number;
  hasFreeShipping: boolean;
}

export function hasFreeShipping(subtotal: number): boolean {
  return subtotal >= FREE_SHIPPING_THRESHOLD;
}

export function calculateShippingCost(
  subtotal: number,
  shippingMethod?: ShippingMethodId,
): number {
  if (!shippingMethod) return 0;
  if (hasFreeShipping(subtotal)) return 0;
  return STANDARD_SHIPPING_COST;
}

export function getPaymentSurcharge(paymentMethod?: PaymentMethodId): number {
  if (!paymentMethod) return 0;
  const method = PAYMENT_METHODS.find((m) => m.id === paymentMethod);
  return method?.surcharge ?? 0;
}

export function calculateOrderTotals(
  subtotal: number,
  shippingMethod?: ShippingMethodId,
  paymentMethod?: PaymentMethodId,
): OrderTotals {
  const shipping = calculateShippingCost(subtotal, shippingMethod);
  const paymentSurcharge = getPaymentSurcharge(paymentMethod);

  return {
    subtotal,
    shipping,
    paymentSurcharge,
    total: subtotal + shipping + paymentSurcharge,
    hasFreeShipping: hasFreeShipping(subtotal),
  };
}
