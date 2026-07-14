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
    "grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 xl:gap-7",
  default:
    "grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:gap-9",
};

export function ProductGrid({
  products,
  size = "default",
  className,
  emptyMessage = "Ni izdelkov, ki ustrezajo izbranim filtrom.",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="card-premium rounded-2xl px-6 py-20 text-center">
        <p className="text-ink-muted">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <ul className={cn("min-w-0", layout[size], className)}>
      {products.map((product, index) => (
        <li key={product.id} className="product-grid-item">
          <ProductCard product={product} size={size} index={index} />
        </li>
      ))}
    </ul>
  );
}
