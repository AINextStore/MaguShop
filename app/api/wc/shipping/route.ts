import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  SHIPPING_METHODS,
  type ShippingMethodId,
} from "@/config/shipping";
import { calculateShippingCost } from "@/lib/commerce/shipping";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import {
  getEnabledStorePaymentMethods,
  getFallbackPaymentMethods,
  getPaymentMethodOptions,
} from "@/lib/woocommerce/payment-gateways";
import {
  CART_COOKIE,
  fetchStoreShippingRates,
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

function fallbackRates(subtotal: number) {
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
    return NextResponse.json({
      source: "local",
      rates: fallbackRates(cart.subtotal),
      paymentMethods: getFallbackPaymentMethods(),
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
    }

    let paymentMethods = await getPaymentMethodOptions(paymentMethodIds);

    // Last resort for UI: enabled gateways from WC admin.
    // Never include COD here — it is frequently restricted by shipping method,
    // and showing it causes "payment gateway is not available" on submit.
    if (paymentMethods.length === 0) {
      const enabled = await getEnabledStorePaymentMethods();
      paymentMethods = enabled.filter((method) => method.id !== "cod");
      if (paymentMethods.length === 0) {
        paymentMethods = enabled;
      }
    }

    return NextResponse.json({
      source: "woocommerce",
      rates,
      paymentMethods,
      selectedShippingRateId: preferredRateId ?? null,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Shipping rates failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
