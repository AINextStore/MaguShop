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
<<<<<<< HEAD
  compact: "grid grid-cols-2 gap-[14px] md:grid-cols-3 lg:grid-cols-4",
  default: "grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-3",
=======
  compact:
    "grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-8 lg:grid-cols-2 xl:grid-cols-3 xl:gap-10",
  default:
    "grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:gap-10",
>>>>>>> 6def31d79e9c5cbd3289bc57d1516c4aee37f825
};

export function ProductGrid({
  products,
  size = "default",
  className,
  emptyMessage = "Ni izdelkov, ki ustrezajo izbranim filtrom.",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-[1.75rem] border border-stone-200/80 bg-white px-6 py-20 text-center shadow-xl">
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
