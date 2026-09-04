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

async function wcFetch<T>(endpoint: string): Promise<T> {
  const baseUrl = process.env.WC_STORE_URL?.replace(/\/$/, "");
  const key = process.env.WC_CONSUMER_KEY!;
  const secret = process.env.WC_CONSUMER_SECRET!;
  const auth = Buffer.from(`${key}:${secret}`).toString("base64");

  const res = await fetch(`${baseUrl}/wp-json/wc/v3/${endpoint}`, {
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`WooCommerce API error: ${res.status} ${endpoint}`);
  }

  return res.json() as Promise<T>;
}

function getPaymentSurcharge(id: string): number {
  return PAYMENT_SURCHARGES[id] ?? 0;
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

/**
 * Publishable key from WooCommerce Stripe gateway settings (WP admin).
 * Never read Stripe keys from Next.js / Vercel env.
 */
export async function getStripePublishableKey(
  paymentMethodIds: string[] = [],
): Promise<string | null> {
  if (!isWooCommerceConfigured()) return null;

  const stripeLike =
    paymentMethodIds.find(
      (id) =>
        id === "stripe" ||
        id.includes("stripe") ||
        id === "woocommerce_payments",
    ) ?? "stripe";

  try {
    const gateway = await wcFetch<WCPaymentGateway>(
      `payment_gateways/${encodeURIComponent(stripeLike)}`,
    );

    if (!gateway.enabled) return null;

    const testMode = settingValue(gateway.settings, "testmode") === "yes";
    const testKey = settingValue(gateway.settings, "test_publishable_key");
    const liveKey = settingValue(gateway.settings, "publishable_key");
    const key = (testMode ? testKey || liveKey : liveKey || testKey).trim();

    return key.startsWith("pk_") ? key : null;
  } catch {
    // Try classic "stripe" id if a namespaced gateway id failed.
    if (stripeLike !== "stripe") {
      try {
        const gateway = await wcFetch<WCPaymentGateway>("payment_gateways/stripe");
        if (!gateway.enabled) return null;
        const testMode = settingValue(gateway.settings, "testmode") === "yes";
        const testKey = settingValue(gateway.settings, "test_publishable_key");
        const liveKey = settingValue(gateway.settings, "publishable_key");
        const key = (testMode ? testKey || liveKey : liveKey || testKey).trim();
        return key.startsWith("pk_") ? key : null;
      } catch {
        return null;
      }
    }
    return null;
  }
}

export async function getPaymentMethodOptions(
  availableIds: string[],
): Promise<PaymentMethodOption[]> {
  if (!isWooCommerceConfigured()) {
    return getFallbackPaymentMethods();
  }

  // Only gateways the Store API says are available for this cart/shipping.
  if (availableIds.length === 0) {
    return [];
  }

  try {
    const gateways = await wcFetch<WCPaymentGateway[]>("payment_gateways");
    const available = new Set(availableIds);

    const matched = gateways
      .filter((gateway) => gateway.enabled && available.has(gateway.id))
      .map((gateway) => {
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
      });

    if (matched.length > 0) {
      // Preserve Store API order when possible.
      const byId = new Map(matched.map((m) => [m.id, m]));
      return availableIds
        .map((id) => byId.get(id))
        .filter((m): m is PaymentMethodOption => Boolean(m));
    }
  } catch {
    // Fall through to ID-based list from Store API.
  }

  return availableIds.map((id) => {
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
  });
}

/** @deprecated Prefer Store API payment_methods — do not merge all enabled gateways. */
export async function getEnabledStorePaymentMethods(): Promise<
  PaymentMethodOption[]
> {
  if (!isWooCommerceConfigured()) {
    return getFallbackPaymentMethods();
  }

  try {
    const gateways = await wcFetch<WCPaymentGateway[]>("payment_gateways");
    return gateways
      .filter((gateway) => gateway.enabled)
      .map((gateway) => {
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
      });
  } catch {
    return getFallbackPaymentMethods();
  }
}

export { getPaymentSurcharge as getGatewaySurcharge };
