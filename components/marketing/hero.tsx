import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { InlineIcon } from "@/components/ui/inline-icons";
import { siteConfig } from "@/config/site";

const HERO_PRODUCT_SLUG = "gel-kapa-za-migreno";
const HERO_IMAGE =
  "https://magushop.si/wp-content/uploads/2022/12/Gel-kapa-za-migreno__.jpg";

const trustPoints = [
  { icon: "truck" as const, text: "Pošljemo v 1–2 dneh" },
  { icon: "return" as const, text: "14-dnevno vračilo" },
  { icon: "shield" as const, text: "Slovensko podjetje" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-background)]">
      <Container className="relative py-16 md:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="section-label text-[var(--color-accent)]">
              Že {siteConfig.stats.customers} ljudi je našlo olajšanje
            </p>

            <h1 className="section-title mt-4 text-4xl md:text-5xl">
              Ko bolečina odide,{" "}
              <span className="text-[var(--color-accent)]">
                se življenje vrne
              </span>
            </h1>

            <p className="mt-6 text-base leading-[1.7] text-[var(--color-text-secondary)] md:text-lg">
              Poznamo tisti občutek: migrena, ki pokvari dan. Vrat, ki se ne
              sprosti. Zato v Magu Shopu izbiramo samo izdelke, ki jih ljudje
              resnično uporabljajo vsak dan – naravno, brez zdravil in z
              rezultati, ki jih začutite že prvi teden.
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

          <div className="relative mx-auto w-full max-w-md">
            <Link
              href={`/product/${HERO_PRODUCT_SLUG}/`}
              className="product-card block overflow-hidden transition-opacity hover:opacity-95"
            >
              <div className="product-image-soft relative aspect-square overflow-hidden bg-[var(--color-background-subtle)]">
                <Image
                  src={HERO_IMAGE}
                  alt="Gel kapa za migreno – Magu Shop"
                  fill
                  priority
                  className="object-contain px-0 pb-8 pt-0"
                  sizes="(max-width: 1024px) 100vw, 448px"
                />

                <div className="absolute left-4 top-4 z-10 rounded-[16px] border-[0.5px] border-[var(--color-border)] bg-white px-4 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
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

            <figure className="absolute -bottom-6 -left-2 max-w-[260px] rounded-[16px] border-[0.5px] border-[var(--color-border)] bg-white p-4 shadow-[0_4px_16px_rgba(0,0,0,0.08)] sm:-left-8">
              <div
                className="flex gap-0.5 text-[var(--color-accent)]"
                aria-hidden
              >
                {[...Array(5)].map((_, i) => (
                  <InlineIcon key={i} name="star" size={12} filled />
                ))}
              </div>
              <blockquote className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                &ldquo;Prva stvar, ki mi je po letih res pomagala pri
                migreni.&rdquo;
              </blockquote>
              <figcaption className="mt-2 text-[11px] font-semibold text-[var(--color-text-primary)]">
                — Tjaša P., preverjen nakup
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
