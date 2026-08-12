import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { InlineIcon } from "@/components/ui/inline-icons";
import { siteConfig } from "@/config/site";
import type { Product } from "@/lib/woocommerce/types";
import { formatPrice } from "@/lib/utils/format-price";

const FALLBACK_FEATURED = {
  slug: "gel-kapa-za-migreno",
  name: "Gel kapa za migreno",
  price: 19.99,
  image:
    "https://magushop.si/wp-content/uploads/2022/12/Gel-kapa-za-migreno__.jpg",
};

interface HeroProps {
  featured?: Product | null;
  showcase?: Product[];
}

export function Hero({ featured = null, showcase = [] }: HeroProps) {
  const heroImage =
    featured?.images[0]?.src ?? FALLBACK_FEATURED.image;
  const heroSlug = featured?.slug ?? FALLBACK_FEATURED.slug;
  const heroName = featured?.name ?? FALLBACK_FEATURED.name;

  const rail =
    showcase.length > 0
      ? showcase
      : featured
        ? [featured]
        : [];

  return (
    <section className="relative overflow-hidden bg-[var(--color-background)]">
      {/* ── Emotional hero ── */}
      <div className="relative grid lg:min-h-[min(86vh,760px)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <div
          className="pointer-events-none absolute inset-0 lg:right-1/2"
          aria-hidden
          style={{
            background:
              "linear-gradient(165deg, color-mix(in srgb, var(--color-accent) 7%, #fff) 0%, #fff 42%, color-mix(in srgb, var(--color-background-subtle) 80%, #fff) 100%)",
          }}
        />

        <div className="relative flex flex-col justify-center px-4 py-14 sm:px-6 md:py-16 lg:px-8 lg:py-20 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <div className="mx-auto w-full max-w-xl lg:mx-0">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)] md:text-xs">
              {siteConfig.name}
            </p>

            <h1 className="mt-5 text-[2.4rem] font-bold leading-[1.05] tracking-[-0.03em] text-[var(--color-text-primary)] md:text-5xl lg:text-[3.35rem]">
              Ko bolečina odide,
              <br />
              <span className="text-[var(--color-accent)]">
                se življenje vrne
              </span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-[1.7] text-[var(--color-text-secondary)] md:text-lg">
              Naravno olajšanje za migreno, vrat in sklepe – brez zdravil, z
              izdelki, ki jih ljudje uporabljajo vsak dan.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/trgovina/">
                <Button size="lg" className="w-full sm:w-auto">
                  Najdi svojo rešitev
                </Button>
              </Link>
              <Link href="/#body-map">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Kje vas boli?
                </Button>
              </Link>
            </div>

            <p className="mt-8 max-w-sm text-sm leading-relaxed text-[var(--color-text-secondary)]">
              <span className="mr-2 inline-flex align-middle text-[var(--color-accent)]" aria-hidden>
                {[...Array(5)].map((_, i) => (
                  <InlineIcon key={i} name="star" size={11} filled />
                ))}
              </span>
              &ldquo;Prva stvar, ki mi je po letih res pomagala pri
              migreni.&rdquo;
              <span className="mt-1 block text-[11px] font-semibold text-[var(--color-text-primary)]">
                Tjaša P. · {siteConfig.stats.customers} zadovoljnih kupcev
              </span>
            </p>
          </div>
        </div>

        <Link
          href={`/product/${heroSlug}/`}
          className="group relative block min-h-[320px] overflow-hidden sm:min-h-[420px] lg:min-h-full"
          aria-label={`Ogled: ${heroName}`}
        >
          <Image
            src={heroImage}
            alt={heroName}
            fill
            priority
            className="object-cover object-[center_20%] transition-transform duration-[1.1s] ease-out group-hover:scale-[1.03]"
            sizes="(max-width: 1024px) 100vw, 54vw"
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-20 bg-gradient-to-r from-[var(--color-background)] to-transparent lg:block"
            aria-hidden
          />
        </Link>
      </div>

      {/* ── Product rail ── */}
      {rail.length > 0 && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-background)]">
          <Container className="py-8 md:py-10">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-secondary)]">
                  Izstopajoči izdelki
                </p>
                <p className="mt-1 text-lg font-semibold tracking-[-0.01em] text-[var(--color-text-primary)] md:text-xl">
                  Gel kapa &amp; magnetne zapestnice
                </p>
              </div>
              <Link
                href="/trgovina/"
                className="shrink-0 text-sm font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
              >
                Vsa trgovina →
              </Link>
            </div>

            <ul className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {rail.map((product, index) => {
                const image = product.images[0];
                return (
                  <li
                    key={product.id}
                    className={
                      index >= 4 ? "hidden xl:block" : index >= 3 ? "hidden lg:block" : ""
                    }
                  >
                    <Link
                      href={`/product/${product.slug}/`}
                      className="group block"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-[var(--color-background-subtle)]">
                        {image ? (
                          <Image
                            src={image.src}
                            alt={image.alt || product.name}
                            fill
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            sizes="(max-width: 640px) 50vw, (max-width: 1280px) 25vw, 200px"
                          />
                        ) : null}
                      </div>
                      <div className="mt-3">
                        <p className="truncate text-sm font-semibold tracking-[-0.01em] text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-accent)]">
                          {product.name.replace(/\s+MAGU$/i, "")}
                        </p>
                        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </div>
      )}
    </section>
  );
}
