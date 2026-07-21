import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import type { IconName } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "O nas | Magu Shop",
  description:
    "Magu Shop – specializirana trgovina za naravno lajšanje bolečin. Naša zgodba, poslanstvo in zaveza k kakovosti.",
  path: "/o-nas/",
});

const values: Array<{ icon: IconName; title: string; text: string }> = [
  {
    icon: "leaf",
    title: "Naravne rešitve",
    text: "Verjamemo v metode brez zdravil, ki lajšajo bolečine na varen način.",
  },
  {
    icon: "check",
    title: "Preverjena kakovost",
    text: "Vsak izdelek skrbno izberemo in preizkusimo pred objavo v trgovini.",
  },
  {
    icon: "message",
    title: "Osebna podpora",
    text: "Naša ekipa vam pomaga pri izbiri prave rešitve za vaše potrebe.",
  },
  {
    icon: "truck",
    title: "Hitra dostava",
    text: "Pošiljamo v 1–2 delovnih dneh po vsej Sloveniji in EU.",
  },
];

const stats = [
  { value: siteConfig.stats.customers, label: "Zadovoljnih kupcev" },
  { value: siteConfig.stats.rating, label: "Povprečna ocena" },
  { value: siteConfig.stats.countries, label: "Držav dostave" },
];

export default function AboutPage() {
  return (
    <div className="premium-page min-h-screen">
      <Container className="py-12 md:py-20">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="section-label text-brand-400">Naša zgodba</p>
            <h1 className="section-title mt-3 text-brand-900 md:text-5xl">
              Pomagamo vam živeti brez bolečin
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-brand-600">
              Magu Shop se je razvil iz preprostega cilja: ponuditi učinkovite,
              dostopne rešitve za vsakodnevne bolečine. Danes smo specializirana
              nišna trgovina za lajšanje migren, bolečin v vratu in sklepih.
            </p>
            <p className="mt-4 leading-relaxed text-brand-600">
              Zaupajo nam že več kot {siteConfig.stats.customers} kupcev po
              Evropi. Naš fokus je en – kakovostni izdelki, ki res delujejo.
            </p>
            <Link href="/trgovina/" className="mt-8 inline-block">
              <Button size="lg">Razišči izdelke</Button>
            </Link>
          </div>

          <div className="card-premium relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
            <Image
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80"
              alt="Magu Shop – naravno lajšanje bolečin"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="mt-20 grid gap-5 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="card-premium rounded-2xl p-7 text-center">
              <p className="font-display text-3xl font-bold text-brand-800">
                {stat.value}
              </p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-brand-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <SectionHeader
            label="Vrednote"
            title="Naše vrednote"
            description="Načela, ki vodijo vsak korak – od izbire izdelkov do podpore strankam."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="card-premium rounded-2xl p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={v.icon} size={20} />
                </span>
                <h3 className="font-display mt-4 font-bold text-brand-900">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-500">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative card-premium mt-24 overflow-hidden rounded-[1.75rem] bg-brand-900 p-8 text-center text-white md:p-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(94,234,212,0.1),transparent_60%)]" aria-hidden />
          <h2 className="section-title text-white">
            Imate vprašanje?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-brand-200">
            Naša ekipa vam z veseljem pomaga pri izbiri pravega izdelka.
          </p>
          <Link href="/kontakt/" className="mt-8 inline-block">
            <Button
              size="lg"
              variant="secondary"
              className="border-white/20 bg-white text-brand-900 hover:bg-brand-50"
            >
              Kontaktirajte nas
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
