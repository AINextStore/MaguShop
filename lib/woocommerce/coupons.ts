import { unstable_cache } from "next/cache";
import { recalculateCart } from "@/lib/commerce/local-cart";
import type { Cart, CartCoupon, CartItem } from "@/lib/woocommerce/types";

type WcCoupon = {
  code?: string;
  status?: string;
  discount_type?: string;
  amount?: string;
  date_expires?: string | null;
  usage_limit?: number | null;
  usage_count?: number | null;
  product_ids?: number[];
  excluded_product_ids?: number[];
  exclude_sale_items?: boolean;
  minimum_amount?: string;
  maximum_amount?: string;
  free_shipping?: boolean;
};

export class CouponError extends Error {}

function money(value: string | undefined) {
  const amount = Number.parseFloat(value ?? "0");
  return Number.isFinite(amount) ? amount : 0;
}

function eligibleLines(items: CartItem[], coupon: CartCoupon) {
  return items.filter((item) => {
    if (coupon.productIds.length > 0 && !coupon.productIds.includes(item.id)) {
      return false;
    }
    if (coupon.excludedProductIds.includes(item.id)) return false;
    if (coupon.excludeSaleItems && item.regularPrice > item.price) return false;
    return true;
  });
}

const COUPON_TIMEOUT_MS = 25_000;
const COUPON_CACHE_SECONDS = 180;

async function fetchCoupons(url: string, auth: string): Promise<WcCoupon[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), COUPON_TIMEOUT_MS);
  let lastStatus = 0;

  try {
    const res = await fetch(url, {
      headers: { Authorization: `Basic ${auth}` },
      cache: "no-store",
      signal: controller.signal,
    });
    if (res.ok) return (await res.json()) as WcCoupon[];
    lastStatus = res.status;
  } catch {
    lastStatus = 0;
  } finally {
    clearTimeout(timeout);
  }

  if (lastStatus === 401 || lastStatus === 403) {
    throw new CouponError("Trgovina zavrača preverjanje kode.");
  }
  throw new CouponError("Kupona trenutno ni mogoče preveriti. Poskusite znova.");
}

async function findCouponUncached(code: string): Promise<WcCoupon | null> {
  const baseUrl = process.env.WC_STORE_URL?.replace(/\/$/, "");
  const key = process.env.WC_CONSUMER_KEY;
  const secret = process.env.WC_CONSUMER_SECRET;
  if (!baseUrl || !key || !secret) {
    throw new CouponError("Kupona trenutno ni mogoče preveriti.");
  }

  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const encoded = encodeURIComponent(code);
  const wanted = code.trim().toLowerCase();
  const match = (rows: WcCoupon[]) =>
    rows.find((row) => row.code?.trim().toLowerCase() === wanted) ?? null;

  const byCode = await fetchCoupons(
    `${baseUrl}/wp-json/wc/v3/coupons?code=${encoded}&per_page=1`,
    auth,
  );
  const exact = match(byCode);
  if (exact || byCode.length === 0) return exact;

  const bySearch = await fetchCoupons(
    `${baseUrl}/wp-json/wc/v3/coupons?search=${encoded}&per_page=10`,
    auth,
  );
  return match(bySearch);
}

const loadCachedCoupon = unstable_cache(
  async (code: string) => findCouponUncached(code),
  ["wc-coupon-by-code"],
  { revalidate: COUPON_CACHE_SECONDS },
);

async function findCoupon(code: string): Promise<WcCoupon | null> {
  try {
    return await loadCachedCoupon(code.trim().toLowerCase());
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (
      message.startsWith("Trgovina zavrača") ||
      message.startsWith("Kupona trenutno")
    ) {
      throw new CouponError(message);
    }
    throw new CouponError("Kupona trenutno ni mogoče preveriti. Poskusite znova.");
  }
}

function toCartCoupon(row: WcCoupon): CartCoupon {
  const discountType = row.discount_type;
  return {
    code: row.code?.trim() ?? "",
    discountType:
      discountType === "fixed_cart" || discountType === "fixed_product"
        ? discountType
        : "percent",
    amount: money(row.amount),
    productIds: row.product_ids ?? [],
    excludedProductIds: row.excluded_product_ids ?? [],
    excludeSaleItems: row.exclude_sale_items === true,
    minimumAmount: money(row.minimum_amount),
    maximumAmount: money(row.maximum_amount),
    freeShipping: row.free_shipping === true,
  };
}

function assertUsable(cart: Cart, coupon: CartCoupon, row: WcCoupon) {
  if (row.status && row.status !== "publish") {
    throw new CouponError("Ta koda ni več veljavna.");
  }
  if (row.date_expires) {
    const expires = new Date(row.date_expires).getTime();
    if (Number.isFinite(expires) && expires < Date.now()) {
      throw new CouponError("Koda je potekla.");
    }
  }
  const limit = row.usage_limit ?? 0;
  const used = row.usage_count ?? 0;
  if (limit > 0 && used >= limit) {
    throw new CouponError("Koda je že porabljena.");
  }
  if (coupon.minimumAmount > 0 && cart.subtotal < coupon.minimumAmount) {
    throw new CouponError(
      `Koda velja za naročila nad ${coupon.minimumAmount.toFixed(2).replace(".", ",")} €.`,
    );
  }
  if (coupon.maximumAmount > 0 && cart.subtotal > coupon.maximumAmount) {
    throw new CouponError(
      `Koda velja za naročila do ${coupon.maximumAmount.toFixed(2).replace(".", ",")} €.`,
    );
  }
  if (eligibleLines(cart.items, coupon).length === 0) {
    throw new CouponError("Koda ne velja za izdelke v košarici.");
  }
  if (coupon.amount <= 0 && !coupon.freeShipping) {
    throw new CouponError("Ta koda ne da popusta.");
  }
}

export async function applyCouponCode(cart: Cart, rawCode: string): Promise<Cart> {
  const code = rawCode.trim();
  if (!code) throw new CouponError("Vpišite kodo.");
  if (cart.items.length === 0) {
    throw new CouponError("Najprej dodajte izdelek v košarico.");
  }

  const row = await findCoupon(code);
  if (!row?.code) throw new CouponError("Te kode ni v trgovini.");

  const coupon = toCartCoupon(row);
  assertUsable(cart, coupon, row);
  return recalculateCart(cart.items, coupon);
}

export function removeCoupon(cart: Cart): Cart {
  return recalculateCart(cart.items, null);
}
