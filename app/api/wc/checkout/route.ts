import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { PAYMENT_METHODS } from "@/config/shipping";
import { filterRatesByThreshold } from "@/lib/commerce/checkout-rates";
import { getPaymentSurcharge } from "@/lib/commerce/shipping";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import { createRestOrder } from "@/lib/woocommerce/rest-orders";
import type { CheckoutRequest } from "@/lib/woocommerce/types";
import {
  CART_COOKIE,
  emptyCart,
  extractShippingRates,
  fetchStoreShippingRates,
  parseLocalCart,
  pickShippingRate,
  processStoreCheckout,
  selectStoreShippingRate,
} from "@/lib/woocommerce/store-api";

function validateCheckout(body: Partial<CheckoutRequest>): string | null {
  const required = [
    "firstName",
    "lastName",
    "email",
    "phone",
    "address",
    "postcode",
    "city",
    "payment",
    "shippingRateId",
  ] as const;

  for (const field of required) {
    if (!body[field]?.trim()) {
      return `Manjka obvezen podatek: ${field}`;
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email ?? "")) {
    return "Neveljaven e-poštni naslov";
  }

  const isStripe =
    body.payment === "stripe" ||
    body.payment?.includes("stripe") ||
    body.payment === "woocommerce_payments";

  if (isStripe && !body.stripePaymentMethodId?.trim()) {
    return "Vnesite podatke kartice za plačilo.";
  }

  return null;
}

function generateOrderNumber(): string {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.floor(Math.random() * 9000 + 1000);
  return `MS-${date}-${suffix}`;
}

function buildStripePaymentData(checkout: CheckoutRequest) {
  const pm = checkout.stripePaymentMethodId ?? "";
  return [
    { key: "wc-stripe-payment-method", value: pm },
    { key: "stripe_source", value: pm },
    { key: "paymentMethod", value: pm },
    { key: "wc-stripe-is-deferred-intent", value: "true" },
    { key: "billing_email", value: checkout.email },
    { key: "billing_first_name", value: checkout.firstName },
    { key: "billing_last_name", value: checkout.lastName },
    { key: "billing_phone", value: checkout.phone },
  ];
}

function paymentTitle(paymentId: string) {
  return (
    PAYMENT_METHODS.find((m) => m.wcId === paymentId)?.label ??
    paymentId.replace(/_/g, " ")
  );
}

function isPayPalMethod(id: string) {
  return id.includes("paypal") || id.includes("ppcp");
}

function buildPayForOrderUrl(orderId: string | number, orderKey?: string) {
  const base = process.env.WC_STORE_URL?.replace(/\/$/, "");
  if (!base) return null;
  const keyQs = orderKey
    ? `?pay_for_order=true&key=${encodeURIComponent(orderKey)}`
    : "?pay_for_order=true";
  return `${base}/checkout/order-pay/${orderId}/${keyQs}`;
}

