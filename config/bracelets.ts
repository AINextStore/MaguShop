/** Primary hero / featured bracelet (WooCommerce slug unchanged). */
export const PRIMARY_BRACELET_SLUG = "terapevtska-zapestnica-z-energijo";

/** Preferred display order when sorting bracelet products. */
export const BRACELET_SLUG_ORDER: string[] = [
  PRIMARY_BRACELET_SLUG,
  "terapevtska-zapestnica-magu",
  "bakrena-magnetna-zapestnica-magu",
  "hematit-zapestnica-magu",
  "hematit-zapestnica",
];

const WHY_BY_PATTERN: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /energij|terapevtska-zapestnica/, label: "Za sklepe in zapestje" },
  { pattern: /bakrena|baker/, label: "Tradicionalni material" },
  { pattern: /hematit/, label: "Stabilnost in ravnotežje" },
  { pattern: /ametist/, label: "Za miren spanec" },
  { pattern: /labradorit/, label: "Naravni kamen" },
  { pattern: /magnetna/, label: "Magnetna podpora" },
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
