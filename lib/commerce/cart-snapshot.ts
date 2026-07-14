import type { CartProductSnapshot, Product } from "@/lib/woocommerce/types";

export function productToCartSnapshot(product: Product): CartProductSnapshot {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    price: product.price,
    regularPrice: product.regularPrice,
    image: product.images[0]?.src ?? "",
  };
}
