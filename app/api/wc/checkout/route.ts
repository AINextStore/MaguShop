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
  resolvePaymentMethodIds,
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

  // Only validate against local method IDs when no WooCommerce rate ID is provided.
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

  return null;
}

function generateOrderNumber(): string {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.floor(Math.random() * 9000 + 1000);
  return `MS-${date}-${suffix}`;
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

  const totals = calculateOrderTotals(
    cart.subtotal,
    checkout.shippingMethod ?? checkout.shippingRateId,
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

    let { cart: storeCart, session, paymentMethodIds } =
      await fetchStoreShippingRates(items, checkout);

    const shippingRate = pickShippingRate(
      storeCart,
      checkout.shippingMethod,
      checkout.shippingRateId,
    );

    if (!shippingRate) {
      return NextResponse.json(
        { error: "Izbrani način dostave ni na voljo. Posodobite možnosti dostave." },
        { status: 400 },
      );
    }

    ({ cart: storeCart, session } = await selectStoreShippingRate(
      session,
      shippingRate.packageId,
      shippingRate.rateId,
    ));

    ({ paymentMethodIds, session } = await resolvePaymentMethodIds(
      session,
      storeCart,
      paymentMethodIds,
    ));

    // If Store API still doesn't expose methods, allow the chosen gateway
    // through and let WooCommerce reject it with a clear error if invalid.
    if (
      paymentMethodIds.length > 0 &&
      !paymentMethodIds.includes(checkout.payment)
    ) {
      return NextResponse.json(
        {
          error:
            checkout.payment === "cod"
              ? "Plačilo po povzetju ni na voljo za izbrani način dostave. Izberite drug način plačila."
              : "Izbrani način plačila ni na voljo za to naročilo. Izberite drug način plačila.",
          availablePaymentMethods: paymentMethodIds,
        },
        { status: 400 },
      );
    }

    const { data } = await processStoreCheckout(
      session,
      checkout,
      checkout.payment,
    );
    const orderId = data.order_id ? String(data.order_id) : generateOrderNumber();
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

    // Surface a clearer next step when the gateway was rejected.
    if (/način plačila ni na voljo|payment_method|payment gateway/i.test(message)) {
      return NextResponse.json(
        {
          error:
            checkout.payment === "cod"
              ? "Plačilo po povzetju ni na voljo za izbrani način dostave. Vrnite se na korak Dostava ali izberite drugo plačilo."
              : message,
        },
        { status: 400 },
      );
    }

    return NextResponse.json({ error: message }, { status: 502 });
  }
}
