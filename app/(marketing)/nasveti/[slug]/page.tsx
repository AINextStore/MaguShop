import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import {
  getAllGuides,
  getGuideBySlug,
} from "@/content/guides/articles";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/schema";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return buildPageMetadata({
    title: `${guide.title} | Magu Shop`,
    description: guide.description,
    path: `/nasveti/${guide.slug}/`,
  });
}

export default async function GuideArticlePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const path = `/nasveti/${guide.slug}/`;
  const articleSchema = articleJsonLd({
    title: guide.title,
    description: guide.description,
    path,
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
  });
  const breadcrumbSchema = breadcrumbJsonLd([
    { name: "Domov", url: `${siteConfig.url}/` },
    { name: "Nasveti", url: `${siteConfig.url}/nasveti/` },
    { name: guide.title, url: `${siteConfig.url}${path}` },
  ]);
  const faqSchema = faqJsonLd([
    {
      question: guide.title,
      answer: guide.directAnswer,
    },
  ]);

  return (
    <article className="premium-page min-h-screen">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      <Container className="py-12 md:py-16">
        <p className="text-sm text-[var(--color-text-secondary)]">
          <Link href="/nasveti/" className="text-[var(--color-accent)]">
            Nasveti
          </Link>
          <span aria-hidden> / </span>
          <span>{guide.title}</span>
        </p>

        <header className="mt-6 max-w-3xl">
          <p className="section-label text-[var(--color-accent)]">Vodnik</p>
          <h1 className="section-title mt-2 text-[var(--color-text-primary)]">
            {guide.title}
          </h1>
          <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
            {new Date(guide.datePublished).toLocaleDateString("sl-SI")} ·{" "}
            {guide.readingMinutes} min branja
          </p>
        </header>

        <div className="mt-10 max-w-3xl rounded-[18px] border-[0.5px] border-[var(--color-accent)]/25 bg-[var(--color-accent)]/5 p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
            Kratek odgovor
          </p>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-text-primary)] md:text-lg">
            {guide.directAnswer}
          </p>
        </div>

        <div className="prose-product mt-12 max-w-3xl space-y-10">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="mt-3 text-[var(--color-text-secondary)] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <aside className="mt-12 max-w-3xl rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 md:p-8">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
            Ključni poudarki
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-[var(--color-text-secondary)]">
            {guide.takeaways.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-[var(--color-accent)]" aria-hidden>
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>

        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-[var(--color-text-secondary)]">
          Vsebina je informativna in ne nadomešča individualnega zdravniškega
          nasveta. Izdelki Magu Shop so namenjeni vsakodnevnemu udobju, ne
          zdravljenju bolezni.
        </p>

        <Link
          href="/trgovina/"
          className="mt-8 inline-block text-sm font-semibold text-[var(--color-accent)]"
        >
          Razišči izdelke →
        </Link>
      </Container>
    </article>
  );
}
