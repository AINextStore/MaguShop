import { generatedRedirects } from "./redirects.generated";

/** Kratki naslovi, ki niso na live sitemapu (oglasi, tipkarske napake). */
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
  // The guide used to be published under a misspelt address.
  {
    source: "/nasveti/sprostilci-migrene-ki-jih-lahko-nadzorujete",
    destination: "/nasveti/sprozilci-migrene-ki-jih-lahko-nadzorujete/",
    permanent: true,
  },
  {
    source: "/nasveti/sprostilci-migrene-ki-jih-lahko-nadzorujete/",
    destination: "/nasveti/sprozilci-migrene-ki-jih-lahko-nadzorujete/",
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
  {
    source: "/terapevtska-zapestnica",
    destination: "/landing/terapevtska-zapestnica/",
    permanent: true,
  },
  {
    source: "/terapevtska-zapestnica/",
    destination: "/landing/terapevtska-zapestnica/",
    permanent: true,
  },
  {
    source: "/bakrena-zapestnica",
    destination: "/landing/bakrena-zapestnica/",
    permanent: true,
  },
  {
    source: "/bakrena-zapestnica/",
    destination: "/landing/bakrena-zapestnica/",
    permanent: true,
  },
  {
    source: "/ametist-zapestnica",
    destination: "/landing/ametist-zapestnica/",
    permanent: true,
  },
  {
    source: "/ametist-zapestnica/",
    destination: "/landing/ametist-zapestnica/",
    permanent: true,
  },
  {
    source: "/labradorit-zapestnica",
    destination: "/landing/labradorit-zapestnica/",
    permanent: true,
  },
  {
    source: "/labradorit-zapestnica/",
    destination: "/landing/labradorit-zapestnica/",
    permanent: true,
  },
] as const;

/**
 * SEO redirecti za dan, ko magushop.si preklopi na to stran.
 * Točni pari so iz live sitemapov; vzorci pokrijejo paginacijo, iskanje in naročila.
 */
export const seoRedirects: Array<{
  source: string;
  destination: string;
  permanent: boolean;
}> = [...generatedRedirects, ...manualRedirects];
