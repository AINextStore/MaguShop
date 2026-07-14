import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";

const HERO_PRODUCT_SLUG = "gel-kapa-za-migreno";
const HERO_IMAGE =
  "https://magushop.si/wp-content/uploads/2022/12/Gel-kapa-za-migreno__.jpg";

const trustPoints = [
  "Pošiljanje v 1–2 dneh",
  "30 dni za vračilo",
  "Varno plačilo",
  "Slovensko podjetje",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--brand-100)_60%,transparent),transparent_55%)]"
        aria-hidden
      />

      <Container className="relative py-14 sm:py-20 md:py-24 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="section-label text-brand-500">
              Specialist za lajšanje bolečin
            </p>

            <h1 className="section-title mt-3 text-brand-900">
              Rešitve za lajšanje{" "}
              <span className="text-gradient">vsakodnevnih bolečin</span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              Preizkušeni izdelki za migrene, mišične bolečine, sklepe in
              sprostitev – pomagajte svojemu telesu počutiti se bolje.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/#problem-categories" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto">
                  Najdi svojo rešitev
                </Button>
              </Link>
              <Link href="/trgovina/" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Oglej si izdelke
                </Button>
              </Link>
            </div>

            <div className="mt-8 border-t border-stone-200/70 pt-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <StarRating rating={Number(siteConfig.stats.rating)} size={13} />
                <span className="font-semibold text-brand-800">
                  {siteConfig.stats.rating}
                </span>
                <span className="text-brand-400">
                  · {siteConfig.stats.customers} kupcev
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-brand-400">
                {trustPoints.join("  ·  ")}
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm sm:max-w-md">
            <Link
              href={`/product/${HERO_PRODUCT_SLUG}/`}
              className="group block overflow-hidden rounded-[1.75rem] bg-stone-50 p-2.5 ring-1 ring-stone-200/80 transition-transform duration-300 hover:scale-[1.01] sm:rounded-[2rem] sm:p-3"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-gradient-to-b from-white to-brand-50/40 sm:aspect-square sm:rounded-[1.35rem]">
                <Image
                  src={HERO_IMAGE}
                  alt="Gel kapa za migreno – Magu Shop"
                  fill
                  priority
                  className="object-contain p-6 transition-transform duration-500 group-hover:scale-[1.02] sm:p-8"
                  sizes="(max-width: 1024px) 90vw, 448px"
                />

                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/60 bg-white/95 px-4 py-3.5 shadow-lg backdrop-blur-sm sm:inset-x-4 sm:bottom-4 sm:rounded-2xl sm:px-5 sm:py-4">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-brand-400">
                    Priljubljena rešitev
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-brand-900 sm:text-base">
                    Gel kapa za migreno
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-ink-muted sm:text-sm">
                    Pomaga pri lajšanju glavobola z naravno hladno terapijo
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
