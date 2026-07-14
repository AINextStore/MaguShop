import { siteConfig } from "@/config/site";

export const trustItems = [
  {
    icon: "⭐",
    label: "Ocena kupcev",
    detail: `${siteConfig.stats.rating} / 5`,
  },
  {
    icon: "🚚",
    label: "Hitra dostava",
    detail: "1–2 delovna dni",
  },
  {
    icon: "↩️",
    label: "30 dni za vračilo",
    detail: "Brez skrbi",
  },
  {
    icon: "🔒",
    label: "Varno plačilo",
    detail: "SSL zaščita",
  },
  {
    icon: "🇸🇮",
    label: "Slovensko podjetje",
    detail: "Lokalna podpora",
  },
] as const;

export const socialStats = [
  { value: siteConfig.stats.rating, suffix: "/ 5", label: "Ocena kupcev" },
  { value: siteConfig.stats.customers, suffix: "", label: "Zadovoljnih kupcev" },
  { value: "1–2", suffix: " dni", label: "Pošiljanje" },
] as const;
