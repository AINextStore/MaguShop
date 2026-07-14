import { siteConfig } from "@/config/site";

export const shopFeatures = [
  { id: "shipping", label: "Brezplačna dostava nad 50 €" },
  { id: "rating", label: `${siteConfig.stats.rating}/5 povprečna ocena` },
  { id: "customers", label: `${siteConfig.stats.customers} zadovoljnih kupcev` },
  { id: "delivery", label: "Dostava v 1–2 delovnih dneh" },
  { id: "returns", label: "14-dnevna garancija zadovoljstva" },
  { id: "secure", label: "Varno in zanesljivo plačilo" },
] as const;
