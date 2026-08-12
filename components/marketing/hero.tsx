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

const trustPoints = [
  { icon: "truck" as const, text: "Pošljemo v 1–2 dneh" },
  { icon: "return" as const, text: "14-dnevno vračilo" },
  { icon: "shield" as const, text: "Slovensko podjetje" },
];

interface HeroProps {
  featured?: Product | null;
  bracelets?: Product[];
}

export function Hero({ featured = null, bracelets = [] }: HeroProps) {
  const hero = featured
    ? {
        slug: featured.slug,
        name: featured.name,
        price: featured.price,
        image: featured.images[0]?.src ?? FALLBACK_FEATURED.image,
      }
    : FALLBACK_FEATURED;

  return (
    <section className="relative overflow-hidden bg-[var(--color-background)]">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 100% 20%, color-mix(in srgb, var(--color-accent) 8%, transparent), transparent 70%), radial-gradient(ellipse 40% 50% at 0% 80%, color-mix(in srgb, var(--color-accent) 5%, transparent), transparent 65%)",
        }}
      />

      <Container className="relative py-14 md:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">
          <div className="max-w-xl">
            <p className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)] md:text-xs">
              {siteConfig.name}
            </p>

            <p className="mt-4 text-sm font-medium text-[var(--color-text-secondary)]">
              Že {siteConfig.stats.customers} ljudi je našlo olajšanje
            </p>

            <h1 className="section-title mt-3 text-[2.35rem] leading-[1.08] md:text-5xl lg:text-[3.25rem]">
              Ko bolečina odide,{" "}
              <span className="text-[var(--color-accent)]">
                se življenje vrne
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-[1.7] text-[var(--color-text-secondary)] md:text-lg">
              Naravne rešitve za migreno, vrat in sklepe – brez zdravil, z
              izdelki, ki jih ljudje resnično uporabljajo vsak dan.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/trgovina/">
                <Button size="lg" className="w-full sm:w-auto">
                  Najdi svojo rešitev
                </Button>
              </Link>
              <Link href="/#body-map">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Kje vas boli?
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-[var(--color-border)] pt-6">
              {trustPoints.map((point) => (
                <span
                  key={point.text}
                  className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)]"
                >
                  <InlineIcon
                    name={point.icon}
                    size={16}
                    className="text-[var(--color-accent)]"
                  />
                  {point.text}
                </span>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none">
            <div className="flex flex-col gap-3">
              <Link
                href={`/product/${hero.slug}/`}
                className="group relative block overflow-hidden rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-[var(--color-background-subtle)] transition-[border-color,transform] duration-300 hover:border-[color-mix(in_srgb,var(--color-accent)_35%,var(--color-border))]"
              >
                <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[4/3]">
                  <Image
                    src={hero.image}
                    alt={hero.name}
                    fill
                    priority
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 520px"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
                    aria-hidden
                  />
                  <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5 md:p-6">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/75">
                        Najbolj prodajano
                      </p>
                      <p className="mt-1 text-base font-semibold tracking-[-0.01em] text-white md:text-lg">
                        {hero.name}
                      </p>
                    </div>
                    <p className="shrink-0 text-base font-bold text-white md:text-lg">
                      {formatPrice(hero.price)}
                    </p>
                  </div>
                </div>
              </Link>

              {bracelets.length > 0 && (
                <div>
                  <div className="mb-2.5 flex items-baseline justify-between gap-3 px-0.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
                      Magnetne zapestnice
                    </p>
                    <Link
                      href="/trgovina/"
                      className="text-[11px] font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
                    >
                      Vse →
                    </Link>
                  </div>

                  <ul className="flex gap-2.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {bracelets.map((product) => {
                      const image = product.images[0];
                      const tileWidth =
                        bracelets.length === 1
                          ? "w-full"
                          : bracelets.length === 2
                            ? "w-[calc(50%-5px)] shrink-0"
                            : "w-[calc(33.333%-7px)] min-w-[7.5rem] shrink-0";
                      return (
                        <li key={product.id} className={tileWidth}>
                          <Link
                            href={`/product/${product.slug}/`}
                            className="group flex h-full flex-col overflow-hidden rounded-[14px] border-[0.5px] border-[var(--color-border)] bg-white transition-[border-color] duration-300 hover:border-[color-mix(in_srgb,var(--color-accent)_30%,var(--color-border))]"
                          >
                            <div className="relative aspect-square overflow-hidden bg-[var(--color-background-subtle)]">
                              {image ? (
                                <Image
                                  src={image.src}
                                  alt={image.alt || product.name}
                                  fill
                                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                                  sizes="(max-width: 1024px) 33vw, 160px"
                                />
                              ) : null}
                            </div>
                            <div className="space-y-0.5 px-2.5 py-2.5">
                              <p className="truncate text-[11px] font-semibold leading-snug text-[var(--color-text-primary)] sm:text-xs">
                                {product.name.replace(/\s+MAGU$/i, "")}
                              </p>
                              <p className="text-[11px] font-bold text-[var(--color-accent)] sm:text-xs">
                                {formatPrice(product.price)}
                              </p>
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <figure className="flex items-start gap-3 rounded-[14px] border-[0.5px] border-[var(--color-border)] bg-white/80 px-4 py-3.5 backdrop-blur-sm">
                <div
                  className="mt-0.5 flex shrink-0 gap-0.5 text-[var(--color-accent)]"
                  aria-hidden
                >
                  {[...Array(5)].map((_, i) => (
                    <InlineIcon key={i} name="star" size={11} filled />
                  ))}
                </div>
                <div>
                  <blockquote className="text-xs leading-relaxed text-[var(--color-text-secondary)] md:text-[13px]">
                    &ldquo;Prva stvar, ki mi je po letih res pomagala pri
                    migreni.&rdquo;
                  </blockquote>
                  <figcaption className="mt-1 text-[11px] font-semibold text-[var(--color-text-primary)]">
                    Tjaša P. · preverjen nakup
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
