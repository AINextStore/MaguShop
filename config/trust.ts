import type { IconName } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";

export const trustItems: Array<{
  icon: IconName;
  label: string;
  detail: string;
}> = [
  {
    icon: "star",
    label: "Ocena kupcev",
    detail: `${siteConfig.stats.rating} / 5`,
  },
  {
    icon: "truck",
    label: "Hitra dostava",
    detail: "1–2 delovna dni",
  },
  {
    icon: "return",
    label: "30 dni za vračilo",
    detail: "Brez skrbi",
  },
  {
    icon: "lock",
    label: "Varno plačilo",
    detail: "SSL zaščita",
  },
  {
    icon: "check",
    label: "Slovensko podjetje",
    detail: "Lokalna podpora",
  },
];

export const socialStats = [
  { value: siteConfig.stats.rating, suffix: "/ 5", label: "Ocena kupcev" },
  { value: siteConfig.stats.customers, suffix: "", label: "Zadovoljnih kupcev" },
  { value: "1–2", suffix: " dni", label: "Pošiljanje" },
] as const;
