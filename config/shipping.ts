/** Marketing hint only — real free-shipping threshold comes from WooCommerce. */
export const FREE_SHIPPING_THRESHOLD = 50;
/** Local demo fallback only when WC is not configured — live rates come from Store API. */
export const STANDARD_SHIPPING_COST = 4.99;
export const COD_SURCHARGE = 1.99;

export const SHIPPING_METHODS = [
  {
    id: "posta",
    label: "Pošta Slovenije",
    description: "Dostava naslednji delovni dan (naročilo do 14:00)",
    logo: "posta",
  },
  {
    id: "gls",
    label: "GLS",
    description: "Dostava naslednji delovni dan (naročilo do 14:00)",
    logo: "gls",
  },
] as const;

export type ShippingMethodId = (typeof SHIPPING_METHODS)[number]["id"];

export const PAYMENT_METHODS = [
  {
    id: "cod",
    label: "Plačilo po povzetju",
    description: `Doplačilo ${COD_SURCHARGE.toFixed(2).replace(".", ",")} € ob prevzemu`,
    logo: "cod",
    wcId: "cod",
    surcharge: COD_SURCHARGE,
  },
  {
    id: "paypal",
    label: "PayPal",
    description: "Varno plačilo prek PayPal",
    logo: "paypal",
    wcId: "ppcp-gateway",
    surcharge: 0,
  },
  {
    id: "stripe",
    label: "Kreditna / debetna kartica",
    description: "Varno plačilo prek Stripe",
    logo: "card",
    wcId: "stripe",
    surcharge: 0,
  },
] as const;

export type PaymentMethodId = (typeof PAYMENT_METHODS)[number]["id"];
