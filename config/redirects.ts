/**
 * SEO redirect matrika – dodajte URL-je iz Google Search Console audita.
 * Stari izdelki → nova nišna kategorija ali trgovina.
 */
export const seoRedirects: Array<{
  source: string;
  destination: string;
  permanent: boolean;
}> = [
  {
    source: "/product/cistilna-maska-za-obraz-za-vse-tipe-koze",
    destination: "/product-category/lajsanje-bolecin",
    permanent: true,
  },
  {
    source: "/product/cistilna-maska-za-obraz-za-vse-tipe-koze/",
    destination: "/product-category/lajsanje-bolecin",
    permanent: true,
  },
  {
    source: "/product/vaza-aria",
    destination: "/trgovina",
    permanent: true,
  },
  {
    source: "/product/vaza-aria/",
    destination: "/trgovina",
    permanent: true,
  },
  {
    source: "/product/nano-zobna-scetka",
    destination: "/trgovina",
    permanent: true,
  },
  {
    source: "/product/nano-zobna-scetka/",
    destination: "/trgovina",
    permanent: true,
  },
  {
    source: "/moj-racun",
    destination: "/trgovina",
    permanent: true,
  },
  {
    source: "/moj-racun/",
    destination: "/trgovina/",
    permanent: true,
  },
  {
    source: "/moj-racun/narocila",
    destination: "/trgovina",
    permanent: true,
  },
  {
    source: "/moj-racun/narocila/",
    destination: "/trgovina/",
    permanent: true,
  },
  {
    source: "/primerjava",
    destination: "/trgovina",
    permanent: true,
  },
  {
    source: "/primerjava/",
    destination: "/trgovina/",
    permanent: true,
  },
];
