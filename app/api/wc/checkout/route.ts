import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  PAYMENT_METHODS,
  SHIPPING_METHODS,
} from "@/config/shipping";
import { calculateOrderTotals } from "@/lib/commerce/shipping";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import type { CheckoutRequest } from "@/lib/woocommerce/types";
import {
  CART_COOKIE,
  emptyCart,
  parseLocalCart,
  pickShippingRate,
  processStoreCheckout,
  selectStoreShippingRate,
  syncCartToStore,
  updateStoreCustomer,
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
    body.shippingMethod &&
    !SHIPPING_METHODS.some((method) => method.id === body.shippingMethod)
  ) {
    return "Neveljaven način dostave";
  }

  if (!PAYMENT_METHODS.some((method) => method.id === body.payment)) {
    return "Neveljaven način plačila";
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
    checkout.shippingMethod,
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
    const paymentMethod =
      PAYMENT_METHODS.find((method) => method.id === checkout.payment)?.wcId ??
      checkout.payment;

    const items = cart.items.map((item) => ({
      id: item.id,
      quantity: item.quantity,
    }));

    let { cart: storeCart, session } = await syncCartToStore(items);

    ({ cart: storeCart, session } = await updateStoreCustomer(session, checkout));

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

    const { data } = await processStoreCheckout(session, checkout, paymentMethod);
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
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
