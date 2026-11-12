import type { LegalPageContent } from "@/lib/legal/types";

export const returnsContent: LegalPageContent = {
  title: "Reklamacije in vračila",
  description:
    "Informacije o odstopu od pogodbe, reklamacijah, garanciji in vračilih v Magu Shop.",
  path: "/reklamacije-in-vracila/",
  updatedAt: "12. november 2026",
  sections: [
    {
      title: "Odstop potrošnika od pogodbe",
      content: `
        <p>Potrošnik (navedeno velja izključno za fizične osebe, ki pridobijo blago za namene izven svoje pridobitne dejavnosti) ima pravico, da v 14 dneh od prevzema artiklov podjetju sporoči (e-naslov: <a href="mailto:info@magushop.si">info@magushop.si</a>), da odstopa od pogodbe, ne da bi mu bilo treba navesti razlog za svojo odločitev.</p>
        <p>Rok se začne šteti en dan po datumu prevzema. Edini strošek, ki bremeni potrošnika v zvezi z odstopom od pogodbe, je strošek vračila artikla (ki se v primeru pošiljanja obračunava po ceniku dostavne službe). Artikel je potrebno vrniti prodajalcu najkasneje v roku 14 dni od oddanega sporočila o odstopu od pogodbe.</p>
        <p>Potrošnik artiklov ne sme neovirano uporabljati do odstopa od pogodbe. Potrošnik sme opraviti ogled in preizkus artiklov v obsegu, kot je to nujno potrebno za ugotovitev dejanskega stanja. Potrošnik odgovarja za zmanjšanje vrednosti blaga, če je zmanjšanje posledica ravnanja, ki ni nujno potrebno za ugotovitev narave, lastnosti in delovanja blaga.</p>
        <p>V primeru vračila kupnine, menjave ali reklamacije izpolnite <a href="/obrazec-za-reklamacije/">obrazec za reklamacije in vračila</a>.</p>
      `,
    },
    {
      title: "Odstop od pogodbe za artikle iz kompleta",
      content: `
        <p>Če se potrošnik odloči za odstop od pogodbe za artikle, ki tvorijo komplet, lahko za celoten komplet zahteva zamenjavo za enak komplet ali vračilo kupnine. Potrošnik lahko zamenja artikel iz kompleta v primeru stvarne napake ali poškodbe artikla, zanj pa ne more zahtevati vračila kupnine. V primeru uveljavljanja garancije artikla iz kompleta velja garancijski rok proizvajalca.</p>
      `,
    },
    {
      title: "Neskladnost blaga (stvarna napaka)",
      content: `
        <p>Če izdelek ni tak, kot je bil opisan, ali ne deluje pravilno, nam to sporočite na <a href="mailto:info@magushop.si">info@magushop.si</a> ali z <a href="/obrazec-za-reklamacije/">obrazcem za reklamacije</a>. Za neskladnost blaga odgovarjamo dve leti od dobave. Zahtevate lahko popravilo ali zamenjavo, v primerih, ki jih določa zakon, pa znižanje kupnine ali vračilo plačanega zneska.</p>
      `,
    },
    {
      title: "Garancija",
      content: `
        <p>Na izdelke z baterijo ali električnimi deli (na primer masažer ali pas z vibracijo) velja najmanj 12 mesecev garancije.</p>
        <p>Garancija ne velja v primeru:</p>
        <ul>
          <li>fizične poškodbe</li>
          <li>obrabe zaradi uporabe</li>
          <li>napak, ki nastanejo zaradi napačne, neustrezne in malomarne uporabe artikla</li>
        </ul>
      `,
    },
  ],
};
