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
const WHY_BY_PATTERN: Array<{ pattern: RegExp; label: string; text: string }> = [
  {
    pattern: /ametist/,
    label: "Za večer",
    text: "Vijolični ametist za konec dneva. Opomnik, da dan zaključite – ni uspavalo.",
  },
  {
    pattern: /labradorit/,
    label: "Umirjenost",
    text: "Siv kamen, ki v svetlobi zabliska. Za dneve, ko je vse preglasno.",
  },
  {
    pattern: /hematit/,
    label: "Stabilnost",
    text: "Težji, temen kamen. Tradicionalno ga nosijo, ko želijo občutek, da stojijo trdno.",
  },
  {
    pattern: /bakrena|baker/,
    label: "Občutek opore",
    text: "Baker in magneti za občutek opore ob sklepih, ki jih čez dan bolj obremenjujete.",
  },
  {
    pattern: /energij|terapevtska/,
    label: "Za delovni dan",
    text: "Jeklena zapestnica za dneve za računalnikom. Pod rokavom je skoraj nevidna.",
  },
];

function matchWhy(slug: string, name: string) {
  const hay = `${slug} ${name}`.toLowerCase();
  return WHY_BY_PATTERN.find((item) => item.pattern.test(hay));
}

export function getBraceletWhyLabel(slug: string, name: string): string {
  return matchWhy(slug, name)?.label ?? "Za vsakodnevno udobje";
}

export function getBraceletWhyText(slug: string, name: string): string {
  return (
    matchWhy(slug, name)?.text ??
    "Diskretna zapestnica za vsakodnevno nošenje in občutek opore."
  );
}

export function braceletSortIndex(slug: string): number {
  const idx = BRACELET_SLUG_ORDER.indexOf(slug);
  return idx === -1 ? BRACELET_SLUG_ORDER.length + slug.length : idx;
}
