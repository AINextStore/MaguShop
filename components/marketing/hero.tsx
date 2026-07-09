import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=85";

export function Hero() {
  return (
    <section className="relative overflow-hidden mesh-gradient">
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-accent/12 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-copper-300/15 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage-200/20 blur-3xl" aria-hidden />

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

          <div className="relative mx-auto w-full max-w-lg animate-scale-in">
            <div className="card-premium relative overflow-hidden rounded-[2rem] p-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-brand-100">
                <Image
                  src={HERO_IMAGE}
                  alt="Naravno lajšanje bolečin"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 512px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 via-brand-900/10 to-transparent" />
              </div>

              <div className="absolute -left-3 top-10 glass rounded-2xl px-5 py-4 shadow-xl sm:-left-6">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-brand-400">
                  Najbolj prodajano
                </p>
                <p className="mt-1 font-display text-sm font-bold text-brand-900">
                  Gel kapa za migreno
                </p>
                <p className="mt-0.5 text-sm font-semibold text-brand-600">19,99 €</p>
              </div>

              <div className="absolute -right-2 bottom-20 glass rounded-2xl px-5 py-4 shadow-xl sm:-right-5">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-brand-400">
                  Ocena kupcev
                </p>
                <p className="mt-1 font-display text-lg font-bold text-brand-900">
                  {siteConfig.stats.rating}
                  <span className="text-accent-warm"> ★</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-accent-warm" aria-hidden>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
