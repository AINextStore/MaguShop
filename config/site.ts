export const siteConfig = {
  name: "Magu Shop",
  tagline: "Naravno lajšanje bolečin",
  description:
    "Premium izdelki za lajšanje bolečin – migrene, bolečine v vratu in sklepih. Naravne rešitve brez zdravil.",
  /**
   * Public site origin. Indexing is allowed ONLY when this env equals
   * https://magushop.si (see lib/seo/indexing.ts). Preview should set
   * NEXT_PUBLIC_SITE_URL to the vercel.app URL (or leave unset / different).
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://magushop.si",
  locale: "sl-SI",
  currency: "EUR",
  currencySymbol: "€",
  contact: {
    email: "info@magushop.si",
    phone: "041 681 023",
    phoneHref: "tel:+38641681023",
  },
  company: {
    name: "Spletna trgovina MAGU SHOP, Grega Jerič s.p.",
    address: "Sovretova ulica 5, 1231 Ljubljana – Črnuče",
    taxId: "15997154",
  },
  social: {
    facebook: "https://www.facebook.com/magushop",
  },
  /** Shop owner's own figures; update them here when they change. */
  stats: {
    customers: "2000+",
    /** Same number for running text: "več kot 2000 kupcev". */
    customersPlain: "2000",
    rating: "4,8",
  },
} as const;

export type SiteConfig = typeof siteConfig;
