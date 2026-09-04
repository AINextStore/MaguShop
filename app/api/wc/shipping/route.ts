import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  SHIPPING_METHODS,
  type ShippingMethodId,
} from "@/config/shipping";
import { calculateShippingCost } from "@/lib/commerce/shipping";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import {
  getFallbackPaymentMethods,
  getPaymentMethodOptions,
  getStripePublishableKey,
} from "@/lib/woocommerce/payment-gateways";
import {
  CART_COOKIE,
  extractShippingRates,
  fetchStoreShippingRates,
  mapStoreCartTotals,
  parseLocalCart,
  pickShippingRate,
  resolvePaymentMethodIds,
  selectStoreShippingRate,
} from "@/lib/woocommerce/store-api";

type ShippingRequest = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  postcode: string;
  city: string;
  shippingRateId?: string;
};

function validateAddress(body: Partial<ShippingRequest>): string | null {
  const required = [
    "firstName",
    "lastName",
    "email",
    "phone",
    "address",
    "postcode",
    "city",
  ] as const;

  for (const field of required) {
    if (!body[field]?.trim()) {
      return `Manjka obvezen podatek: ${field}`;
    }
  }

  return null;
}

function localDemoRates(subtotal: number) {
  return SHIPPING_METHODS.map((method) => ({
    rateId: method.id,
    packageId: 0,
    name: method.label,
    description: method.description,
    price: calculateShippingCost(subtotal, method.id as ShippingMethodId),
    currency: "EUR",
  }));
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<ShippingRequest>;
  const validationError = validateAddress(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const address = body as ShippingRequest;
  const cookieStore = await cookies();
  const cart = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);

  if (cart.items.length === 0) {
    return NextResponse.json({ error: "Košarica je prazna" }, { status: 400 });
  }

  if (!isWooCommerceConfigured()) {
    const rates = localDemoRates(cart.subtotal);
    return NextResponse.json({
      source: "local",
      rates,
      paymentMethods: getFallbackPaymentMethods(),
      stripePublishableKey: null,
      totals: {
        subtotal: cart.subtotal,
        shipping: rates[0]?.price ?? 0,
        fees: 0,
        total: cart.subtotal + (rates[0]?.price ?? 0),
        currency: "EUR",
      },
    });
  }

  try {
    const items = cart.items.map((item) => ({
      id: item.id,
      quantity: item.quantity,
    }));

    let { cart: storeCart, rates, paymentMethodIds, session } =
      await fetchStoreShippingRates(items, address);

    const preferredRateId = body.shippingRateId?.trim() || rates[0]?.rateId;
    if (preferredRateId) {
      const picked = pickShippingRate(storeCart, undefined, preferredRateId);
      if (picked) {
        ({ cart: storeCart, session } = await selectStoreShippingRate(
          session,
          picked.packageId,
          picked.rateId,
        ));
        rates = extractShippingRates(storeCart);
      }
    }

    const resolved = await resolvePaymentMethodIds(
      session,
      storeCart,
      paymentMethodIds,
    );
    paymentMethodIds = resolved.paymentMethodIds;
    session = resolved.session;
    if (resolved.cart) {
      storeCart = resolved.cart;
      rates = extractShippingRates(storeCart);
    }

    const paymentMethods = await getPaymentMethodOptions(paymentMethodIds);
    const stripePublishableKey = paymentMethods.some(
      (m) =>
        m.id === "stripe" ||
        m.id.includes("stripe") ||
        m.id === "woocommerce_payments",
    )
      ? await getStripePublishableKey(paymentMethodIds)
      : null;

    return NextResponse.json({
      source: "woocommerce",
      rates,
      paymentMethods,
      selectedShippingRateId: preferredRateId ?? null,
      stripePublishableKey,
      totals: mapStoreCartTotals(storeCart),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Shipping rates failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
