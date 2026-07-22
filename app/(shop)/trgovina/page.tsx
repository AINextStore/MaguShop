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
    <div className="premium-page min-h-screen">
      <Container className="py-10 md:py-16">
        <header className="relative overflow-hidden rounded-[1.75rem] border border-stone-200/60 bg-gradient-to-br from-white via-surface to-copper-50/30 p-6 md:p-10">
          <div className="relative max-w-2xl">
            <p className="section-label text-copper-500">Katalog</p>
            <h1 className="section-title mt-2 text-brand-900">Trgovina</h1>
            <p className="mt-3 text-base leading-relaxed text-ink-muted md:text-lg">
              Vsi naši izdelki za naravno lajšanje bolečin – skrbno izbrani za
              kakovost in učinkovitost.
            </p>
          </div>
        </header>

        <ShopCatalog products={products} categories={categories} />
      </Container>
    </div>
  );
}
