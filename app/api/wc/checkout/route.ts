import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SHIPPING_METHODS } from "@/config/shipping";
import { calculateOrderTotals } from "@/lib/commerce/shipping";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import type { CheckoutRequest } from "@/lib/woocommerce/types";
import {
  CART_COOKIE,
  emptyCart,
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
  ] as const;

  for (const field of required) {
    if (!body[field]?.trim()) {
      return `Manjka obvezen podatek: ${field}`;
    }
  }

  if (!body.shippingRateId && !body.shippingMethod) {
    return "Izberite način dostave";
  }

  if (
    !body.shippingRateId &&
    body.shippingMethod &&
    !SHIPPING_METHODS.some((method) => method.id === body.shippingMethod)
  ) {
    return "Neveljaven način dostave";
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

  const shippingKey = checkout.shippingMethod ?? checkout.shippingRateId;
  const totals = calculateOrderTotals(
    cart.subtotal,
    shippingKey,
    checkout.payment,
  );

  if (!isWooCommerceConfigured()) {
    const orderId = generateOrderNumber();
    const response = NextResponse.json({
      orderId,
      redirectUrl: `/narocilo-uspesno/?order=${encodeURIComponent(orderId)}`,
      totals,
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

    // Map local ids (posta/gls) or real WC rate ids to a package rate.
    const shippingRate = pickShippingRate(
      storeCart,
      checkout.shippingMethod ?? checkout.shippingRateId,
      checkout.shippingRateId &&
        !SHIPPING_METHODS.some((m) => m.id === checkout.shippingRateId)
        ? checkout.shippingRateId
        : undefined,
    );

    if (!shippingRate) {
      return NextResponse.json(
        {
          error:
            "Izbrani način dostave ni na voljo. Preverite nastavitve dostave v WooCommerce.",
        },
        { status: 400 },
      );
    }

    ({ cart: storeCart, session } = await selectStoreShippingRate(
      session,
      shippingRate.packageId,
      shippingRate.rateId,
    ));

    const isStripe =
      checkout.payment === "stripe" ||
      checkout.payment.includes("stripe") ||
      checkout.payment === "woocommerce_payments";

    const paymentData = isStripe ? buildStripePaymentData(checkout) : [];

    const { data } = await processStoreCheckout(
      session,
      checkout,
      checkout.payment,
      paymentData,
    );
    const orderId = data.order_id
      ? String(data.order_id)
      : generateOrderNumber();
    const redirectUrl =
      data.payment_result?.redirect_url ??
      `/narocilo-uspesno/?order=${encodeURIComponent(orderId)}`;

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
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Checkout failed";

    if (/payment_method|payment gateway|način plačila/i.test(message)) {
      return NextResponse.json(
        {
          error:
            checkout.payment === "cod"
              ? "Plačilo po povzetju trenutno ni na voljo. Izberite kartico ali drug način plačila."
              : message,
        },
        { status: 400 },
      );
    }

    return NextResponse.json({ error: message }, { status: 502 });
  }
}
