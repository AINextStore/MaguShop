import { sanitizeHtml } from "@/lib/security/sanitize-html";
import type { WCProduct, Product } from "./types";

export function isPublishedWCProduct(product: WCProduct): boolean {
  return product.status === undefined || product.status === "publish";
}

export function isWooCommerceConfigured(): boolean {
  return Boolean(
    process.env.WC_STORE_URL &&
      process.env.WC_CONSUMER_KEY &&
      process.env.WC_CONSUMER_SECRET &&
      !process.env.WC_CONSUMER_KEY.startsWith("ck_xxx"),
  );
}

/** Bakreni prstani so v WooCommerceu mestoma opisani kot srebro ali zapestnica. */
function alignCopperRingCopy(product: Product): Product {
  const hay = `${product.slug} ${product.name}`.toLowerCase();
  if (!hay.includes("prstan") || !/bakren|baker/.test(hay)) return product;

  const shortIsSilver = /srebrn/i.test(product.shortDescription);
  const descriptionConflicts =
    /srebrn/i.test(product.description) || /zapestnic/i.test(product.description);

  if (!shortIsSilver && !descriptionConflicts) return product;

  return {
    ...product,
    shortDescription: shortIsSilver
      ? "Bakren magnetni prstan, nastavljiva velikost."
      : product.shortDescription,
    description: descriptionConflicts
      ? "<p>Bakren magnetni prstan z vgrajenimi magneti in nastavljivim obsegom. Namenjen je vsakodnevnemu nošenju na prstu.</p>"
      : product.description,
  };
}

export function mapWCProduct(p: WCProduct): Product {
  const price = parseFloat(p.price) || 0;
  const regularPrice = parseFloat(p.regular_price) || price;
  const salePrice = parseFloat(p.sale_price) || price;

  return alignCopperRingCopy({
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: sanitizeHtml(p.description),
    shortDescription: sanitizeHtml(p.short_description),
    sku: p.sku,
    price,
    regularPrice,
    salePrice,
    onSale: p.on_sale,
    averageRating: parseFloat(p.average_rating) || 0,
    ratingCount: p.rating_count,
    images: p.images,
    categories: p.categories,
    inStock: p.stock_status === "instock",
    stockQuantity:
      p.manage_stock && typeof p.stock_quantity === "number"
        ? p.stock_quantity
        : null,
  });
}
