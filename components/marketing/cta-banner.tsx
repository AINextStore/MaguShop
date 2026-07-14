import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const trustItems = [
  { icon: "⭐", label: "Ocena kupcev 4.8" },
  { icon: "🚚", label: "Hitra dostava" },
  { icon: "↩️", label: "30 dni za vračilo" },
  { icon: "🔒", label: "Varno plačilo" },
  { icon: "🇸🇮", label: "Slovensko podjetje" },
];

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-900 via-brand-950 to-midnight pb-20 pt-20 text-white md:pb-24 md:pt-28">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_55%)]"
        aria-hidden
      />

      <Container className="relative text-center">
        <p className="section-label text-brand-300/80">Vaša rešitev je blizu</p>
        <h2 className="section-title mx-auto mt-3 max-w-2xl text-white">
          Poiščite rešitev za svojo bolečino
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-white/65">
          Ne prodajamo le izdelkov – pomagamo vam najti pravo rešitev za vaše
          telesne težave. Začnite z izbiro področja ali brskajte po celotni ponudbi.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/trgovina/">
            <Button size="lg" variant="warm" className="shadow-copper-900/30">
              Ogled izdelkov
            </Button>
          </Link>
          <Link href="/#problem-categories">
            <Button
              size="lg"
              variant="outline"
              className="border-white/25 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              Najdi svojo rešitev
            </Button>
          </Link>
        </div>

        <div className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {trustItems.map((item) => (
            <span
              key={item.label}
              className="flex items-center gap-2 text-sm text-white/55"
            >
              <span aria-hidden>{item.icon}</span>
              {item.label}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
