"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/product/product-grid";
import {
  countActiveFilters,
  defaultProductFilters,
  filterAndSortProducts,
  type ProductFilters,
  type ProductSort,
} from "@/lib/shop/filter-products";
import type { Category, Product } from "@/lib/woocommerce/types";
import { cn } from "@/lib/utils/cn";

interface ShopCatalogProps {
  products: Product[];
  categories: Category[];
}

const sortOptions: { value: ProductSort; label: string }[] = [
  { value: "featured", label: "Priporočeno" },
  { value: "price-asc", label: "Cena: najnižja" },
  { value: "price-desc", label: "Cena: najvišja" },
  { value: "rating", label: "Najbolje ocenjeni" },
  { value: "name", label: "Po abecedi" },
];

export function ShopCatalog({ products, categories }: ShopCatalogProps) {
  const [filters, setFilters] = useState<ProductFilters>(defaultProductFilters);
  const filtered = useMemo(
    () => filterAndSortProducts(products, filters),
    [products, filters],
  );
  const activeFilterCount = countActiveFilters(filters);

  return (
    <div className="mt-8 lg:mt-0">
      <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8 xl:gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-5">
            <ShopCategoryNav categories={categories} />
            <ShopFilterBar
              filters={filters}
              onChange={(patch) => setFilters((p) => ({ ...p, ...patch }))}
              onReset={() => setFilters(defaultProductFilters)}
              activeCount={activeFilterCount}
            />
          </div>
        </aside>

        <div>
          <div className="catalog-toolbar mb-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-4 py-3.5 sm:px-5">
            <p className="text-sm text-ink-muted">
              <span className="font-display text-base font-bold text-brand-900">
                {filtered.length}
              </span>
              <span className="ml-1">
                {filtered.length === 1 ? " izdelek" : " izdelkov"}
              </span>
            </p>
            <div className="flex items-center gap-2">
              <label htmlFor="shop-sort" className="text-xs font-medium uppercase tracking-wider text-brand-500">
                Razvrsti
              </label>
              <select
                id="shop-sort"
                value={filters.sort}
                onChange={(e) =>
                  setFilters((p) => ({
                    ...p,
                    sort: e.target.value as ProductSort,
                  }))
                }
                className="rounded-xl border border-stone-200/80 bg-white px-3.5 py-2 text-sm font-medium text-brand-800 shadow-sm outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-7 lg:hidden">
            <ShopFilterBar
              filters={filters}
              onChange={(patch) => setFilters((p) => ({ ...p, ...patch }))}
              onReset={() => setFilters(defaultProductFilters)}
              activeCount={activeFilterCount}
            />
          </div>

          <ProductGrid products={filtered} size="compact" />
        </div>
      </div>
    </div>
  );
}

function ShopCategoryNav({ categories }: { categories: Category[] }) {
  return (
    <nav className="catalog-sidebar rounded-2xl p-5" aria-label="Kategorije">
      <p className="section-label mb-4 text-copper-500">Kategorije</p>
      <ul className="space-y-0.5">
        {categories.map((cat) => (
          <li key={cat.slug}>
            <Link
              href={`/product-category/${cat.slug}/`}
              className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-ink-muted transition-all duration-200 hover:bg-sage-50/90 hover:text-brand-800"
            >
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                {cat.name}
              </span>
              <span className="rounded-full bg-stone-100/90 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-brand-500 transition-colors group-hover:bg-brand-100/80 group-hover:text-brand-700">
                {cat.count}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ShopFilterBar({
  filters,
  onChange,
  onReset,
  activeCount,
}: {
  filters: ProductFilters;
  onChange: (patch: Partial<ProductFilters>) => void;
  onReset: () => void;
  activeCount: number;
}) {
  const priceRanges = [
    { value: "all" as const, label: "Vse" },
    { value: "under-20" as const, label: "< 20 €" },
    { value: "20-40" as const, label: "20–40 €" },
    { value: "over-40" as const, label: "> 40 €" },
  ];

  return (
    <div className="catalog-sidebar rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="section-label text-copper-500">Filtri</p>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold text-brand-600 transition-colors hover:text-brand-800"
          >
            Počisti ({activeCount})
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {priceRanges.map((r) => (
          <button
            key={r.value}
            type="button"
            onClick={() => onChange({ priceRange: r.value })}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200",
              filters.priceRange === r.value
                ? "bg-brand-700 text-white shadow-sm shadow-brand-900/15"
                : "bg-stone-100/80 text-brand-600 hover:bg-sage-100 hover:text-brand-800",
            )}
          >
            {r.label}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-col gap-2.5 border-t border-stone-200/60 pt-4">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-brand-700">
          <input
            type="checkbox"
            checked={filters.saleOnly}
            onChange={(e) => onChange({ saleOnly: e.target.checked })}
            className="h-4 w-4 rounded border-stone-300 text-brand-700 focus:ring-brand-300"
          />
          V akciji
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-brand-700">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onChange({ inStockOnly: e.target.checked })}
            className="h-4 w-4 rounded border-stone-300 text-brand-700 focus:ring-brand-300"
          />
          Na zalogi
        </label>
      </div>
    </div>
  );
}
