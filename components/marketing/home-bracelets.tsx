import Image from "next/image";
import Link from "next/link";
import { getBraceletWhyLabel, getBraceletWhyText } from "@/config/bracelets";
import { ProductCardCart } from "@/components/product/product-card-cart";
import { Container } from "@/components/ui/container";
import { formatPrice } from "@/lib/utils/format-price";
import type { Product } from "@/lib/woocommerce/types";

export function HomeBracelets({ bracelets }: { bracelets: Product[] }) {
  if (bracelets.length === 0) return null;

  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-background-subtle)]">
      <Container className="py-14 md:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="section-label text-[var(--color-accent)]">
              Ostale zapestnice
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--color-text-primary)] md:text-4xl">
              Vsaka ima svoj razlog.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
              Poleg glavne terapevtske zapestnice. Izberite po tem, kdaj jo
              nosite — ne po tem, kaj obljublja.
            </p>
          </div>
          <Link
            href="/zapestnice/"
            className="shrink-0 text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
          >
            Primerjaj vse →
          </Link>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bracelets.map((product) => {
            const image = product.images[0];
            const why = getBraceletWhyLabel(product.slug, product.name);
            const text = getBraceletWhyText(product.slug, product.name);
            return (
              <li key={product.id}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-white">
                  <Link
                    href={`/product/${product.slug}/`}
                    className="relative block aspect-square overflow-hidden bg-white"
                  >
                    {image ? (
                      <span className="absolute inset-0 origin-center scale-[1.72] transition-transform duration-500 group-hover:scale-[1.8]">
                        <Image
                          src={image.src}
                          alt={image.alt || product.name}
                          fill
                          className="object-cover object-center"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                      </span>
                    ) : null}
                  </Link>
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                      {why}
                    </p>
                    <Link href={`/product/${product.slug}/`}>
                      <h3 className="mt-2 text-lg font-bold leading-snug tracking-[-0.02em] text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]">
                        {product.name.replace(/\s+MAGU$/i, "")}
                      </h3>
                    </Link>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {text}
                    </p>
                    <div className="mt-auto flex flex-col gap-3 pt-4">
                      <p className="text-sm font-bold text-[var(--color-text-primary)]">
                        {formatPrice(product.price)}
                      </p>
                      <ProductCardCart
                        productId={product.id}
                        productName={product.name}
                        inStock={product.inStock}
                        compact
                        product={{
                          id: product.id,
                          name: product.name,
                          slug: product.slug,
                          price: product.price,
                          regularPrice: product.regularPrice,
                          image: image?.src ?? "",
                        }}
                      />
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
