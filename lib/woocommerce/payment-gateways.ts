import { COD_SURCHARGE, PAYMENT_METHODS } from "@/config/shipping";
import type { IconName } from "@/components/ui/icon";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import type { PaymentMethodOption } from "@/lib/woocommerce/types";

interface WCPaymentGateway {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

const PAYMENT_ICONS: Record<string, IconName> = {
  stripe: "credit-card",
  cod: "banknote",
  paypal: "credit-card",
  bacs: "banknote",
  cheque: "banknote",
  woocommerce_payments: "credit-card",
};

const PAYMENT_SURCHARGES: Record<string, number> = {
  cod: COD_SURCHARGE,
};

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

function getPaymentIcon(id: string): IconName {
  if (PAYMENT_ICONS[id]) return PAYMENT_ICONS[id];
  if (id.includes("stripe")) return "credit-card";
  if (id.includes("paypal")) return "credit-card";
  return "credit-card";
}

function getPaymentSurcharge(id: string): number {
  return PAYMENT_SURCHARGES[id] ?? 0;
}

export function getFallbackPaymentMethods(): PaymentMethodOption[] {
  return PAYMENT_METHODS.map((method) => ({
    id: method.wcId,
    label: method.label,
    description: method.description,
    icon: method.icon,
    surcharge: method.surcharge,
  }));
}

export async function getPaymentMethodOptions(
  availableIds: string[],
): Promise<PaymentMethodOption[]> {
  if (!isWooCommerceConfigured() || availableIds.length === 0) {
    return getFallbackPaymentMethods();
  }

  try {
    const gateways = await wcFetch<WCPaymentGateway[]>("payment_gateways");
    const available = new Set(availableIds);

    const matched = gateways
      .filter((gateway) => gateway.enabled && available.has(gateway.id))
      .map((gateway) => ({
        id: gateway.id,
        label: gateway.title,
        description: gateway.description?.replace(/<[^>]+>/g, "").trim() || "",
        icon: getPaymentIcon(gateway.id),
        surcharge: getPaymentSurcharge(gateway.id),
      }));

    if (matched.length > 0) {
      return matched;
    }
  } catch {
    // Fall through to ID-based fallback below.
  }

  return availableIds.map((id) => ({
    id,
    label: id.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    description: "",
    icon: getPaymentIcon(id),
    surcharge: getPaymentSurcharge(id),
  }));
}

export { getPaymentSurcharge as getGatewaySurcharge };
