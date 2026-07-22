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
    <div className="premium-page min-h-screen">
      <Container className="py-10 md:py-16">
        <Breadcrumbs
          items={[
            { label: "Domov", href: "/" },
            { label: "Trgovina", href: "/trgovina/" },
            { label: category.name },
          ]}
          className="mb-6"
        />

        <header className="relative overflow-hidden rounded-[1.75rem] border border-stone-200/60 bg-gradient-to-br from-white via-surface to-sage-50/50 p-6 md:p-10">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-copper-200/20 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-brand-200/25 blur-3xl"
            aria-hidden
          />
          <div className="relative max-w-2xl">
            <p className="section-label text-copper-500">Kategorija</p>
            <h1 className="section-title mt-2 text-brand-900">{category.name}</h1>
            {category.description && (
              <p className="mt-3 text-base leading-relaxed text-ink-muted md:text-lg">
                {category.description}
              </p>
            )}
            <p className="mt-4 text-sm font-medium text-brand-600">
              {category.count}{" "}
              {category.count === 1 ? "izdelek" : "izdelkov"} v kategoriji
            </p>
          </div>
        </header>

        <CategoryCatalog
          category={category}
          products={products}
          categories={categories}
        />
      </Container>
    </div>
  );
}
