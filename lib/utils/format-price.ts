import { siteConfig } from "@/config/site";

export function formatPrice(
  amount: number | string,
  currency = siteConfig.currency,
): string {
  const value = typeof amount === "string" ? parseFloat(amount) : amount;
  return new Intl.NumberFormat(siteConfig.locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(value);
}

export function calcDiscountPercent(
  regular: number,
  sale: number,
): number {
  if (regular <= 0) return 0;
  return Math.round(((regular - sale) / regular) * 100);
}
