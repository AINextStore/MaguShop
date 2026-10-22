import type { Program, ProgramCategoryRef, ProgramProductRef } from "./types";

/**
 * Shop categories already used in this project, when the program names a
 * category slug that is not a WooCommerce category here.
 * The related-product block does not use this map.
 */
const shopCategoryAliases: Record<string, string[]> = {
  "vrat-in-hrbet": ["vrat-in-ramena", "hrbet"],
};

export function programPath(slug: string): string {
  return `/programi/${slug}/`;
}

function isGelCap(product: ProgramProductRef): boolean {
  return product.slug.includes("gel-kapa");
}

function isBracelet(product: ProgramProductRef): boolean {
  return /zapestnic/i.test(`${product.slug} ${product.name}`);
}

function isPackage(product: ProgramProductRef): boolean {
  return /paket/i.test(`${product.slug} ${product.name}`);
}

function productCategorySlugs(product: ProgramProductRef): Set<string> {
  return new Set(product.categories.map((category) => category.slug));
}

function programMatchesProduct(program: Program, product: ProgramProductRef): boolean {
  const slug = program.relatedCategorySlug;
  if (!slug) return false;

  const categories = productCategorySlugs(product);
  if (categories.has(slug)) return true;

  const aliases = shopCategoryAliases[slug] ?? [];
  return aliases.some((alias) => categories.has(alias));
}

/** One program → that page. Several → the index. None → no link. */
export function programHrefForProduct(
  programs: Program[],
  product: ProgramProductRef,
): string | null {
  if (isGelCap(product)) {
    const cap = programs.find((program) => program.slug === "hlajenje-kape");
    return cap ? programPath(cap.slug) : null;
  }

  if (isBracelet(product)) {
    const matches = programs.filter(
      (program) => program.relatedCategorySlug === "zapestnice",
    );
    if (matches.length === 1) return programPath(matches[0].slug);
    if (matches.length > 1) return "/programi/";
  }

  const matches = programs.filter((program) =>
    programMatchesProduct(program, product),
  );
  if (matches.length === 1) return programPath(matches[0].slug);
  if (matches.length > 1) return "/programi/";
  return null;
}

export function relatedProductsForProgram<T extends ProgramProductRef>(
  program: Program,
  categories: ProgramCategoryRef[],
  products: T[],
): T[] {
  const slug = program.relatedCategorySlug;
  if (!slug) return [];

  const category = categories.find((item) => item.slug === slug);
  if (!category || category.count <= 0) return [];

  return products
    .filter(
      (product) =>
        !isPackage(product) &&
        product.categories.some((item) => item.slug === slug),
    )
    .slice(0, 3);
}
