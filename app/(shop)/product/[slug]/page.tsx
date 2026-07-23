import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductPurchasePanel } from "@/components/product/product-purchase-panel";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { buildProductMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/seo/schema";
import {
  getProductBySlug,
  getProductSlugs,
  getProducts,
} from "@/lib/woocommerce/products";
import { ProductGrid } from "@/components/product/product-grid";
import { RecentlyViewed } from "@/components/product/recently-viewed";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 1800;

export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  return buildProductMetadata(
    product.name,
    product.shortDescription,
    product.slug,
    product.images[0]?.src,
  );
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const allProducts = await getProducts();
  const related = allProducts.filter((p) => p.id !== product.id);

  const breadcrumbs = [
    { label: "Domov", href: "/" },
    { label: "Trgovina", href: "/trgovina/" },
    ...(product.categories[0]
      ? [
          {
            label: product.categories[0].name,
            href: `/product-category/${product.categories[0].slug}/`,
          },
        ]
      : []),
    { label: product.name },
  ];

  const breadcrumbSchema = breadcrumbJsonLd(
    breadcrumbs.map((b) => ({
      name: b.label,
      url: b.href
        ? `${siteConfig.url}${b.href}`
        : `${siteConfig.url}/product/${product.slug}/`,
    })),
  );

  const productSchema = productJsonLd(product);

  return (
    <div className="premium-page min-h-screen pb-24 lg:pb-0">
      <Container className="py-8 md:py-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />

        <Breadcrumbs items={breadcrumbs} className="mb-8" />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-2 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          <ProductPurchasePanel product={product} />
        </div>

        {product.description && (
          <div className="mt-16 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:p-10">
            <h2 className="text-2xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
              Podrobnosti izdelka
            </h2>
            <div
              className="prose-product mt-6 max-w-3xl"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          </div>
        )}

        {related.length > 0 && (
          <section className="mt-16">
            <div className="flex items-end justify-between">
              <h2 className="text-2xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                Morda vam bo všeč tudi
              </h2>
              <Link
                href="/trgovina/"
                className="text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
              >
                Vsi izdelki →
              </Link>
            </div>
            <div className="mt-8">
              <ProductGrid products={related} size="compact" className="sm:grid-cols-2" />
            </div>
          </section>
        )}

        <RecentlyViewed
          current={{
            id: product.id,
            name: product.name,
            slug: product.slug,
            price: product.price,
            image: product.images[0]?.src ?? "",
          }}
        />
      </Container>
    </div>
  );
}
