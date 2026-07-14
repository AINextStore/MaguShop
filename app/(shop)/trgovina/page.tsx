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
      <Container className="py-10 md:py-16 lg:py-20">
        <header className="shop-hero relative overflow-hidden rounded-[1.75rem] p-7 md:p-10 lg:p-12">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/12 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-12 h-48 w-48 rounded-full bg-copper-200/30 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute right-1/4 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-sage-200/25 blur-2xl"
            aria-hidden
          />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="section-label text-copper-500">Katalog</p>
              <h1 className="section-title mt-2.5 text-brand-900">Trgovina</h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
                Vsi naši izdelki za naravno lajšanje bolečin – skrbno izbrani za
                kakovost, učinkovitost in vsakodnevno udobje.
              </p>
              <div className="divider-gold mt-6 max-w-xs" />
            </div>

            <div className="flex shrink-0 gap-4 md:gap-5">
              <div className="rounded-2xl border border-stone-200/60 bg-white/70 px-5 py-3.5 text-center backdrop-blur-sm">
                <p className="font-display text-2xl font-bold tracking-tight text-brand-900">
                  {products.length}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-brand-500">
                  {products.length === 1 ? "Izdelek" : "Izdelkov"}
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200/60 bg-white/70 px-5 py-3.5 text-center backdrop-blur-sm">
                <p className="font-display text-2xl font-bold tracking-tight text-brand-900">
                  {categories.length}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-brand-500">
                  {categories.length === 1 ? "Kategorija" : "Kategorij"}
                </p>
              </div>
            </div>
          </div>
        </header>

        <ShopCatalog products={products} categories={categories} />
      </Container>
    </div>
  );
}
