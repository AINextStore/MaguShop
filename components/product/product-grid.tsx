import { cn } from "@/lib/utils/cn";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/lib/woocommerce/types";

interface ProductGridProps {
  products: Product[];
  size?: "compact" | "default";
  className?: string;
  emptyMessage?: string;
}

const layout = {
  compact:
    "grid grid-cols-2 gap-[14px] md:grid-cols-3 lg:grid-cols-4",
  default:
    "grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-3",
};

export function ProductGrid({
  products,
  size = "default",
  className,
  emptyMessage = "Ni izdelkov, ki ustrezajo izbranim filtrom.",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="card rounded-[18px] px-6 py-16 text-center">
        <p className="text-[var(--color-text-secondary)]">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <ul className={cn("min-w-0", layout[size], className)}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} size={size} />
        </li>
      ))}
    </ul>
  );
}
