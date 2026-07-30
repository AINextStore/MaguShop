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

/** Default SI address so we can load real WC rates before the form is filled. */
const DEFAULT_SI_ADDRESS = {
  firstName: "Kupec",
  lastName: "Magu",
  email: "checkout@magushop.si",
  phone: "040000000",
  address: "Prešernova cesta 1",
  postcode: "1000",
  city: "Ljubljana",
};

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

/**
 * Real WooCommerce shipping rates + payment methods for the cart.
 * Uses a default SI address when the shopper hasn't filled the form yet.
 */
export async function GET(request: Request) {
  const cookieStore = await cookies();
  const cart = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);
  const url = new URL(request.url);
  const preferredRateId = url.searchParams.get("shippingRateId") ?? undefined;

  if (cart.items.length === 0) {
    return NextResponse.json({ error: "Košarica je prazna" }, { status: 400 });
  }

  if (!isWooCommerceConfigured()) {
    return NextResponse.json({
      source: "local",
      rates: fallbackRates(cart.subtotal),
      paymentMethods: getFallbackPaymentMethods(),
      selectedShippingRateId: preferredRateId ?? "posta",
    });
  }

  try {
    const items = cart.items.map((item) => ({
      id: item.id,
      quantity: item.quantity,
    }));

    let { cart: storeCart, rates, paymentMethodIds, session } =
      await fetchStoreShippingRates(items, DEFAULT_SI_ADDRESS);

    // If WC returned no rates for the zone, fall back to local labels only as last resort.
    if (rates.length === 0) {
      return NextResponse.json({
        source: "woocommerce-empty",
        rates: fallbackRates(cart.subtotal),
        paymentMethods: await getEnabledStorePaymentMethods(),
        selectedShippingRateId: preferredRateId ?? null,
        warning:
          "WooCommerce ni vrnil možnosti dostave za Slovenijo. Preverite cone dostave.",
      });
    }

    const rateId = preferredRateId || rates[0]?.rateId;
    if (rateId) {
      const picked = pickShippingRate(storeCart, undefined, rateId);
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

    let paymentMethods = await getPaymentMethodOptions(paymentMethodIds);

    // Merge enabled gateways so COD stays visible when WC omits it from cart payload.
    const enabled = await getEnabledStorePaymentMethods();
    if (paymentMethods.length === 0) {
      paymentMethods = enabled;
    } else {
      const seen = new Set(paymentMethods.map((m) => m.id));
      for (const method of enabled) {
        if (!seen.has(method.id)) paymentMethods.push(method);
      }
    }

    return NextResponse.json({
      source: "woocommerce",
      rates,
      paymentMethods,
      selectedShippingRateId: rateId ?? null,
      availablePaymentMethodIds: paymentMethodIds,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Checkout options failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    address?: string;
    postcode?: string;
    city?: string;
    shippingRateId?: string;
  };

  const cookieStore = await cookies();
  const cart = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);

  if (cart.items.length === 0) {
    return NextResponse.json({ error: "Košarica je prazna" }, { status: 400 });
  }

  const address = {
    firstName: body.firstName?.trim() || DEFAULT_SI_ADDRESS.firstName,
    lastName: body.lastName?.trim() || DEFAULT_SI_ADDRESS.lastName,
    email: body.email?.trim() || DEFAULT_SI_ADDRESS.email,
    phone: body.phone?.trim() || DEFAULT_SI_ADDRESS.phone,
    address: body.address?.trim() || DEFAULT_SI_ADDRESS.address,
    postcode: body.postcode?.trim() || DEFAULT_SI_ADDRESS.postcode,
    city: body.city?.trim() || DEFAULT_SI_ADDRESS.city,
  };

  if (!isWooCommerceConfigured()) {
    return NextResponse.json({
      source: "local",
      rates: fallbackRates(cart.subtotal),
      paymentMethods: getFallbackPaymentMethods(),
      selectedShippingRateId: body.shippingRateId ?? "posta",
    });
  }

  try {
    const items = cart.items.map((item) => ({
      id: item.id,
      quantity: item.quantity,
    }));

    let { cart: storeCart, rates, paymentMethodIds, session } =
      await fetchStoreShippingRates(items, address);

    if (rates.length === 0) {
      return NextResponse.json({
        source: "woocommerce-empty",
        rates: fallbackRates(cart.subtotal),
        paymentMethods: await getEnabledStorePaymentMethods(),
        selectedShippingRateId: body.shippingRateId ?? null,
      });
    }

    const rateId = body.shippingRateId || rates[0]?.rateId;
    if (rateId) {
      const picked = pickShippingRate(storeCart, undefined, rateId);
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

    let paymentMethods = await getPaymentMethodOptions(paymentMethodIds);
    const enabled = await getEnabledStorePaymentMethods();
    if (paymentMethods.length === 0) {
      paymentMethods = enabled;
    } else {
      const seen = new Set(paymentMethods.map((m) => m.id));
      for (const method of enabled) {
        if (!seen.has(method.id)) paymentMethods.push(method);
      }
    }

    return NextResponse.json({
      source: "woocommerce",
      rates,
      paymentMethods,
      selectedShippingRateId: rateId ?? null,
      availablePaymentMethodIds: paymentMethodIds,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Checkout options failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