function resolveRedirectUrl(params: {
  payment: string;
  orderId: string;
  orderKey?: string;
  paymentStatus?: string;
  redirectUrl?: string;
}) {
  const { payment, orderId, orderKey, paymentStatus, redirectUrl } = params;

  if (
    redirectUrl &&
    (/paypal\.com/i.test(redirectUrl) ||
      paymentStatus === "success" ||
      paymentStatus === "pending")
  ) {
    return redirectUrl;
  }

  if (isPayPalMethod(payment)) {
    return (
      buildPayForOrderUrl(orderId, orderKey) ??
      `/narocilo-uspesno/?order=${encodeURIComponent(orderId)}`
    );
  }

  if (redirectUrl && !/\/checkout\/?$/i.test(redirectUrl)) {
    return redirectUrl;
  }

  return `/narocilo-uspesno/?order=${encodeURIComponent(orderId)}`;
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<CheckoutRequest>;
  const validationError = validateCheckout(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const checkout = body as CheckoutRequest;
  const cookieStore = await cookies();
  const cart = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);

  if (cart.items.length === 0) {
    return NextResponse.json({ error: "Košarica je prazna" }, { status: 400 });
  }

  if (!isWooCommerceConfigured()) {
    const orderId = generateOrderNumber();
    const response = NextResponse.json({
      orderId,
      redirectUrl: `/narocilo-uspesno/?order=${encodeURIComponent(orderId)}`,
      demo: true,
    });
    response.cookies.set(CART_COOKIE, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
    return response;
  }

  try {
    const items = cart.items.map((item) => ({
      id: item.id,
      quantity: item.quantity,
    }));

    let { cart: storeCart, session } = await fetchStoreShippingRates(
      items,
      checkout,
    );

    const rates = filterRatesByThreshold(
      extractShippingRates(storeCart),
      cart.subtotal,
    );

    const shippingRate =
      pickShippingRate(storeCart, undefined, checkout.shippingRateId) ??
      pickShippingRate(storeCart, undefined, rates[0]?.rateId);

    if (!shippingRate) {
      return NextResponse.json(
        {
          error:
            "Izbrani način dostave ni na voljo. Preverite cone dostave v WooCommerce.",
        },
        { status: 400 },
      );
    }

    const allRates = extractShippingRates(storeCart);
    const selectedRateMeta = allRates.find(
      (r) => r.rateId === shippingRate.rateId,
    );

    ({ cart: storeCart, session } = await selectStoreShippingRate(
      session,
      shippingRate.packageId,
      shippingRate.rateId,
    ));

    const shippingPrice =
      selectedRateMeta?.price ??
      (storeCart.totals.total_shipping
        ? parseInt(storeCart.totals.total_shipping, 10) / 100
        : 0);

    const paymentSurcharge = getPaymentSurcharge(checkout.payment);
    const totals = {
      subtotal: cart.subtotal,
      shipping: shippingPrice,
      paymentSurcharge,
      total: cart.subtotal + shippingPrice + paymentSurcharge,
      hasFreeShipping: shippingPrice <= 0,
    };

    const isStripe =
      checkout.payment === "stripe" ||
      checkout.payment.includes("stripe") ||
      checkout.payment === "woocommerce_payments";

    const paymentData = isStripe ? buildStripePaymentData(checkout) : [];

    // PayPal Payments (ppcp) Store API creates a failed order and redirects to
    // the CMS checkout page. Create a pending REST order and use payment_url.
    if (isPayPalMethod(checkout.payment)) {
      const order = await createRestOrder({
        cart,
        checkout,
        shipping: {
          rateId: shippingRate.rateId,
          name: selectedRateMeta?.name ?? "Dostava",
          price: shippingPrice,
        },
        paymentMethod: checkout.payment,
        paymentTitle: "PayPal",
        status: "pending",
      });

      const orderId = String(order.id);
      const redirectUrl =
        order.payment_url ||
        buildPayForOrderUrl(orderId, order.order_key) ||
        `/narocilo-uspesno/?order=${encodeURIComponent(orderId)}`;

      const response = NextResponse.json({
        orderId,
        redirectUrl,
        totals,
        via: "rest-paypal",
      });
      response.cookies.set(CART_COOKIE, JSON.stringify(emptyCart()), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
      });
      return response;
    }

    try {
      const { data } = await processStoreCheckout(
        session,
        checkout,
        checkout.payment,
        paymentData,
      );
      const orderId = data.order_id
        ? String(data.order_id)
        : generateOrderNumber();

      const redirectUrl = resolveRedirectUrl({
        payment: checkout.payment,
        orderId,
        orderKey: data.order_key,
        paymentStatus: data.payment_result?.payment_status,
        redirectUrl: data.payment_result?.redirect_url,
      });

      const response = NextResponse.json({
        orderId,
        redirectUrl,
        totals,
      });
      response.cookies.set(CART_COOKIE, JSON.stringify(emptyCart()), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
      });
      return response;
    } catch (storeError) {
      const message =
        storeError instanceof Error ? storeError.message : "Checkout failed";

      const isCod = checkout.payment === "cod";
      const paymentBlocked =
        /payment_method|payment gateway|način plačila|not available/i.test(
          message,
        );

      if (isCod && paymentBlocked) {
        const order = await createRestOrder({
          cart,
          checkout,
          shipping: {
            rateId: shippingRate.rateId,
            name: selectedRateMeta?.name ?? "Dostava",
            price: shippingPrice,
          },
          paymentMethod: "cod",
          paymentTitle: paymentTitle("cod"),
        });

        const orderId = String(order.id);
        const response = NextResponse.json({
          orderId,
          redirectUrl: `/narocilo-uspesno/?order=${encodeURIComponent(orderId)}`,
          totals,
          via: "rest-cod-fallback",
        });
        response.cookies.set(CART_COOKIE, JSON.stringify(emptyCart()), {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: 0,
        });
        return response;
      }

      throw storeError;
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Checkout failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
