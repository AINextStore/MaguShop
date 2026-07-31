/** Show scarcity only when WC returns a real managed quantity. */
export const LOW_STOCK_THRESHOLD = 8;

export function getLowStockCount(stockQuantity: number | null | undefined) {
  if (stockQuantity == null || stockQuantity <= 0) return null;
  if (stockQuantity > LOW_STOCK_THRESHOLD) return null;
  return stockQuantity;
}

export function formatLowStockLabel(count: number) {
  if (count === 1) return "Samo še 1 kos na zalogi";
  if (count === 2) return "Samo še 2 kosa na zalogi";
  if (count === 3 || count === 4) return `Samo še ${count} kosi na zalogi`;
  return `Samo še ${count} kosov na zalogi`;
}
