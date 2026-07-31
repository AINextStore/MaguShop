import { COD_SURCHARGE, PAYMENT_METHODS } from "@/config/shipping";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import type { PaymentMethodOption } from "@/lib/woocommerce/types";

interface WCPaymentGateway {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

const PAYMENT_SURCHARGES: Record<string, number> = {
  cod: COD_SURCHARGE,
};

function logoKeyForGateway(id: string): string {
  if (id.includes("paypal") || id.includes("ppcp")) return "paypal";
  if (id === "cod") return "cod";
  if (id === "bacs") return "bacs";
  if (id.includes("stripe") || id.includes("card") || id.includes("woocommerce_payments")) {
    return "card";
  }
  return id;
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

export async function getPaymentMethodOptions(
  availableIds: string[],
): Promise<PaymentMethodOption[]> {
  // Never invent gateways — only expose what WooCommerce says is available.
  if (!isWooCommerceConfigured()) {
    return getFallbackPaymentMethods();
  }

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
      return matched;
    }
  } catch {
    // Fall through to ID-based list from Store API cart.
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
