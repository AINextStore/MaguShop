import { generatedRedirects } from "./redirects.generated";

/** Redirecti, ki niso v live sitemapu (npr. napačen slug iz razvoja) */
const manualRedirects = [
  {
    source: "/product/gel-kapa-za-migrene",
    destination: "/product/gel-kapa-za-migreno/",
    permanent: true,
  },
  {
    source: "/product/gel-kapa-za-migrene/",
    destination: "/product/gel-kapa-za-migreno/",
    permanent: true,
  },
  {
    source: "/hematit-zapestnica",
    destination: "/landing/hematit-zapestnica/",
    permanent: true,
  },
  {
    source: "/hematit-zapestnica/",
    destination: "/landing/hematit-zapestnica/",
    permanent: true,
  },
] as const;

/**
 * SEO redirect matrika iz live magushop.si sitemapov.
 * Vsi URL-ji, ki niso na novi strani → domov (/).
 */
export const seoRedirects: Array<{
  source: string;
  destination: string;
  permanent: boolean;
}> = [...generatedRedirects, ...manualRedirects];
