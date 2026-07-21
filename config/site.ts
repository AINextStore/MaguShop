export const siteConfig = {
  name: "Magu Shop",
  tagline: "Rešitve za lajšanje vsakodnevnih bolečin",
  description:
    "Preizkušeni izdelki za migrene, mišične bolečine, sklepe in sprostitev – naravne rešitve, ki pomagajo vašemu telesu.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://magushop.si",
  locale: "sl-SI",
  currency: "EUR",
  currencySymbol: "€",
  contact: {
    email: "info@magushop.si",
  },
  company: {
    name: "Spletna trgovina MAGU SHOP, Grega Jerič s.p.",
    address: "Sovretova ulica 5, 1231 Ljubljana – Črnuče",
    taxId: "15997154",
  },
  social: {
    facebook: "https://www.facebook.com/magushop",
  },
  stats: {
    customers: "2000+",
    rating: "4.8",
    countries: "5+",
  },
} as const;

export type SiteConfig = typeof siteConfig;
