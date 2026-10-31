import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { JsonLd } from "@/components/seo/json-ld";
import { FREE_SHIPPING_THRESHOLD } from "@/config/shipping";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/utils/format-price";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/seo/schema";

export const metadata = buildPageMetadata({
  title: "O nas | Magu Shop",
  description:
    "Magu Shop – kako izbiramo in preizkušamo izdelke za naravno lajšanje bolečin, naše omejitve pri zdravstvenih trditvah ter kontakt.",
  path: "/o-nas/",
});

const values = [
  {
    title: "Naravne rešitve",
    text: "Verjamemo v metode brez zdravil, ki lahko pripomorejo k udobju – hladna in toplotna terapija, ergonomska in magnetna podpora.",
  },
  {
    title: "Preverjena kakovost",
    text: "Vsak izdelek najprej preizkusimo sami: udobje, enostavnost uporabe in ali bi ga priporočili bližnjemu.",
  },
  {
    title: "Osebna podpora",
    text: "Pišite ali pokličite v slovenščini – pomagamo pri izbiri izdelka za konkretno težavo.",
  },
  {
    title: "Hitra dostava",
    text: `Pošiljamo v 1–2 delovnih dneh po Sloveniji; brezplačna dostava nad ${formatPrice(FREE_SHIPPING_THRESHOLD)}.`,
  },
];

const expertise = [
  {
    title: "Kako izbiramo izdelke",
    text: "Začnemo z lastno bolečino (migrena, vrat, vsakodnevna napetost). Naročimo vzorce, zavržemo tisto, kar je nepraktično ali pretirano oglaševano, in obdržimo le izdelke, ki prestanejo tedne vsakodnevne uporabe.",
  },
  {
    title: "Kaj preizkušamo",
    text: "Ocenjujemo prileganje, material, navodila za uporabo, občutek pri kratkih in daljših sejah ter ali je rezultat dovolj jasen, da ga kupec lahko preveri v 14 dneh vračila.",
  },
  {
    title: "Zdravstvene trditve – jasne meje",
    text: "Ne trdimo, da izdelki zdravijo bolezni ali nadomeščajo zdravnika. Uporabljamo previden jezik (»lahko pripomore«, »lokalna podpora«). Pri hudih, nenadnih ali nevroloških simptomih svetujemo strokovno pomoč.",
  },
  {
    title: "Izvor in odgovornost",
    text: "Smo slovensko podjetje (Grega Jerič s.p.) z naslovom v Ljubljani. Za vprašanja o sestavinah, uporabi ali vračilih smo dosegljivi na info@magushop.si in 041 681 023.",
  },
];

const stats = [
  { value: siteConfig.stats.customers, label: "Zadovoljnih kupcev" },
  { value: siteConfig.stats.rating, label: "Povprečna ocena" },
  { value: siteConfig.stats.countries, label: "Držav dostave" },
];

export default function AboutPage() {
  const orgSchema = organizationJsonLd();
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Domov", url: `${siteConfig.url}/` },
    { name: "O nas", url: `${siteConfig.url}/o-nas/` },
  ]);

  return (
    <div className="premium-page min-h-screen">
      <JsonLd data={orgSchema} />
      <JsonLd data={breadcrumbs} />
      <Container className="py-12 md:py-20">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="section-label text-[var(--color-accent)]">Naša zgodba</p>
            <h1 className="section-title mt-3 text-[var(--color-text-primary)] md:text-5xl">
              Pomagamo vam živeti z manj bolečine
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-secondary)]">
              Magu Shop se je razvil iz preprostega cilja: ponuditi učinkovite,
              dostopne rešitve za vsakodnevne bolečine. Danes smo specializirana
              nišna trgovina za lajšanje migren, bolečin v vratu in sklepih – brez
              zdravil.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--color-text-secondary)]">
              Zaupa nam že več kot {siteConfig.stats.customers} kupcev. Naš
              kriterij ostaja enak: izdelek mora prestati naš test vsakdana, preden
              pride v trgovino.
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
            <div
              key={stat.label}
              className="card-premium rounded-2xl p-7 text-center"
            >
              <p className="font-display text-3xl font-bold text-[var(--color-text-primary)]">
                {stat.value}
              </p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-[var(--color-text-secondary)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <SectionHeader
            label="Strokovnost in zaupanje"
            title="Kako delamo – in česa ne obljubljamo"
            description="Jasni signali za kupce in iskalnike: testiranje, meje trditev in odgovornost podjetja."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {expertise.map((item) => (
              <div
                key={item.title}
                className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 md:p-7"
              >
                <h3 className="font-display text-lg font-bold text-[var(--color-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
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
                <h3 className="font-display font-bold text-[var(--color-text-primary)]">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative card-premium mt-24 overflow-hidden rounded-[1.75rem] bg-[var(--color-text-primary)] p-8 text-center text-white md:p-12">
          <h2 className="section-title text-white">Imate vprašanje?</h2>
          <p className="mx-auto mt-4 max-w-lg text-white/70">
            Vprašajte o uporabi, materialih ali izbiri izdelka – odgovorimo v
            slovenščini.
          </p>
          <Link href="/kontakt/" className="mt-8 inline-block">
            <Button
              size="lg"
              variant="secondary"
              className="border-white/20 bg-white text-[var(--color-text-primary)] hover:bg-white/90"
            >
              Kontaktirajte nas
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
