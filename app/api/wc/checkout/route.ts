import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { PAYMENT_METHODS } from "@/config/shipping";
import { getPaymentSurcharge } from "@/lib/commerce/shipping";
import { createStripePaymentIntent } from "@/lib/stripe-server";
import { resolveCartToStoreProducts } from "@/lib/woocommerce/resolve-cart-products";
import { isLocalShippingRateId } from "@/lib/commerce/checkout-rates";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import { createRestOrder } from "@/lib/woocommerce/rest-orders";
import type { CheckoutRequest } from "@/lib/woocommerce/types";
import {
  CART_COOKIE,
  emptyCart,
  extractShippingRates,
  applyStoreCoupon,
  fetchStoreShippingRates,
  mapStoreCartTotals,
  parseLocalCart,
  payableMinorUnits,
  pickShippingRate,
  processStoreCheckout,
  readWcSession,
  selectStoreShippingRate,
  serializeWcSession,
  WC_SESSION_COOKIE,
  type StoreApiSession,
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

  return null;
}

function isStripeMethod(id: string) {
  return id === "stripe" || id.includes("stripe") || id === "woocommerce_payments";
}

function generateOrderNumber(): string {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.floor(Math.random() * 9000 + 1000);
  return `MS-${date}-${suffix}`;
}

function paymentTitle(paymentId: string) {
  return (
    PAYMENT_METHODS.find((m) => m.wcId === paymentId)?.label ??
    paymentId.replace(/_/g, " ")
  );
}

const SESSION_COOKIE = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 2,
};

function rememberSession(response: NextResponse, session: StoreApiSession) {
  if (!session.cartToken) return response;
  response.cookies.set(
    WC_SESSION_COOKIE,
    serializeWcSession(session),
    SESSION_COOKIE,
  );
  return response;
}

function isRateSelected(
  cart: { shipping_rates?: Array<{ shipping_rates?: Array<{ rate_id: string; selected: boolean }> }> },
  rateId: string,
) {
  return cart.shipping_rates?.some((pkg) =>
    pkg.shipping_rates?.some((rate) => rate.rate_id === rateId && rate.selected),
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
  const storedCart = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);
  let cart = storedCart;
  try {
    cart = await resolveCartToStoreProducts(storedCart);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Izdelka ni mogoče dodati v naročilo.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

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
      readWcSession(cookieStore.get(WC_SESSION_COOKIE)?.value),
      isLocalShippingRateId(checkout.shippingRateId)
        ? undefined
        : checkout.shippingRateId,
    );

    const rates = extractShippingRates(storeCart);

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

    if (!isRateSelected(storeCart, shippingRate.rateId)) {
      ({ cart: storeCart, session } = await selectStoreShippingRate(
        session,
        shippingRate.packageId,
        shippingRate.rateId,
      ));
    }

    if (cart.coupon?.code) {
      try {
        ({ cart: storeCart, session } = await applyStoreCoupon(
          session,
          cart.coupon.code,
        ));
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Kode ni mogoče uporabiti na naročilu.";
        return NextResponse.json({ error: message }, { status: 400 });
      }
    }

    const couponFreeShipping = cart.coupon?.freeShipping === true;
    if (couponFreeShipping) {
      const freeRate = extractShippingRates(storeCart).find(
        (rate) => rate.price <= 0 || rate.rateId.startsWith("free_shipping"),
      );
      if (freeRate && !isRateSelected(storeCart, freeRate.rateId)) {
        ({ cart: storeCart, session } = await selectStoreShippingRate(
          session,
          freeRate.packageId,
          freeRate.rateId,
        ));
      }
    }

    // Store API cart totals + local payment surcharge (COD fee is not in the cart).
    // A free-shipping coupon leaves the 4,99 € flat rate selected, so the charge
    // uses 0 for delivery even when WooCommerce still reports that rate.
    const storeTotals = mapStoreCartTotals(storeCart);
    const shippingPrice = couponFreeShipping
      ? 0
      : (selectedRateMeta?.price ?? storeTotals.shipping);
    const payableMinor = payableMinorUnits(storeCart, couponFreeShipping);
    const minorUnit = storeCart.totals.currency_minor_unit ?? 2;
    const charged = payableMinor / 10 ** minorUnit;
    const paymentSurcharge = getPaymentSurcharge(checkout.payment);
    const totals = {
      subtotal: storeTotals.subtotal,
      shipping: shippingPrice,
      paymentSurcharge,
      total: Math.round((charged + paymentSurcharge) * 100) / 100,
      hasFreeShipping: shippingPrice <= 0,
    };

    // COD via REST so the 1,99 € fee is on the WooCommerce order (admin + email).
    if (checkout.payment === "cod") {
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
        via: "rest-cod",
      });
      response.cookies.set(CART_COOKIE, JSON.stringify(emptyCart()), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
      });
      return rememberSession(response, session);
    }

    if (isStripeMethod(checkout.payment)) {
      const amount = payableMinor;
      if (!Number.isFinite(amount) || amount <= 0) {
        return NextResponse.json(
          {
            error:
              "Znesek naročila je prazen. Osvežite košarico in poskusite znova.",
          },
          { status: 400 },
        );
      }
      if (amount < 50) {
        return NextResponse.json(
          {
            error:
              "Kartica ne sprejme zneska pod 0,50 €. Izberite plačilo po povzetju ali PayPal.",
          },
          { status: 400 },
        );
      }

      const order = await createRestOrder({
        cart,
        checkout,
        shipping: {
          rateId: shippingRate.rateId,
          name: selectedRateMeta?.name ?? "Dostava",
          price: shippingPrice,
        },
        paymentMethod: checkout.payment,
        paymentTitle: paymentTitle(checkout.payment),
        status: "pending",
      });
      const orderId = String(order.id);

      try {
        const intent = await createStripePaymentIntent({
          orderId: Number(orderId),
          amount,
          currency: (storeCart.totals.currency_code || "eur").toLowerCase(),
          customerEmail: checkout.email,
          description: `Naročilo ${orderId}`,
        });
        if (!intent.client_secret) {
          return NextResponse.json(
            { error: "Stripe ni pripravil plačila." },
            { status: 502 },
          );
        }

        const response = NextResponse.json({
          orderId,
          clientSecret: intent.client_secret,
          totals,
          via: "stripe-element",
        });
        return rememberSession(response, session);
      } catch (err) {
        console.error("[checkout] Stripe payment intent failed:", err);
        const raw = err instanceof Error ? err.message : "";
        const message = /skrivni ključ|STRIPE_SECRET_KEY/.test(raw)
          ? "Stripe ni nastavljen. V WooCommerce vpišite skrivni ključ (Secret key)."
          : raw || "Plačilo s kartico ni na voljo.";
        return NextResponse.json({ error: message }, { status: 502 });
      }
    }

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
      return rememberSession(response, session);
    }

    try {
      const { data } = await processStoreCheckout(
        session,
        checkout,
        checkout.payment,
        [],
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
      return rememberSession(response, session);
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
        return rememberSession(response, session);
      }

      throw storeError;
    }
  } catch (error) {
    const raw = error instanceof Error ? error.message : "Checkout failed";
    const message =
      /ni mogoče dodati v košarico|cannot be added to the cart/i.test(raw)
        ? "Izdelka iz košarice trgovina ne sprejme. Osvežite stran in poskusite znova."
        : raw;
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
