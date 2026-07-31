import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  SHIPPING_METHODS,
  type ShippingMethodId,
} from "@/config/shipping";
import { filterRatesByThreshold } from "@/lib/commerce/checkout-rates";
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
  return filterRatesByThreshold(
    SHIPPING_METHODS.map((method) => ({
      rateId: method.id,
      packageId: 0,
      name: method.label,
      description: method.description,
      price: calculateShippingCost(subtotal, method.id as ShippingMethodId),
      currency: "EUR",
    })),
    subtotal,
  );
}

async function resolveOptions(params: {
  cartSubtotal: number;
  items: Array<{ id: number; quantity: number }>;
  address: typeof DEFAULT_SI_ADDRESS;
  preferredRateId?: string;
}) {
  const { cartSubtotal, items, address, preferredRateId } = params;

  if (!isWooCommerceConfigured()) {
    const rates = fallbackRates(cartSubtotal);
    return {
      source: "local" as const,
      rates,
      paymentMethods: getFallbackPaymentMethods(),
      selectedShippingRateId: preferredRateId ?? rates[0]?.rateId ?? null,
    };
  }

  let { cart: storeCart, rates, paymentMethodIds, session } =
    await fetchStoreShippingRates(items, address);

  rates = filterRatesByThreshold(rates, cartSubtotal);

  if (rates.length === 0) {
    return {
      source: "woocommerce-empty" as const,
      rates: fallbackRates(cartSubtotal),
      paymentMethods: await getEnabledStorePaymentMethods(),
      selectedShippingRateId: preferredRateId ?? null,
      warning:
        "WooCommerce ni vrnil možnosti dostave. Preverite cone dostave.",
    };
  }

  const rateId =
    (preferredRateId && rates.some((r) => r.rateId === preferredRateId)
      ? preferredRateId
      : undefined) || rates[0]?.rateId;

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

  return {
    source: "woocommerce" as const,
    rates,
    paymentMethods,
    selectedShippingRateId: rateId ?? null,
    availablePaymentMethodIds: paymentMethodIds,
  };
}

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const cart = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);
  const url = new URL(request.url);
  const preferredRateId = url.searchParams.get("shippingRateId") ?? undefined;

  if (cart.items.length === 0) {
    return NextResponse.json({ error: "Košarica je prazna" }, { status: 400 });
  }

  try {
    const result = await resolveOptions({
      cartSubtotal: cart.subtotal,
      items: cart.items.map((item) => ({
        id: item.id,
        quantity: item.quantity,
      })),
      address: DEFAULT_SI_ADDRESS,
      preferredRateId,
    });
    return NextResponse.json(result);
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

  try {
    const result = await resolveOptions({
      cartSubtotal: cart.subtotal,
      items: cart.items.map((item) => ({
        id: item.id,
        quantity: item.quantity,
      })),
      address,
      preferredRateId: body.shippingRateId,
    });
    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Checkout options failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
