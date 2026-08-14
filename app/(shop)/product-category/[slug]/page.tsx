import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CategoryCatalog } from "@/components/shop/category-catalog";
import { Container } from "@/components/ui/container";
import { featuredCategories } from "@/config/featured-categories";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getCategories, getProducts } from "@/lib/woocommerce/products";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

/** Local slugs only — avoids WC API during path discovery (build timeouts). */
export function generateStaticParams() {
  return featuredCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const products = await getProducts();
  const categories = await getCategories(products);
  const category = categories.find((c) => c.slug === slug);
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
  const allProducts = await getProducts();
  const categories = await getCategories(allProducts);
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const products = allProducts.filter((p) =>
    p.categories.some((c) => c.slug === slug),
  );
  const liveCount = products.length;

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
            {liveCount} {liveCount === 1 ? "izdelek" : "izdelkov"} v kategoriji
          </p>
        </header>

        <div className="mt-12">
          <CategoryCatalog
            category={{ ...category, count: liveCount }}
            products={products}
            categories={categories}
          />
        </div>
      </Container>
    </div>
  );
}
