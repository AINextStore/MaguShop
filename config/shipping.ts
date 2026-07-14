import type { IconName } from "@/components/ui/icon";

export const FREE_SHIPPING_THRESHOLD = 50;
export const STANDARD_SHIPPING_COST = 2;
export const COD_SURCHARGE = 1.99;

export const SHIPPING_METHODS = [
  {
    id: "posta",
    label: "Pošta Slovenije",
    description: "Dostava naslednji delovni dan (naročilo do 14:00)",
    icon: "mail" as IconName,
  },
  {
    id: "gls",
    label: "GLS",
    description: "Dostava naslednji delovni dan (naročilo do 14:00)",
    icon: "package" as IconName,
  },
] as const;

export type ShippingMethodId = (typeof SHIPPING_METHODS)[number]["id"];

export const PAYMENT_METHODS = [
  {
    id: "cod",
    label: "Plačilo po povzetju",
    description: `Doplačilo ${COD_SURCHARGE.toFixed(2).replace(".", ",")} € ob prevzemu`,
    icon: "banknote" as IconName,
    wcId: "cod",
    surcharge: COD_SURCHARGE,
  },
  {
    id: "paypal",
    label: "PayPal",
    description: "Varno plačilo prek PayPal",
    icon: "credit-card" as IconName,
    wcId: "paypal",
    surcharge: 0,
  },
  {
    id: "stripe",
    label: "Kreditna / debetna kartica",
    description: "Varno plačilo prek Stripe",
    icon: "credit-card" as IconName,
    wcId: "stripe",
    surcharge: 0,
  },
] as const;

export type PaymentMethodId = (typeof PAYMENT_METHODS)[number]["id"];
