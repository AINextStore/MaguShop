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

interface CategoryCatalogProps {
  category: Category;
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

const priceRanges: { value: ProductFilters["priceRange"]; label: string }[] = [
  { value: "all", label: "Vse cene" },
  { value: "under-20", label: "Do 20 €" },
  { value: "20-40", label: "20 – 40 €" },
  { value: "over-40", label: "Nad 40 €" },
];

export function CategoryCatalog({
  category,
  products,
  categories,
}: CategoryCatalogProps) {
  const [filters, setFilters] = useState<ProductFilters>(defaultProductFilters);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(
    () => filterAndSortProducts(products, filters),
    [products, filters],
  );

  const activeFilterCount = countActiveFilters(filters);

  function updateFilters(patch: Partial<ProductFilters>) {
    setFilters((prev) => ({ ...prev, ...patch }));
  }

  function resetFilters() {
    setFilters(defaultProductFilters);
  }

  return (
    <div className="mt-10 lg:mt-14">
      <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-12">
        {/* Sidebar – desktop */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-5">
            <CategoryNav categories={categories} activeSlug={category.slug} />
            <FilterPanel
              filters={filters}
              onChange={updateFilters}
              onReset={resetFilters}
              activeCount={activeFilterCount}
            />
          </div>
        </aside>

        {/* Main */}
        <div>
          {/* Toolbar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white px-5 py-3.5">
            <p className="text-sm text-ink-muted">
              <span className="font-semibold text-brand-900">{filtered.length}</span>
              {filtered.length === 1 ? " izdelek" : " izdelkov"}
              {activeFilterCount > 0 && (
                <span className="text-brand-500"> · filtrirano</span>
              )}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="flex items-center gap-2 rounded-xl border border-stone-200/80 bg-white px-3.5 py-2 text-sm font-medium text-brand-800 transition-colors hover:border-copper-200 lg:hidden"
                onClick={() => setMobileFiltersOpen((o) => !o)}
              >
                <FilterIcon />
                Filtri
                {activeFilterCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-copper-500 px-1 text-[10px] font-bold text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <label className="flex items-center gap-2 text-sm text-ink-muted">
                <span className="hidden sm:inline">Razvrsti:</span>
                <select
                  value={filters.sort}
                  onChange={(e) =>
                    updateFilters({ sort: e.target.value as ProductSort })
                  }
                  className="rounded-xl border border-stone-200/80 bg-white px-3 py-2 text-sm font-medium text-brand-800 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* Mobile filters drawer */}
          {mobileFiltersOpen && (
            <div className="mb-6 space-y-4 lg:hidden">
              <CategoryNav categories={categories} activeSlug={category.slug} />
              <FilterPanel
                filters={filters}
                onChange={updateFilters}
                onReset={resetFilters}
                activeCount={activeFilterCount}
              />
            </div>
          )}

          <ProductGrid
            products={filtered}
            size="compact"
            emptyMessage="V tej kategoriji ni izdelkov, ki ustrezajo filtrom. Poskusite spremeniti izbiro."
          />
        </div>
      </div>
    </div>
  );
}

function CategoryNav({
  categories,
  activeSlug,
}: {
  categories: Category[];
  activeSlug: string;
}) {
  return (
    <nav className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-5" aria-label="Kategorije">
      <p className="section-label mb-3 text-copper-500">Kategorije</p>
      <ul className="space-y-0.5">
        <li>
          <Link
            href="/trgovina/"
            className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:bg-sage-50/80 hover:text-brand-800"
          >
            Vsi izdelki
          </Link>
        </li>
        {categories.map((cat) => {
          const active = cat.slug === activeSlug;
          return (
            <li key={cat.slug}>
              <Link
                href={`/product-category/${cat.slug}/`}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-gradient-to-r from-brand-50 to-sage-50 text-brand-900 shadow-sm"
                    : "text-ink-muted hover:bg-sage-50/80 hover:text-brand-800",
                )}
                aria-current={active ? "page" : undefined}
              >
                <span>{cat.name}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                    active
                      ? "bg-brand-700 text-white"
                      : "bg-stone-100 text-brand-500",
                  )}
                >
                  {cat.count}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function FilterPanel({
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
  return (
    <div className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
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

      <div className="space-y-5">
        <fieldset>
          <legend className="mb-2 text-xs font-semibold text-brand-800">
            Cenovni razpon
          </legend>
          <div className="flex flex-wrap gap-1.5">
            {priceRanges.map((range) => (
              <button
                key={range.value}
                type="button"
                onClick={() => onChange({ priceRange: range.value })}
                className={cn(
                  "rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                  filters.priceRange === range.value
                    ? "bg-brand-700 text-white shadow-sm"
                    : "bg-stone-100/80 text-brand-600 hover:bg-sage-100",
                )}
              >
                {range.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-2.5">
          <legend className="mb-1 text-xs font-semibold text-brand-800">
            Prikaz
          </legend>
          <FilterCheckbox
            label="Samo v akciji"
            checked={filters.saleOnly}
            onChange={(saleOnly) => onChange({ saleOnly })}
          />
          <FilterCheckbox
            label="Samo na zalogi"
            checked={filters.inStockOnly}
            onChange={(inStockOnly) => onChange({ inStockOnly })}
          />
        </fieldset>
      </div>
    </div>
  );
}

function FilterCheckbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 transition-colors hover:bg-sage-50/60">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-stone-300 text-brand-700 focus:ring-brand-400"
      />
      <span className="text-sm text-brand-700">{label}</span>
    </label>
  );
}

function FilterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6h16M7 12h10M10 18h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
