import {
  FREE_SHIPPING_THRESHOLD,
  PAYMENT_METHODS,
  STANDARD_SHIPPING_COST,
} from "@/config/shipping";
import { getGatewaySurcharge } from "@/lib/woocommerce/payment-gateways";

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
  shippingMethod?: string,
): number {
  if (!shippingMethod) return 0;
  if (hasFreeShipping(subtotal)) return 0;
  return STANDARD_SHIPPING_COST;
}

export function getPaymentSurcharge(paymentMethod?: string): number {
  if (!paymentMethod) return 0;
  const configured = PAYMENT_METHODS.find((m) => m.wcId === paymentMethod);
  if (configured) return configured.surcharge;
  return getGatewaySurcharge(paymentMethod);
}

export function calculateOrderTotals(
  subtotal: number,
  shippingMethod?: string,
  paymentMethod?: string,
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
