import Link from "next/link";
import { notFound } from "next/navigation";
import { ProgramRunner } from "@/components/programs/program-runner";
import { RelatedProgramProducts } from "@/components/programs/related-products";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { getProgram, programs, relatedProductsForProgram } from "@/lib/programs";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { siteConfig } from "@/config/site";
import { getCategories, getProducts } from "@/lib/woocommerce/products";

interface ProgramPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) return {};

  return buildPageMetadata({
    title: `${program.title} | MAGU programi`,
    description: program.summary,
    path: `/programi/${program.slug}/`,
  });
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();

  const products = await getProducts();
  const categories = await getCategories(products);
  const related = relatedProductsForProgram(program, categories, products);
  const categoryName = categories.find(
    (category) => category.slug === program.relatedCategorySlug,
  )?.name;

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Domov", url: `${siteConfig.url}/` },
    { name: "Programi", url: `${siteConfig.url}/programi/` },
    {
      name: program.title,
      url: `${siteConfig.url}/programi/${program.slug}/`,
    },
  ]);

  return (
    <div className="premium-page min-h-screen">
      <JsonLd data={breadcrumbs} />
      <Container className="py-12 md:py-16">
        <ProgramRunner program={program} />
        <RelatedProgramProducts
          label={program.relatedLabel ?? categoryName ?? ""}
          products={related}
        />
        <p className="mt-10">
          <Link
            href="/programi/"
            className="inline-flex h-12 items-center text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
          >
            Vsi programi
          </Link>
        </p>
      </Container>
    </div>
  );
}
