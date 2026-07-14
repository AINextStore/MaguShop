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
    <>
      <section className="premium-page-dark relative overflow-hidden pb-28 pt-12 md:pb-36 md:pt-16">
        <div
          className="pointer-events-none absolute -right-32 -top-20 h-80 w-80 rounded-full bg-sage-300/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-copper-400/10 blur-3xl"
          aria-hidden
        />

        <Container className="relative">
          <Breadcrumbs
            items={[
              { label: "Domov", href: "/" },
              { label: "Trgovina", href: "/trgovina/" },
              { label: category.name },
            ]}
            className="mb-8 [&_a]:text-brand-300 [&_span]:text-brand-400"
          />

          <p className="section-label text-copper-300">Kategorija</p>
          <h1 className="section-title mt-3 max-w-3xl text-white">
            {category.name}
          </h1>
          {category.description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-200/90 md:text-lg">
              {category.description}
            </p>
          )}
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-copper-300">
            {category.count}{" "}
            {category.count === 1 ? "izdelek" : "izdelkov"}
          </p>
        </Container>
      </section>

      <div className="premium-page -mt-20 pb-20 md:-mt-24 md:pb-28">
        <Container className="relative z-10">
          <div className="shop-panel rounded-[2rem] p-5 sm:p-7 md:p-9 lg:p-10">
            <CategoryCatalog
              category={category}
              products={products}
              categories={categories}
            />
          </div>
        </Container>
      </div>
    </>
  );
}
