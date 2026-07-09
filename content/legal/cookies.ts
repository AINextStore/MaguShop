import type { LegalPageContent } from "@/lib/legal/types";

export const cookiesContent: LegalPageContent = {
  title: "Politika piškotkov",
  description:
    "Politika piškotkov Magu Shop – kaj so piškotki, kako jih uporabljamo in kako jih nadzirate.",
  path: "/piskotki/",
  updatedAt: "28. februar 2021",
  sections: [
    {
      content: `
        <p>Ta politika o piškotkih pojasnjuje, kaj so piškotki in kako jih uporabljamo, vrste piškotkov, ki jih uporabljamo, tj. podatke, ki jih zbiramo s pomočjo piškotkov, in kako se te informacije uporabljajo ter kako nadzirati nastavitve piškotkov. Za nadaljnje informacije o tem, kako uporabljamo, shranjujemo in varujemo vaše osebne podatke, glejte naš <a href="/pravilnik-o-zasebnosti/">pravilnik o zasebnosti</a>.</p>
        <p>Svojo privolitev lahko kadar koli spremenite ali umaknete. Vaše soglasje velja za naslednje domene: www.magushop.si</p>
      `,
    },
    {
      title: "Kaj so piškotki",
      content: `
        <p>Piškotki so majhne besedilne datoteke, ki se uporabljajo za shranjevanje majhnih podatkov. Ko se spletno mesto naloži v brskalnik, se shranijo v vaši napravi. Ti piškotki nam pomagajo, da spletno mesto deluje pravilno, da je bolj varno, zagotavlja boljšo uporabniško izkušnjo in razumemo, kako deluje spletno mesto.</p>
      `,
    },
    {
      title: "Kako uporabljamo piškotke",
      content: `
        <p>Kot večina spletnih storitev tudi naša spletna stran za več namenov uporablja lastne in tuje piškotke. Lastni piškotki so večinoma potrebni za pravilno delovanje spletnega mesta in ne zbirajo nobenih vaših osebnih podatkov.</p>
        <p>Piškotki tretjih oseb, ki se uporabljajo na naši spletni strani, so v glavnem namenjeni razumevanju, kako deluje spletno mesto, kako komunicirate z našo spletno stranjo, zagotavljanju varnosti naših storitev ter zagotavljanju boljše uporabniške izkušnje.</p>
      `,
    },
    {
      title: "Vrste piškotkov",
      content: `
        <p><strong>Bistveni:</strong> Omogočajo popolno funkcionalnost spletnega mesta, vzdrževanje uporabniških sej in preprečevanje varnostnih groženj. Ne zbirajo osebnih podatkov.</p>
        <p><strong>Statistični:</strong> Hranijo podatke o obiskih spletnega mesta in nam pomagajo analizirati delovanje strani.</p>
        <p><strong>Trženjski:</strong> Uporabljajo se za prilagajanje oglasov in spremljanje učinkovitosti oglaševalskih akcij.</p>
        <p><strong>Funkcionalni:</strong> Pomagajo pri nebistvenih funkcionalnostih, kot je vdelava vsebine ali deljenje na družbenih omrežjih.</p>
        <p><strong>Nastavitve:</strong> Shranjujejo vaše nastavitve brskanja, kot je jezik.</p>
      `,
    },
    {
      title: "Upravljanje piškotkov",
      content: `
        <p>Če se pozneje med brskanjem odločite spremeniti svoje nastavitve, lahko ponovno prikažete obvestilo o soglasju in spremenite nastavitve ali v celoti umaknete soglasje.</p>
        <p>Različni brskalniki ponujajo različne metode za blokiranje in brisanje piškotkov. Nastavitve brskalnika lahko spremenite tako, da piškotke blokirate ali izbrišete. Več informacij najdete na <a href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer">allaboutcookies.org</a>.</p>
      `,
    },
  ],
};
