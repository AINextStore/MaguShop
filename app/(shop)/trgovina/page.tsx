import { ShopCatalog } from "@/components/shop/shop-catalog";
import { Container } from "@/components/ui/container";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getCategories, getProducts } from "@/lib/woocommerce/products";

export const revalidate = 1800;

export const metadata = buildPageMetadata({
  title: "Trgovina | Magu Shop",
  description:
    "Brskajte po naši ponudbi premium izdelkov za naravno lajšanje bolečin.",
  path: "/trgovina/",
});

export default async function ShopPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <Container className="py-12 md:py-16">
        <header className="max-w-2xl">
          <p className="section-label text-[var(--color-accent)]">Katalog</p>
          <h1 className="section-title mt-3">Trgovina</h1>
          <p className="mt-4 text-base leading-[1.6] text-[var(--color-text-secondary)] md:text-lg">
            Vsi naši izdelki za naravno lajšanje bolečin – skrbno izbrani za
            kakovost in učinkovitost.
          </p>
        </header>

        <div className="mt-12 md:mt-16">
          <ShopCatalog products={products} categories={categories} />
        </div>
      </Container>
    </div>
  );
}
