import { unstable_cache } from "next/cache";
import { COD_SURCHARGE, PAYMENT_METHODS } from "@/config/shipping";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import type { PaymentMethodOption } from "@/lib/woocommerce/types";

interface WCPaymentGateway {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
  settings?: Record<
    string,
    | string
    | {
        id?: string;
        label?: string;
        value?: string;
        default?: string;
      }
  >;
}

const PAYMENT_SURCHARGES: Record<string, number> = {
  cod: COD_SURCHARGE,
};

/** Short in-memory cache — avoids 2–3 REST round-trips per checkout-options call. */
let gatewaysCache: { at: number; data: WCPaymentGateway[] } | null = null;
const GATEWAYS_TTL_MS = 60_000;

function logoKeyForGateway(id: string): string {
  if (id.includes("paypal") || id.includes("ppcp")) return "paypal";
  if (id === "cod") return "cod";
  if (id === "bacs") return "bacs";
  if (
    id.includes("stripe") ||
    id.includes("card") ||
    id.includes("woocommerce_payments")
  ) {
    return "card";
  }
  return id;
}

function settingValue(
  settings: WCPaymentGateway["settings"],
  key: string,
): string {
  const raw = settings?.[key];
  if (typeof raw === "string") return raw;
  if (raw && typeof raw === "object" && typeof raw.value === "string") {
    return raw.value;
  }
  return "";
}

function getPaymentSurcharge(id: string): number {
  return PAYMENT_SURCHARGES[id] ?? 0;
}

function toOption(gateway: WCPaymentGateway): PaymentMethodOption {
  const configured = PAYMENT_METHODS.find((m) => m.wcId === gateway.id);
  return {
    id: gateway.id,
    label: configured?.label ?? gateway.title,
    description:
      configured?.description ||
      gateway.description?.replace(/<[^>]+>/g, "").trim() ||
      "",
    icon: logoKeyForGateway(gateway.id),
    surcharge: getPaymentSurcharge(gateway.id),
  };
}

function optionFromId(id: string): PaymentMethodOption {
  const configured = PAYMENT_METHODS.find((m) => m.wcId === id);
  return {
    id,
    label:
      configured?.label ??
      id.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    description: configured?.description ?? "",
    icon: logoKeyForGateway(id),
    surcharge: getPaymentSurcharge(id),
  };
}

async function wcFetchGateways(): Promise<WCPaymentGateway[]> {
  const baseUrl = process.env.WC_STORE_URL?.replace(/\/$/, "");
  const key = process.env.WC_CONSUMER_KEY!;
  const secret = process.env.WC_CONSUMER_SECRET!;
  const auth = Buffer.from(`${key}:${secret}`).toString("base64");

  const res = await fetch(`${baseUrl}/wp-json/wc/v3/payment_gateways`, {
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`WooCommerce API error: ${res.status} payment_gateways`);
  }

  return res.json() as Promise<WCPaymentGateway[]>;
}

export async function getPaymentGatewaysCached(): Promise<WCPaymentGateway[]> {
  if (!isWooCommerceConfigured()) return [];
  if (gatewaysCache && Date.now() - gatewaysCache.at < GATEWAYS_TTL_MS) {
    return gatewaysCache.data;
  }
  const data = await wcFetchGateways();
  gatewaysCache = { at: Date.now(), data };
  return data;
}

export function getFallbackPaymentMethods(): PaymentMethodOption[] {
  return PAYMENT_METHODS.map((method) => ({
    id: method.wcId,
    label: method.label,
    description: method.description,
    icon: method.logo,
    surcharge: method.surcharge,
  }));
}

/** Publishable key from the same cached gateways payload (no extra HTTP). */
export function stripePublishableKeyFromGateways(
  gateways: WCPaymentGateway[],
  paymentMethodIds: string[] = [],
): string | null {
  const stripeLike =
    paymentMethodIds.find(
      (id) =>
        id === "stripe" ||
        id.includes("stripe") ||
        id === "woocommerce_payments",
    ) ??
    gateways.find(
      (g) =>
        g.enabled &&
        (g.id === "stripe" ||
          g.id.includes("stripe") ||
          g.id === "woocommerce_payments"),
    )?.id;

  if (!stripeLike) return null;

  const gateway =
    gateways.find((g) => g.id === stripeLike) ??
    gateways.find((g) => g.id === "stripe");

  if (!gateway?.enabled) return null;

  const testMode = settingValue(gateway.settings, "testmode") === "yes";
  const testKey = settingValue(gateway.settings, "test_publishable_key");
  const liveKey = settingValue(gateway.settings, "publishable_key");
  const key = (testMode ? testKey || liveKey : liveKey || testKey).trim();
  return key.startsWith("pk_") ? key : null;
}

