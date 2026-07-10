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
    <section className="relative overflow-hidden mesh-gradient">
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-accent/12 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-copper-300/15 blur-3xl" aria-hidden />

      <Container className="relative py-20 md:py-28 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="max-w-xl animate-fade-in">
            <p className="section-label text-copper-500">
              Premium wellness · {siteConfig.stats.customers} kupcev
            </p>

            <h1 className="section-title mt-4 text-brand-900">
              Olajšanje bolečin,{" "}
              <span className="text-gradient">naravno</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-brand-500">
              {siteConfig.description} Brez zdravil, z dokazanimi rezultati in
              hitro dostavo po Sloveniji.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/trgovina/">
                <Button size="lg">Razišči izdelke</Button>
              </Link>
              <Link href="/#body-map">
                <Button variant="outline" size="lg">
                  Izberi del telesa
                </Button>
              </Link>
            </div>

            <div className="divider-gold mt-10 w-24" />

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-brand-400">
              <span className="flex items-center gap-2">
                <StarIcon />
                <span>
                  <strong className="font-semibold text-brand-700">
                    {siteConfig.stats.rating}
                  </strong>{" "}
                  ocena
                </span>
              </span>
              <span>Brezplačna dostava nad 50 €</span>
              <span>14-dnevna garancija</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md animate-scale-in">
            <Link
              href={`/product/${HERO_PRODUCT_SLUG}/`}
              className="card-premium block overflow-hidden rounded-[2rem] p-3 transition-transform duration-300 hover:scale-[1.01]"
            >
              <div className="relative aspect-square overflow-hidden rounded-[1.35rem] bg-brand-100">
                <Image
                  src={HERO_IMAGE}
                  alt="Gel kapa za migreno – Magu Shop"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 448px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/50 via-transparent to-transparent" />

                <div className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] rounded-xl border border-white/40 bg-white/92 px-4 py-3 shadow-lg backdrop-blur-sm sm:left-4 sm:top-4">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-copper-600">
                    Najbolj prodajano
                  </p>
                  <p className="mt-0.5 truncate font-display text-sm font-bold text-brand-900">
                    Gel kapa za migreno
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-brand-700">19,99 €</p>
                </div>

                <div className="absolute bottom-3 right-3 rounded-xl border border-white/40 bg-white/92 px-4 py-3 shadow-lg backdrop-blur-sm sm:bottom-4 sm:right-4">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-copper-600">
                    Ocena kupcev
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-brand-900">
                    {siteConfig.stats.rating}
                    <span className="text-copper-500"> ★</span>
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

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-copper-500" aria-hidden>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
