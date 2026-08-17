import Image from "next/image";
import Link from "next/link";
import { getBraceletWhyLabel } from "@/config/bracelets";
import { formatPrice } from "@/lib/utils/format-price";
import type { Product } from "@/lib/woocommerce/types";

interface OtherBraceletsSectionProps {
  bracelets: Product[];
}

export function OtherBraceletsSection({ bracelets }: OtherBraceletsSectionProps) {
  if (bracelets.length === 0) return null;

  return (
    <section
      className="mt-10 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-[#F5F6F3] px-4 py-8 sm:px-6 md:py-10"
      aria-labelledby="other-bracelets-title"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
            Ostale zapestnice
          </p>
          <h2
            id="other-bracelets-title"
            className="mt-2 text-xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)] md:text-2xl"
          >
            Katera zapestnica je prava zate?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
            Vsaka zapestnica ima drugačen material in namen. Kliknite na kartico
            za podrobnosti – brez dodajanja v košarico.
          </p>
        </div>
        <Link
          href="/zapestnice/"
          className="shrink-0 text-sm font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
        >
          Primerjaj vse →
        </Link>
      </div>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {bracelets.map((product) => {
          const image = product.images[0];
          const why = getBraceletWhyLabel(product.slug, product.name);
          return (
            <li key={product.id}>
              <Link
                href={`/product/${product.slug}/`}
                className="group flex h-full flex-col overflow-hidden rounded-[16px] border-[0.5px] border-[var(--color-border)] bg-white transition-[border-color,box-shadow] duration-200 hover:border-[color-mix(in_srgb,var(--color-accent)_35%,var(--color-border))] hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
              >
                <div className="relative aspect-square overflow-hidden bg-[var(--color-background-subtle)]">
                  {image ? (
                    <Image
                      src={image.src}
                      alt={image.alt || product.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 240px"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-accent)]">
                    {why}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-sm font-semibold leading-snug text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]">
                    {product.name.replace(/\s+MAGU$/i, "")}
                  </p>
                  <p className="mt-auto pt-3 text-sm font-bold text-[var(--color-accent)]">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
