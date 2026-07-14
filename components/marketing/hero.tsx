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
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-surface to-brand-50/30">
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-brand-100/40 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sage-100/50 blur-3xl"
        aria-hidden
      />

      <Container className="relative py-20 md:py-28 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="max-w-xl animate-fade-in">
            <p className="section-label text-brand-500">
              Specialist za lajšanje bolečin · {siteConfig.stats.customers} kupcev
            </p>

            <h1 className="section-title mt-4 text-brand-900">
              Rešitve za lajšanje{" "}
              <span className="text-gradient">vsakodnevnih bolečin</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Preizkušeni izdelki za migrene, mišične bolečine, sklepe in
              sprostitev – pomagajte svojemu telesu počutiti se bolje.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/#problem-categories">
                <Button size="lg">Najdi svojo rešitev</Button>
              </Link>
              <Link href="/trgovina/">
                <Button variant="outline" size="lg">
                  Oglej si izdelke
                </Button>
              </Link>
            </div>

            <p className="mt-8 max-w-md text-sm leading-relaxed text-brand-400">
              Skrbno izbrani pripomočki za ljudi, ki iščejo naravno olajšanje –
              brez agresivnih obljub, z jasno usmerjenostjo v reševanje vaših težav.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md animate-scale-in">
            <Link
              href={`/product/${HERO_PRODUCT_SLUG}/`}
              className="group block overflow-hidden rounded-[2rem] bg-white p-3 shadow-[0_24px_64px_color-mix(in_srgb,var(--brand-950)_8%,transparent)] ring-1 ring-stone-200/80 transition-transform duration-300 hover:scale-[1.01]"
            >
              <div className="relative aspect-square overflow-hidden rounded-[1.35rem] bg-gradient-to-b from-stone-50 to-brand-50/50">
                <Image
                  src={HERO_IMAGE}
                  alt="Gel kapa za migreno – Magu Shop"
                  fill
                  priority
                  className="object-contain p-8 transition-transform duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 448px"
                />

                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/60 bg-white/95 px-5 py-4 shadow-lg backdrop-blur-sm">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-brand-400">
                    Priljubljena rešitev
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-brand-900">
                    Gel kapa za migreno
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">
                    Pomaga pri lajšanju glavobola z naravno hladno terapijo
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <span className="font-semibold text-copper-500">★</span>
                    <span className="font-semibold text-brand-800">
                      {siteConfig.stats.rating}
                    </span>
                    <span className="text-brand-400">· Preizkušeno s strani kupcev</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
