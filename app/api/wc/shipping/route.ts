import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  SHIPPING_METHODS,
  type ShippingMethodId,
} from "@/config/shipping";
import { calculateShippingCost } from "@/lib/commerce/shipping";
import { limitRequests } from "@/lib/security/rate-limit";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import {
  getFallbackPaymentMethods,
  getPaymentGatewaysCached,
  getPaymentMethodOptions,
  stripePublishableKeyFromGateways,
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
    const value = body[field];
    if (typeof value !== "string" || !value.trim() || value.length > 120) {
      return "Vnesite celoten naslov za dostavo.";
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
  const limited = limitRequests(request, "shipping", 30, 10 * 60 * 1000);
  if (limited) return limited;

  const body = ((await request.json().catch(() => null)) ??
    {}) as Partial<ShippingRequest>;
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

    const gatewaysPromise = getPaymentGatewaysCached().catch(() => []);

    let { cart: storeCart, rates, paymentMethodIds, session } =
      await fetchStoreShippingRates(items, address);

    const preferredRateId = body.shippingRateId?.trim() || rates[0]?.rateId;
    const selectPromise = preferredRateId
      ? (async () => {
          const picked = pickShippingRate(
            storeCart,
            undefined,
            preferredRateId,
          );
          if (!picked) return null;
          return selectStoreShippingRate(
            session,
            picked.packageId,
            picked.rateId,
          );
        })()
      : Promise.resolve(null);

    const [selected, gateways] = await Promise.all([
      selectPromise,
      gatewaysPromise,
    ]);

    if (selected) {
      storeCart = selected.cart;
      session = selected.session;
      rates = extractShippingRates(storeCart);
      if (storeCart.payment_methods?.length) {
        paymentMethodIds = storeCart.payment_methods;
      }
    }

    if (!paymentMethodIds.length) {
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
    }

    const paymentMethods = await getPaymentMethodOptions(paymentMethodIds);

    return NextResponse.json({
      source: "woocommerce",
      rates,
      paymentMethods,
      selectedShippingRateId: preferredRateId ?? null,
      stripePublishableKey: stripePublishableKeyFromGateways(
        gateways,
        paymentMethods.map((m) => m.id),
      ),
      totals: mapStoreCartTotals(storeCart),
    });
  } catch (error) {
    console.error("[shipping] failed:", error);
    return NextResponse.json(
      { error: "Možnosti dostave trenutno ni mogoče naložiti. Poskusite znova." },
      { status: 502 },
    );
  }
}
