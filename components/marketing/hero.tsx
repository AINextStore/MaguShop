import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const HERO_PRODUCT_SLUG = "gel-kapa-za-migreno";
const HERO_IMAGE =
  "https://magushop.si/wp-content/uploads/2022/12/Gel-kapa-za-migreno__.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-background)]">
      <Container className="relative py-16 md:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="section-label text-[var(--color-accent)]">
              Premium wellness · {siteConfig.stats.customers} kupcev
            </p>

            <h1 className="section-title mt-4">
              Olajšanje bolečin,{" "}
              <span className="text-[var(--color-accent)]">naravno</span>
            </h1>

            <p className="mt-5 text-base leading-[1.6] text-[var(--color-text-secondary)] md:text-lg">
              {siteConfig.description} Brez zdravil, z dokazanimi rezultati in
              hitro dostavo po Sloveniji.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/trgovina/">
                <Button size="lg">Razišči izdelke</Button>
              </Link>
              <Link href="/#body-map">
                <Button variant="outline" size="lg">
                  Izberi del telesa
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--color-text-secondary)]">
              <span>
                <strong className="font-semibold text-[var(--color-text-primary)]">
                  {siteConfig.stats.rating}
                </strong>{" "}
                ocena
              </span>
              <span>Brezplačna dostava nad 50 €</span>
              <span>14-dnevna garancija</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <Link
              href={`/product/${HERO_PRODUCT_SLUG}/`}
              className="product-card block overflow-hidden transition-opacity hover:opacity-95"
            >
              <div className="relative aspect-square overflow-hidden bg-[var(--color-background-subtle)]">
                <Image
                  src={HERO_IMAGE}
                  alt="Gel kapa za migreno – Magu Shop"
                  fill
                  priority
                  className="object-contain p-8"
                  sizes="(max-width: 1024px) 100vw, 448px"
                />

                <div className="absolute left-4 top-4 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white px-4 py-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-secondary)]">
                    Najbolj prodajano
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">
                    Gel kapa za migreno
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[var(--color-accent)]">
                    19,99 €
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
