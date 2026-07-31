import Link from "next/link";
import { Container } from "@/components/ui/container";
import { getAllGuides } from "@/content/guides/articles";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { siteConfig } from "@/config/site";

export const metadata = buildPageMetadata({
  title: "Nasveti in vodniki | Magu Shop",
  description:
    "Praktični vodniki za naravno lajšanje bolečin: migrena, hladna in toplotna terapija, magnetna podpora in več.",
  path: "/nasveti/",
});

export default function GuidesIndexPage() {
  const guides = getAllGuides();
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Domov", url: `${siteConfig.url}/` },
    { name: "Nasveti", url: `${siteConfig.url}/nasveti/` },
  ]);

  return (
    <div className="premium-page min-h-screen">
      <JsonLd data={breadcrumbs} />
      <Container className="py-12 md:py-16">
        <header className="max-w-2xl">
          <p className="section-label text-[var(--color-accent)]">Vodniki</p>
          <h1 className="section-title mt-2 text-[var(--color-text-primary)]">
            Nasveti za lajšanje bolečin
          </h1>
          <p className="mt-3 text-[var(--color-text-secondary)]">
            Kratki, jasni odgovori – nato razširjena razlaga. Namenjeni
            informiranju, ne kot nadomestilo za zdravniški nasvet.
          </p>
        </header>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/nasveti/${guide.slug}/`}
                className="flex h-full flex-col rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 transition-colors hover:border-[var(--color-accent)]/40"
              >
                <p className="text-xs font-medium text-[var(--color-text-secondary)]">
                  {guide.readingMinutes} min branja
                </p>
                <h2 className="mt-3 text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                  {guide.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {guide.directAnswer}
                </p>
                <span className="mt-5 text-sm font-semibold text-[var(--color-accent)]">
                  Preberi →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
