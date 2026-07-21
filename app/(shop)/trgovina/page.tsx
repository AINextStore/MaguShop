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
    <>
      <section className="premium-page-dark relative overflow-hidden pb-28 pt-14 md:pb-36 md:pt-20">
        <div
          className="pointer-events-none absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-copper-500/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute right-1/3 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-brand-400/8 blur-3xl"
          aria-hidden
        />

        <Container className="relative">
          <p className="section-label text-copper-300">Premium katalog</p>
          <h1 className="section-title mt-3 max-w-3xl text-white">
            Izdelki za{" "}
            <span className="text-gradient-warm">naravno dobro počutje</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-200/90 md:text-lg">
            Skrbno izbrani wellness izdelki – kakovost, učinkovitost in
            profesionalna podpora za vsakodnevno olajšanje.
          </p>

          <div className="mt-10 flex flex-wrap gap-4 md:gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-sm">
              <p className="font-display text-3xl font-bold tracking-tight text-white">
                {products.length}
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-copper-300">
                {products.length === 1 ? "Izdelek" : "Izdelkov"}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-sm">
              <p className="font-display text-3xl font-bold tracking-tight text-white">
                {categories.length}
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-copper-300">
                {categories.length === 1 ? "Kategorija" : "Kategorij"}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-sm">
              <p className="font-display text-3xl font-bold tracking-tight text-white">
                4.8
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-copper-300">
                Povprečna ocena
              </p>
            </div>
          </div>
        </Container>
      </section>

      <div className="premium-page -mt-20 pb-20 md:-mt-24 md:pb-28">
        <Container className="relative z-10">
          <div className="shop-panel rounded-[2rem] p-5 sm:p-7 md:p-9 lg:p-10">
            <ShopCatalog products={products} categories={categories} />
          </div>
        </Container>
      </div>
    </>
  );
}
