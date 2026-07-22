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
    <div className="mt-10 lg:mt-14">
      <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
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
          <div className="card-premium mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-4 py-3.5 sm:px-5">
            <p className="text-sm text-ink-muted">
              <span className="font-semibold text-brand-900">{filtered.length}</span>
              {filtered.length === 1 ? " izdelek" : " izdelkov"}
            </p>
            <select
              value={filters.sort}
              onChange={(e) =>
                setFilters((p) => ({
                  ...p,
                  sort: e.target.value as ProductSort,
                }))
              }
              className="rounded-xl border border-stone-200/80 bg-white px-3 py-2 text-sm font-medium text-brand-800 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-6 lg:hidden">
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
    <nav className="card-premium rounded-2xl p-4" aria-label="Kategorije">
      <p className="section-label mb-3 text-copper-500">Kategorije</p>
      <ul className="space-y-0.5">
        {categories.map((cat) => (
          <li key={cat.slug}>
            <Link
              href={`/product-category/${cat.slug}/`}
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:bg-sage-50/80 hover:text-brand-800"
            >
              <span>{cat.name}</span>
              <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[11px] font-semibold text-brand-500">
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
    <div className="card-premium rounded-2xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="section-label text-copper-500">Filtri</p>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold text-brand-600 hover:text-brand-800"
          >
            Počisti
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
              "rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
              filters.priceRange === r.value
                ? "bg-brand-700 text-white"
                : "bg-stone-100/80 text-brand-600 hover:bg-sage-100",
            )}
          >
            {r.label}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-3">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-brand-700">
          <input
            type="checkbox"
            checked={filters.saleOnly}
            onChange={(e) => onChange({ saleOnly: e.target.checked })}
            className="h-4 w-4 rounded border-stone-300 text-brand-700"
          />
          V akciji
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-brand-700">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onChange({ inStockOnly: e.target.checked })}
            className="h-4 w-4 rounded border-stone-300 text-brand-700"
          />
          Na zalogi
        </label>
      </div>
    </div>
  );
}
