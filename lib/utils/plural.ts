/**
 * Slovenian has four counting forms: 1 izdelek, 2 izdelka, 3–4 izdelki,
 * 5+ izdelkov (and 101 izdelek, 102 izdelka … by the last two digits).
 */
export type PluralForms = readonly [one: string, two: string, few: string, many: string];

export function plural(count: number, forms: PluralForms): string {
  const rest = Math.abs(count) % 100;
  if (rest === 1) return forms[0];
  if (rest === 2) return forms[1];
  if (rest === 3 || rest === 4) return forms[2];
  return forms[3];
}

export const ITEM_FORMS: PluralForms = ["izdelek", "izdelka", "izdelki", "izdelkov"];
export const REVIEW_FORMS: PluralForms = ["mnenje", "mnenji", "mnenja", "mnenj"];
export const PIECE_FORMS: PluralForms = ["kos", "kosa", "kosi", "kosov"];

/** "3 izdelki" */
export function countLabel(count: number, forms: PluralForms): string {
  return `${count} ${plural(count, forms)}`;
}

/** Rating with a decimal comma, as written in Slovenian: 4,8 */
export function formatRating(value: number): string {
  return value.toFixed(1).replace(".", ",");
}
