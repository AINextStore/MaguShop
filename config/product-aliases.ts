/** WC slug → kanonični URL slug (za SEO in povezave) */
export const productCanonicalSlugs: Record<string, string> = {
  "super-gel-kapa-za-migreno": "gel-kapa-za-migreno",
};

/** Kanonični slug → dejanski WC slug (za API poizvedbe) */
export const productSlugAliases: Record<string, string> = Object.fromEntries(
  Object.entries(productCanonicalSlugs).map(([wc, canonical]) => [
    canonical,
    wc,
  ]),
);

export function resolveProductFetchSlug(slug: string): string {
  return productSlugAliases[slug] ?? slug;
}

export function applyCanonicalProductSlug<T extends { slug: string }>(
  product: T,
): T {
  const canonical = productCanonicalSlugs[product.slug];
  return canonical ? { ...product, slug: canonical } : product;
}

export function getAllProductPathSlugs(wcSlugs: string[]): string[] {
  const slugs = new Set(wcSlugs.map((slug) => applyCanonicalProductSlug({ slug }).slug));
  return [...slugs];
}
