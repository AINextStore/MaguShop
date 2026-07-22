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
    <div>
      <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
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
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white px-5 py-3.5">
            <p className="text-sm text-[var(--color-text-secondary)]">
              <span className="font-semibold text-[var(--color-text-primary)]">
                {filtered.length}
              </span>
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
              className="rounded-xl border border-[var(--color-border)] bg-white px-3 py-2 text-sm font-medium text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent)]"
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
    <nav
      className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-5"
      aria-label="Kategorije"
    >
      <p className="section-label mb-3 text-[var(--color-accent)]">Kategorije</p>
      <ul className="space-y-0.5">
        {categories.map((cat) => (
          <li key={cat.slug}>
            <Link
              href={`/product-category/${cat.slug}/`}
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-background-subtle)] hover:text-[var(--color-text-primary)]"
            >
              <span>{cat.name}</span>
              <span className="rounded-[20px] bg-[var(--color-background-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-text-secondary)]">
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
    <div className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="section-label text-[var(--color-accent)]">Filtri</p>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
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
              "rounded-[20px] px-3 py-1.5 text-[11px] font-semibold transition-colors",
              filters.priceRange === r.value
                ? "bg-[var(--color-accent)] text-white"
                : "bg-[var(--color-background-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
            )}
          >
            {r.label}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--color-border)] pt-4">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[var(--color-text-primary)]">
          <input
            type="checkbox"
            checked={filters.saleOnly}
            onChange={(e) => onChange({ saleOnly: e.target.checked })}
            className="h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-accent)]"
          />
          V akciji
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[var(--color-text-primary)]">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onChange({ inStockOnly: e.target.checked })}
            className="h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-accent)]"
          />
          Na zalogi
        </label>
      </div>
    </div>
  );
}
