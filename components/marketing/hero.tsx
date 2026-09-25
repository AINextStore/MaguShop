import Image from "next/image";
import Link from "next/link";
import { MaguLogo } from "@/components/brand/magu-logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { InlineIcon } from "@/components/ui/inline-icons";
import { ProductGrid } from "@/components/product/product-grid";
import { PRIMARY_BRACELET_SLUG } from "@/config/bracelets";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/utils/format-price";
import type { Product } from "@/lib/woocommerce/types";

const FALLBACK_FEATURED = {
  slug: PRIMARY_BRACELET_SLUG,
  name: "Terapevtska zapestnica z energijo",
  price: 19.99,
  image:
    "https://magushop.si/wp-content/uploads/2022/05/Terapevska-zapestnica-z-energijo-1.webp",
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
            <MaguLogo href={null} className="[&_img]:h-7 [&_img]:w-auto" />

            <h1 className="mt-5 text-[2.4rem] font-bold leading-[1.05] tracking-[-0.03em] text-[var(--color-text-primary)] md:text-5xl lg:text-[3.35rem]">
              Zapestnica za vsak dan.
              <br />
              <span className="text-[var(--color-accent)]">
                {formatPrice(featured?.price ?? FALLBACK_FEATURED.price)}
              </span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-[1.7] text-[var(--color-text-secondary)] md:text-lg">
              Pet modelov, ena izbira. {heroName} je pripravljena za naročilo —
              dostava v 1–2 dneh, 14 dni časa, da jo preizkusite.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={`/product/${heroSlug}/`}>
                <Button size="lg" className="w-full sm:w-auto">
                  Kupi zdaj
                </Button>
              </Link>
              <Link href="/zapestnice/">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Primerjaj zapestnice
                </Button>
              </Link>
            </div>

            <p className="mt-8 max-w-sm text-sm leading-relaxed text-[var(--color-text-secondary)]">
              <span className="mr-2 inline-flex align-middle text-[var(--color-accent)]" aria-hidden>
                {[...Array(5)].map((_, i) => (
                  <InlineIcon key={i} name="star" size={11} filled />
                ))}
              </span>
              &ldquo;Zapestnico nosim vsak dan – pri računalniku mi res olajša
              občutek v zapestju.&rdquo;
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

      {/* ── Product rail (same cards as homepage spotlight) ── */}
      {rail.length > 0 && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-background-subtle)]">
          <Container className="py-10 md:py-12">
            <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-label text-[var(--color-accent)]">
                  Izstopajoči izdelki
                </p>
                <h2 className="section-title mt-3 text-2xl md:text-3xl">
                  Terapevtske zapestnice &amp; več
                </h2>
              </div>
              <Link
                href="/zapestnice/"
                className="shrink-0 text-sm font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
              >
                Vse zapestnice →
              </Link>
            </div>

            <ProductGrid products={rail} size="compact" />
          </Container>
        </div>
      )}
    </section>
  );
}
