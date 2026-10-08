import { FREE_SHIPPING_THRESHOLD } from "@/config/shipping";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/utils/format-price";

export const shopFeatures = [
  {
    id: "shipping",
    label: `Brezplačna dostava nad ${formatPrice(FREE_SHIPPING_THRESHOLD)}`,
  },
  { id: "rating", label: `${siteConfig.stats.rating}★ povprečna ocena` },
  { id: "customers", label: `${siteConfig.stats.customers} zadovoljnih kupcev` },
  { id: "delivery", label: "Dostava v 1–2 delovnih dneh" },
  { id: "returns", label: "14-dnevni odstop, strošek vračila krije kupec" },
  { id: "secure", label: "Varno in zanesljivo plačilo" },
] as const;