export async function getStripePublishableKey(
  _paymentMethodIds: string[] = [],
): Promise<string | null> {
  return (await stripeKeys()).publishable;
}

function usableSecret(value: string): string | null {
  const key = value.trim();
  if (key.startsWith("sk_") || key.startsWith("rk_")) return key;
  return null;
}

type StripeKeyPair = {
  publishable: string | null;
  secret: string | null;
};

const STRIPE_GATEWAY_TIMEOUT_MS = 25_000;

async function fetchStripeGateway(): Promise<WCPaymentGateway | null> {
  const baseUrl = process.env.WC_STORE_URL?.replace(/\/$/, "");
  const key = process.env.WC_CONSUMER_KEY;
  const secret = process.env.WC_CONSUMER_SECRET;
  if (!baseUrl || !key || !secret) return null;

  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), STRIPE_GATEWAY_TIMEOUT_MS);
  try {
    const res = await fetch(`${baseUrl}/wp-json/wc/v3/payment_gateways/stripe`, {
      headers: { Authorization: `Basic ${auth}` },
      cache: "no-store",
      signal: controller.signal,
    });
    if (res.status === 404) return null;
    if (!res.ok) {
      throw new Error(`WooCommerce API error: ${res.status} stripe`);
    }
    return (await res.json()) as WCPaymentGateway;
  } finally {
    clearTimeout(timeout);
  }
}

function keysFromGateway(gateway: WCPaymentGateway | null): StripeKeyPair {
  if (!gateway?.enabled) return { publishable: null, secret: null };
  const testMode = settingValue(gateway.settings, "testmode") === "yes";
  const publishable = (
    testMode
      ? settingValue(gateway.settings, "test_publishable_key") ||
        settingValue(gateway.settings, "publishable_key")
      : settingValue(gateway.settings, "publishable_key") ||
        settingValue(gateway.settings, "test_publishable_key")
  ).trim();
  const secret = (
    testMode
      ? settingValue(gateway.settings, "test_secret_key") ||
        settingValue(gateway.settings, "secret_key")
      : settingValue(gateway.settings, "secret_key") ||
        settingValue(gateway.settings, "test_secret_key")
  ).trim();
  return {
    publishable: publishable.startsWith("pk_") ? publishable : null,
    secret: usableSecret(secret),
  };
}

/** One small WooCommerce call, reused for 10 minutes. Not the full gateway list. */
const getCachedStripeKeys = unstable_cache(
  async () => keysFromGateway(await fetchStripeGateway()),
  ["wc-stripe-keys"],
  { revalidate: 600 },
);

async function stripeKeys(): Promise<StripeKeyPair> {
  if (!isWooCommerceConfigured()) return { publishable: null, secret: null };
  try {
    return await getCachedStripeKeys();
  } catch {
    return { publishable: null, secret: null };
  }
}

/** Secret key from env, otherwise the key saved on the WooCommerce Stripe gateway. */
export async function getStripeSecretKey(): Promise<string | null> {
  const fromEnv = usableSecret(process.env.STRIPE_SECRET_KEY ?? "");
  if (fromEnv) return fromEnv;
  return (await stripeKeys()).secret;
}

/**
 * Build payment method options.
 * Prefer Store API IDs when present; if Store API returns none (common headless),
 * fall back to gateways enabled in WooCommerce admin.
 */
export async function getPaymentMethodOptions(
  availableIds: string[],
): Promise<PaymentMethodOption[]> {
  if (!isWooCommerceConfigured()) {
    return getFallbackPaymentMethods();
  }

  let gateways: WCPaymentGateway[] = [];
  try {
    gateways = await getPaymentGatewaysCached();
  } catch {
    if (availableIds.length > 0) {
      return availableIds.map(optionFromId);
    }
    return getFallbackPaymentMethods();
  }

  const enabled = gateways.filter((g) => g.enabled);

  if (availableIds.length > 0) {
    const byId = new Map(
      enabled.filter((g) => availableIds.includes(g.id)).map((g) => [g.id, g]),
    );
    const matched = availableIds
      .map((id) => {
        const gateway = byId.get(id);
        return gateway ? toOption(gateway) : optionFromId(id);
      })
      .filter(Boolean);

    if (matched.length > 0) return matched;
  }

  // Store API omitted / emptied payment_methods — use WC-enabled gateways.
  if (enabled.length > 0) {
    return enabled.map(toOption);
  }

  return getFallbackPaymentMethods();
}

export async function getEnabledStorePaymentMethods(): Promise<
  PaymentMethodOption[]
> {
  return getPaymentMethodOptions([]);
}

export { getPaymentSurcharge as getGatewaySurcharge };
