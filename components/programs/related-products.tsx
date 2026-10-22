import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils/format-price";
import type { Product } from "@/lib/woocommerce/types";

export function RelatedProgramProducts({
  label,
  products,
}: {
  label: string;
  products: Product[];
}) {
  if (products.length === 0) return null;

  return (
    <section className="mt-14">
      <h2 className="text-lg font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
        {label}
      </h2>
      <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {products.map((product) => {
          const image = product.images[0];
          return (
            <li key={product.id}>
              <Link
                href={`/product/${product.slug}/`}
                className="block overflow-hidden rounded-[20px] border border-[var(--color-border)] bg-white"
              >
                <span className="relative block aspect-square bg-[var(--color-background-subtle)]">
                  {image?.src ? (
                    <Image
                      src={image.src}
                      alt={image.alt || product.name}
                      fill
                      className="object-contain"
                      sizes="(max-width: 640px) 100vw, 240px"
                    />
                  ) : null}
                </span>
                <span className="block px-4 py-4">
                  <span className="block text-sm font-semibold text-[var(--color-text-primary)]">
                    {product.name}
                  </span>
                  <span className="mt-1 block text-sm font-bold text-[var(--color-accent)]">
                    {formatPrice(product.price)}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
