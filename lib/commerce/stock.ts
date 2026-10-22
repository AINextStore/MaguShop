/** Show a stock count only when WooCommerce manages a quantity of 5 or less. */
export const LOW_STOCK_THRESHOLD = 5;

export function getLowStockCount(stockQuantity: number | null | undefined) {
  if (stockQuantity == null || stockQuantity <= 0) return null;
  if (stockQuantity > LOW_STOCK_THRESHOLD) return null;
  return stockQuantity;
}

export function formatLowStockLabel(count: number) {
  if (count === 1) return "Na zalogi 1 kos";
  if (count === 2) return "Na zalogi 2 kosa";
  if (count === 3 || count === 4) return `Na zalogi ${count} kosi`;
  return `Na zalogi ${count} kosov`;
}
