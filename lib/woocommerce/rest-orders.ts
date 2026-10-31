import { COD_SURCHARGE } from "@/config/shipping";
import type { Cart, CheckoutRequest } from "@/lib/woocommerce/types";

interface RestOrderResponse {
  id: number;
  order_key?: string;
  status?: string;
  payment_url?: string;
}

type RestOrderStatus = "pending" | "processing" | "on-hold";

async function wcAdminFetch<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const baseUrl = process.env.WC_STORE_URL?.replace(/\/$/, "");
  const key = process.env.WC_CONSUMER_KEY!;
  const secret = process.env.WC_CONSUMER_SECRET!;
  const auth = Buffer.from(`${key}:${secret}`).toString("base64");

  const res = await fetch(`${baseUrl}/wp-json/wc/v3/${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`WooCommerce REST error: ${res.status} ${body}`);
  }

  return res.json() as Promise<T>;
}

function codFeeLines(paymentMethod: string) {
  if (paymentMethod !== "cod" || COD_SURCHARGE <= 0) return [];
  return [
    {
      name: "Doplačilo po povzetju",
      total: COD_SURCHARGE.toFixed(2),
      // Fixed 1,99 € incl. VAT — do not let WC add tax on top.
      tax_status: "none" as const,
    },
  ];
}

/**
 * Create an order via WooCommerce REST API (admin).
 * Used for COD (with surcharge fee), PayPal, and Stripe order creation.
 */
export async function createRestOrder(params: {
  cart: Cart;
  checkout: CheckoutRequest;
  shipping: {
    rateId: string;
    name: string;
    price: number;
  };
  paymentMethod: string;
  paymentTitle: string;
  /** PayPal needs pending so pay-for-order / payment_url stays open. */
  status?: RestOrderStatus;
}): Promise<RestOrderResponse> {
  const {
    cart,
    checkout,
    shipping,
    paymentMethod,
    paymentTitle,
    status = "processing",
  } = params;

  const address = {
    first_name: checkout.firstName,
    last_name: checkout.lastName,
    address_1: checkout.address,
    address_2: "",
    city: checkout.city,
    state: "",
    postcode: checkout.postcode,
    country: "SI",
    email: checkout.email,
    phone: checkout.phone,
  };

  // rate_id is usually "flat_rate:3" or "free_shipping:1"
  const methodId = shipping.rateId.includes(":")
    ? shipping.rateId.split(":")[0]
    : shipping.rateId;

  const fee_lines = codFeeLines(paymentMethod);

  const order = await wcAdminFetch<RestOrderResponse>("orders", {
    method: "POST",
    body: JSON.stringify({
      payment_method: paymentMethod,
      payment_method_title: paymentTitle,
      set_paid: false,
      status,
      billing: address,
      shipping: {
        first_name: address.first_name,
        last_name: address.last_name,
        address_1: address.address_1,
        address_2: address.address_2,
        city: address.city,
        state: address.state,
        postcode: address.postcode,
        country: address.country,
      },
      line_items: cart.items.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
      })),
      shipping_lines: [
        {
          method_id: methodId,
          method_title: shipping.name,
          total: shipping.price.toFixed(2),
        },
      ],
      ...(cart.coupon?.code
        ? { coupon_lines: [{ code: cart.coupon.code }] }
        : {}),
      ...(fee_lines.length > 0 ? { fee_lines } : {}),
      meta_data: [
        {
          key: "_magushop_source",
          value: "headless-rest-fallback",
        },
      ],
    }),
  });

  return order;
}

/**
 * Sync a paid / failed Stripe Checkout session back onto the WooCommerce order.
 * `processing` also sets the order paid so stock and shop emails follow WC rules.
 */
export async function updateRestOrderStatus(
  orderId: number,
  status: string,
  transactionId?: string,
): Promise<void> {
  const body: Record<string, unknown> = { status };
  if (status === "processing") {
    body.set_paid = true;
  }
  if (transactionId) {
    body.transaction_id = transactionId;
  }

  await wcAdminFetch(`orders/${orderId}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });
}
