import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GuideArticleView } from "@/components/guides/guide-article-view";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import {
  getAllGuides,
  getGuideBySlug,
  getRelatedGuides,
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

  const related = getRelatedGuides(slug, 3);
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
    <article className="premium-page min-h-screen bg-[var(--color-background)]">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <Container className="py-10 md:py-14">
        <GuideArticleView guide={guide} related={related} />
      </Container>
    </article>
  );
}
