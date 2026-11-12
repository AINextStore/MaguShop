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
  fetchStoreShippingRates,
  mapStoreCartTotals,
  parseLocalCart,
  readWcSession,
  selectCheckoutRate,
  serializeWcSession,
  WC_SESSION_COOKIE,
  type StoreApiSession,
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

/** Local-only demo rates when WooCommerce is not configured. */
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

const SESSION_COOKIE = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 2,
};

function withSession<T>(body: T, session: StoreApiSession) {
  const response = NextResponse.json(body);
  if (session.cartToken) {
    response.cookies.set(
      WC_SESSION_COOKIE,
      serializeWcSession(session),
      SESSION_COOKIE,
    );
  }
  return response;
}

async function resolveOptions(params: {
  cartSubtotal: number;
  items: Array<{ id: number; quantity: number }>;
  address: typeof DEFAULT_SI_ADDRESS;
  preferredRateId?: string;
  packageId?: number;
  rateOnly?: boolean;
  session?: StoreApiSession;
}) {
  const {
    cartSubtotal,
    items,
    address,
    preferredRateId,
    packageId,
    rateOnly,
    session = {},
  } = params;

  if (!isWooCommerceConfigured()) {
    const rates = localDemoRates(cartSubtotal);
    return {
      source: "local" as const,
      session: {} as StoreApiSession,
      rates,
      paymentMethods: getFallbackPaymentMethods(),
      selectedShippingRateId: preferredRateId ?? rates[0]?.rateId ?? null,
      stripePublishableKey: null as string | null,
      totals: {
        subtotal: cartSubtotal,
        shipping: rates[0]?.price ?? 0,
        fees: 0,
        total: cartSubtotal + (rates[0]?.price ?? 0),
        currency: "EUR",
      },
    };
  }

  const gatewaysPromise = getPaymentGatewaysCached().catch(() => []);

  let aligned: Awaited<ReturnType<typeof fetchStoreShippingRates>>;

  if (
    rateOnly &&
    session.cartToken &&
    preferredRateId &&
    typeof packageId === "number"
  ) {
    try {
      aligned = await selectCheckoutRate(session, packageId, preferredRateId);
    } catch {
      aligned = await fetchStoreShippingRates(
        items,
        address,
        session,
        preferredRateId,
      );
    }
  } else {
    aligned = await fetchStoreShippingRates(
      items,
      address,
      session,
      preferredRateId,
    );
  }

  const { cart: storeCart, rates, paymentMethodIds, session: nextSession } =
    aligned;
  const gateways = await gatewaysPromise;

  if (rates.length === 0) {
    const paymentMethods = await getPaymentMethodOptions([]);
    return {
      source: "woocommerce-empty" as const,
      session: nextSession,
      rates: [],
      paymentMethods,
      selectedShippingRateId: null,
      stripePublishableKey: stripePublishableKeyFromGateways(gateways),
      totals: mapStoreCartTotals(storeCart),
      warning: "Dostava na ta naslov trenutno ni na voljo.",
    };
  }

  const rateId =
    (preferredRateId && rates.some((r) => r.rateId === preferredRateId)
      ? preferredRateId
      : undefined) ||
    rates.find((r) =>
      storeCart.shipping_rates?.some((pkg) =>
        pkg.shipping_rates?.some(
          (sr) => sr.rate_id === r.rateId && sr.selected,
        ),
      ),
    )?.rateId ||
    rates[0]?.rateId;

  const paymentMethods = await getPaymentMethodOptions(paymentMethodIds);

  const stripePublishableKey = stripePublishableKeyFromGateways(
    gateways,
    paymentMethods.map((m) => m.id),
  );

  return {
    source: "woocommerce" as const,
    session: nextSession,
    rates,
    paymentMethods,
    selectedShippingRateId: rateId ?? null,
    availablePaymentMethodIds: paymentMethodIds,
    stripePublishableKey,
    totals: mapStoreCartTotals(storeCart),
  };
}

export async function GET(request: Request) {
  const limited = limitRequests(request, "checkout-options", 40, 10 * 60 * 1000);
  if (limited) return limited;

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
      session: readWcSession(cookieStore.get(WC_SESSION_COOKIE)?.value),
    });
    const { session, ...body } = result;
    return withSession(body, session ?? {});
  } catch (error) {
    console.error("[checkout-options] failed:", error);
    return NextResponse.json(
      { error: "Možnosti dostave in plačila trenutno ni mogoče naložiti." },
      { status: 502 },
    );
  }
}

/** A short trimmed string, or undefined for anything else. */
function field(value: unknown, max = 120): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed && trimmed.length <= max ? trimmed : undefined;
}

export async function POST(request: Request) {
  const limited = limitRequests(request, "checkout-options", 40, 10 * 60 * 1000);
  if (limited) return limited;

  const raw = ((await request.json().catch(() => null)) ?? {}) as Record<
    string,
    unknown
  >;
  const body = {
    firstName: field(raw.firstName),
    lastName: field(raw.lastName),
    email: field(raw.email),
    phone: field(raw.phone, 30),
    address: field(raw.address),
    postcode: field(raw.postcode, 12),
    city: field(raw.city),
    shippingRateId: field(raw.shippingRateId, 80),
    packageId: typeof raw.packageId === "number" ? raw.packageId : undefined,
    rateOnly: raw.rateOnly === true,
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
      packageId:
        typeof body.packageId === "number" ? body.packageId : undefined,
      rateOnly: body.rateOnly === true,
      session: readWcSession(cookieStore.get(WC_SESSION_COOKIE)?.value),
    });
    const { session, ...responseBody } = result;
    return withSession(responseBody, session ?? {});
  } catch (error) {
    console.error("[checkout-options] failed:", error);
    return NextResponse.json(
      { error: "Možnosti dostave in plačila trenutno ni mogoče naložiti." },
      { status: 502 },
    );
  }
}
