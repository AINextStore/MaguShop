import type { LegalPageContent } from "@/lib/legal/types";

/**
 * Describes what the site really stores. When a cookie or a script is added
 * (analytics, advertising, chat), add it to the table here and gate it on
 * `hasOptionalConsent()` from lib/consent.ts.
 */
export const cookiesContent: LegalPageContent = {
  title: "Politika piškotkov",
  description:
    "Politika piškotkov Magu Shop – katere piškotke uporabljamo, čemu služijo in kako spremenite svojo izbiro.",
  path: "/piskotki/",
  updatedAt: "12. november 2026",
  sections: [
    {
      content: `
        <p>Na tej strani je pojasnjeno, katere piškotke in podobne tehnologije uporablja spletna trgovina www.magushop.si, čemu služijo in kako lahko svojo izbiro kadar koli spremenite. Kako ravnamo z osebnimi podatki, je opisano v <a href="/pravilnik-o-zasebnosti/">pravilniku o zasebnosti</a>.</p>
      `,
    },
    {
      title: "Kaj so piškotki",
      content: `
        <p>Piškotki so majhne besedilne datoteke, ki jih spletno mesto shrani v vaš brskalnik. Z njimi si stran zapomni na primer vsebino košarice. Podobno deluje lokalna shramba brskalnika, v kateri so podatki shranjeni samo na vaši napravi.</p>
      `,
    },
    {
      title: "Nujni piškotki",
      content: `
        <p>Brez teh piškotkov nakup ni mogoč, zato so vedno vključeni in zanje ne potrebujemo privolitve.</p>
        <ul>
          <li><strong>magushop_cart</strong> – vsebina košarice in vpisana koda za popust. Hrani se do 30 dni.</li>
          <li><strong>magushop_wc_session</strong> – povezava z naročilom med oddajo naročila in plačilom. Hrani se do 2 dni.</li>
          <li><strong>magushop_consent</strong> – vaša izbira glede piškotkov. Hrani se 6 mesecev.</li>
        </ul>
        <p>Ob plačilu s kartico ali prek PayPala svoje nujne piškotke nastavita tudi ponudnika plačil Stripe in PayPal. Uporabljata jih za izvedbo plačila in preprečevanje zlorab.</p>
      `,
    },
    {
      title: "Piškotki po izbiri",
      content: `
        <p>Uporabimo jih samo, če izberete »Sprejmi vse«.</p>
        <ul>
          <li><strong>magushop_recently_viewed</strong> (lokalna shramba brskalnika) – seznam nazadnje ogledanih izdelkov, da vam jih lahko pokažemo na strani izdelka. Podatek ostane v vašem brskalniku in ga ne pošiljamo na strežnik.</li>
        </ul>
        <p>Analitičnih in oglaševalskih piškotkov trenutno ne uporabljamo. Če jih bomo uvedli, bomo to politiko dopolnili in vas znova vprašali za privolitev.</p>
      `,
    },
    {
      title: "Kako spremenite izbiro",
      content: `
        <p>Izbiro lahko kadar koli spremenite s povezavo »Nastavitve piškotkov« v nogi strani. Če izberete »Samo nujni«, seznam nazadnje ogledanih izdelkov izbrišemo iz brskalnika.</p>
        <p>Piškotke lahko izbrišete ali blokirate tudi v nastavitvah brskalnika. Če blokirate nujne piškotke, košarica in oddaja naročila ne bosta delovali.</p>
      `,
    },
  ],
};
