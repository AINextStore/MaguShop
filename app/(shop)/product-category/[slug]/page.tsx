import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CategoryCatalog } from "@/components/shop/category-catalog";
import { Container } from "@/components/ui/container";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  getCategories,
  getCategoryBySlug,
  getProductsByCategory,
} from "@/lib/woocommerce/products";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 3600;

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return {};

  return buildPageMetadata({
    title: `${category.name} | Magu Shop`,
    description:
      category.description ||
      `Izdelki v kategoriji ${category.name} – Magu Shop`,
    path: `/product-category/${slug}/`,
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const [category, categories] = await Promise.all([
    getCategoryBySlug(slug),
    getCategories(),
  ]);

  if (!category) {
    notFound();
  }

  const products = await getProductsByCategory(slug);

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <Container className="py-12 md:py-16">
        <Breadcrumbs
          items={[
            { label: "Domov", href: "/" },
            { label: "Trgovina", href: "/trgovina/" },
            { label: category.name },
          ]}
          className="mb-8"
        />

        <header className="max-w-2xl">
          <p className="section-label text-[var(--color-accent)]">Kategorija</p>
          <h1 className="section-title mt-3">{category.name}</h1>
          {category.description && (
            <p className="mt-4 text-base leading-[1.6] text-[var(--color-text-secondary)] md:text-lg">
              {category.description}
            </p>
          )}
          <p className="mt-4 text-sm font-semibold text-[var(--color-accent)]">
            {category.count}{" "}
            {category.count === 1 ? "izdelek" : "izdelkov"} v kategoriji
          </p>
        </header>

        <div className="mt-12">
          <CategoryCatalog
            category={category}
            products={products}
            categories={categories}
          />
        </div>
      </Container>
    </div>
  );
}
