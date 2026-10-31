import type { Program } from "@/lib/programs/types";

/**
 * Cooling time is the product line "Zamrznete za 30 minut."
 * Wearing time stays a range (15–20 minut) and has no single timer.
 */
export const programs: Program[] = [
  {
    slug: "jutranji-ritual",
    title: "Jutranji ritual",
    durationMinutes: 1,
    summary: "Zapestnica, trije vdihi in ena beseda za današnji dan.",
    relatedCategorySlug: "zapestnice",
    relatedLabel: "Ustrezna je tudi zapestnica",
    steps: [
      {
        text: "Nadenite zapestnico, če jo imate. (Brez nje deluje enako.)",
      },
      {
        text: "Trije počasni vdihi: vdih 4 sekunde, izdih 6 sekund.",
        seconds: 30,
      },
      {
        text: "V mislih si recite eno besedo ali stavek za današnji dan.",
      },
    ],
  },
  {
    slug: "pavza-ob-racunalniku",
    title: "Pavza ob računalniku",
    durationMinutes: 3,
    summary: "Zapestja, pesti, pogled v daljavo in ramena.",
    relatedCategorySlug: "vrat-in-hrbet",
    steps: [
      {
        text: "Dvignite roke in zavrtite zapestja v obe smeri (30 sekund).",
        seconds: 30,
      },
      {
        text: "Desetkrat stisnite in spustite pesti.",
      },
      {
        text: "20 sekund glejte stran od zaslona, v daljavo.",
        seconds: 20,
      },
      {
        text: "Razmigajte ramena: dvignite, spustite, zavrtite nazaj (5-krat).",
      },
    ],
  },
  {
    slug: "vecerno-umirjanje",
    title: "Večerno umirjanje",
    durationMinutes: 5,
    summary: "Odložite telefon, tri dobre stvari in dve minuti dihanja.",
    relatedCategorySlug: "zapestnice",
    steps: [
      {
        text: "Odložite telefon in zapestnico (če jo nosite) na isto mesto.",
      },
      {
        text: "Zapišite ali pomislite na tri stvari, ki so bile danes dobre.",
      },
      {
        text: "Dve minuti dihajte: vdih 4 sekunde, izdih 6.",
        seconds: 120,
      },
    ],
  },
  {
    slug: "hlajenje-kape",
    title: "Priprava gel kape",
    durationMinutes: 30,
    summary:
      "Zamrznite kapo za 30 minut, nato jo namestite na čelo/glavo za 15–20 minut.",
    relatedCategorySlug: "glava-in-migrena",
    steps: [
      {
        text: "Zamrznite kapo za 30 minut.",
        seconds: 1800,
      },
      {
        text: "Nato jo namestite na čelo/glavo za 15–20 minut.",
      },
    ],
  },
  {
    slug: "pavza-za-vrat",
    title: "Pavza za vrat in ramena",
    durationMinutes: 3,
    summary: "Nagib glave, kimanje in ramena.",
    relatedCategorySlug: "vrat-in-hrbet",
    steps: [
      {
        text: "Počasi nagnite glavo na levo, 15 sekund. Nato na desno.",
        seconds: 30,
      },
      {
        text: "Počasi pokimajte naprej in nazaj, 5-krat.",
      },
      {
        text: "Zavrtite rame nazaj, 5-krat.",
      },
      {
        text: "Če vas karkoli boli, prenehajte.",
      },
    ],
  },
];

const bySlug = new Map(programs.map((program) => [program.slug, program]));

export function getProgram(slug: string): Program | null {
  return bySlug.get(slug) ?? null;
}
