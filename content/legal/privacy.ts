import type { LegalPageContent } from "@/lib/legal/types";

export const privacyContent: LegalPageContent = {
  title: "Pravilnik o zasebnosti",
  description:
    "Pravilnik o zasebnosti spletne trgovine Magu Shop – varovanje osebnih podatkov.",
  path: "/pravilnik-o-zasebnosti/",
  updatedAt: "15. maj 2022",
  sections: [
    {
      id: "varovanje",
      title: "Varovanje podatkov",
      content: `
        <p>Lastnik spletnega mesta zagotavlja varovanje osebnih podatkov, ki bodo uporabljeni izključno v namene obveščanja o poteku naročila (če obiskovalec opravi naročilo prek spleta) ter na željo kupca za obveščanje o novih izdelkih in akcijah. Lastnik jamči, da bodo podatki obiskovalcev in uporabnikov uporabljeni le v namen nemotenega poteka naročil in ne bodo predani tretji osebi.</p>
        <p>V primeru težav oz. nejasnosti pri uporabi spletnega mesta si lastnik spletnega mesta pridržuje pravico do stika s potrošnikom preko telefona ali elektronske pošte.</p>
        <p>Obiskovalec z izvedenim nakupom prek spleta dovoljuje lastniku spletnega mesta zbiranje in uporabo osebnih podatkov. Vsi podatki, ki jih obiskovalec navede ob naročilu, so namenjeni le poslovanju ponudnika, ki jih ne posreduje v druge namene ali tretji osebi. Ob morebitnem «vdoru» v računalniški sistem ne prevzemamo odgovornosti.</p>
        <p>Pri poslovanju spoštujemo Zakon o varstvu potrošnikov in poslujemo v skladu z Zakonom o elektronskem poslovanju na trgu.</p>
      `,
    },
    {
      id: "piskotki",
      title: "Varovanje zasebnosti in piškotki",
      content: `
        <p>Podlaga za obvestilo o piškotkih je spremenjen Zakon o elektronskih komunikacijah (Uradni list št. 109/2012; na kratko ZEKom-1), ki je začel veljati v začetku leta 2013 in je prinesel nova pravila glede uporabe piškotkov in podobnih tehnologij za shranjevanje informacij ali dostop do informacij, shranjenih na računalniku ali mobilni napravi uporabnika.</p>
      `,
    },
    {
      id: "kaj-so",
      title: "Kaj so piškotki in zakaj jih spletna stran potrebuje",
      content: `
        <p>Piškotek je majhna tekstovna datoteka, ki se prenese na računalnik uporabnika ob njegovem obisku spletne strani in običajno vsebuje:</p>
        <ul>
          <li>Ime strežnika, s katerega je bil poslan piškotek</li>
          <li>Življenjsko dobo piškotka</li>
          <li>Vrednost – navadno naključno generirano edinstveno število</li>
        </ul>
        <p>Sam piškotek ne vsebuje ali zbira informacij. Če pa ga prebere strežnik skupaj s spletnim brskalnikom, je to lahko spletnemu mestu v pomoč pri izvajanju uporabniku prijaznejših storitev – na primer tako, da se spomni prejšnjih nakupov ali podatkov o uporabnikovem računu. Samo strežnik, ki je poslal piškotek, lahko prebere in uporablja ta piškotek.</p>
        <p>Na spletnem mestu, vrednem zaupanja, lahko tako piškotki obogatijo izkušnjo. Lahko pa so piškotki uporabljeni tudi na načine, ki pomenijo poseg v posameznikovo zasebnost. Piškotki so lahko shranjeni različno dolgo, le za trajanje seje brskanja ali pa veliko dlje.</p>
        <p>Več o piškotkih preberite v naši <a href="/piskotki/">politiki piškotkov</a>.</p>
      `,
    },
  ],
};
