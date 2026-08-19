/** Primary hero / featured bracelet (WooCommerce slug unchanged). */
export const PRIMARY_BRACELET_SLUG = "terapevtska-zapestnica-z-energijo";

/** Preferred display order when sorting bracelet products. */
export const BRACELET_SLUG_ORDER: string[] = [
  PRIMARY_BRACELET_SLUG,
  "terapevtska-zapestnica-magu",
  "bakrena-magnetna-zapestnica-magu",
  "hematit-zapestnica-magu",
  "hematit-zapestnica",
  "ametist-zapestnica-magu",
  "ametist-zapestnica",
  "labradorit-zapestnica-magu",
  "labradorit-zapestnica",
];

/** Short purpose labels — most specific patterns first. */
const WHY_BY_PATTERN: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /ametist/, label: "Za spanje" },
  { pattern: /labradorit/, label: "Umirjenost" },
  { pattern: /hematit/, label: "Stabilnost" },
  { pattern: /bakrena|baker/, label: "Za sklepe" },
  { pattern: /energij|terapevtska/, label: "Splošno olajšanje" },
];

export function getBraceletWhyLabel(slug: string, name: string): string {
  const hay = `${slug} ${name}`.toLowerCase();
  for (const { pattern, label } of WHY_BY_PATTERN) {
    if (pattern.test(hay)) return label;
  }
  return "Za vsakodnevno udobje";
}

export function braceletSortIndex(slug: string): number {
  const idx = BRACELET_SLUG_ORDER.indexOf(slug);
  return idx === -1 ? BRACELET_SLUG_ORDER.length + slug.length : idx;
}
