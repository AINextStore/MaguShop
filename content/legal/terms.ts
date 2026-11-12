import {
  COD_SURCHARGE,
  FREE_SHIPPING_THRESHOLD,
  PAYMENT_METHODS,
  STANDARD_SHIPPING_COST,
  type PaymentMethodId,
} from "@/config/shipping";
import type { LegalPageContent } from "@/lib/legal/types";
import { formatPrice } from "@/lib/utils/format-price";

const codSurcharge = formatPrice(COD_SURCHARGE);
const shippingCost = formatPrice(STANDARD_SHIPPING_COST);
const freeShippingFrom = formatPrice(FREE_SHIPPING_THRESHOLD);

function paymentPhrase(id: PaymentMethodId) {
  switch (id) {
    case "stripe":
      return "plačilo s kartico prek Stripe";
    case "paypal":
      return "plačilo prek PayPal";
    case "cod":
      return "plačilo po povzetju";
  }
}

function paymentMethodsSentence() {
  const phrases = PAYMENT_METHODS.map((method) => paymentPhrase(method.id));
  if (phrases.length <= 1) return phrases[0] ?? "";
  return `${phrases.slice(0, -1).join(", ")} in ${phrases[phrases.length - 1]}`;
}

export const termsContent: LegalPageContent = {
  title: "Splošni pogoji poslovanja",
  description:
    "Splošni pogoji poslovanja spletne trgovine Magu Shop – pravice kupcev, plačilo, dostava in reklamacije.",
  path: "/splosni-pogoji-poslovanja/",
  updatedAt: "12. 11. 2026",
  sections: [
    {
      content: `
        <p>Splošni pogoji spletne trgovine so v lasti podjetja Spletna trgovina MAGU SHOP, Grega Jerič s.p. in so sestavljeni v skladu z Zakonom o varstvu potrošnikov (ZVPot-1), na podlagi priporočil GZS in mednarodnih kodeksov za elektronsko poslovanje.</p>
        <p>Splošni pogoji poslovanja obravnavajo delovanje spletne trgovine www.magushop.si, pravice uporabnika ter poslovni odnos med ponudnikom in kupcem. Z uporabo spletne trgovine www.magushop.si se strinjate z vsemi spodaj navedenimi prodajnimi pogoji.</p>
      `,
    },
    {
      title: "1. Podatki o podjetju",
      content: `
        <p><strong>Ime podjetja:</strong> Spletna trgovina MAGU SHOP, Grega Jerič s.p.<br>
        <strong>Sedež:</strong> Sovretova ulica 5, 1231 Ljubljana – Črnuče, Slovenija<br>
        <strong>Spletna stran:</strong> www.magushop.si<br>
        <strong>E-mail:</strong> <a href="mailto:info@magushop.si">info@magushop.si</a><br>
        <strong>Davčna številka:</strong> 15997154<br>
        <strong>Matična številka:</strong> 8737525000<br>
        <strong>Zavezanec za DDV:</strong> NE<br>
        <strong>Datum vpisa:</strong> 3. 10. 2020</p>
      `,
    },
    {
      title: "2. Postopek nakupa",
      content: `
        <p>Kupec izbere artikel, ki ga želi kupiti in ga doda v košarico. V košarici kot tudi na zaključku nakupa ima kupec možnost spreminjati količino artiklov in odstraniti artikel.</p>
        <p>Na zaključku nakupa mora kupec vpisati svoje podatke (ime in priimek, naslov, telefonsko številko in elektronski naslov). Kupec izbere vrsto dostave in način plačila. Pri plačilu po povzetju kupec doplača ${codSurcharge}, znesek naročila pa plača kurirju ob dostavi. Nakup potrdi s klikom na »Kupi zdaj«.</p>
        <p>Po potrditvi nakupa se uporabniku prikaže potrditvena stran s številko naročila. Naročene izdelke ponudnik pošilja s Pošto Slovenije ali prek podjetja GLS kot odkupno pošiljko.</p>
      `,
    },
    {
      title: "2.1 Način plačila in cene",
      content: `
        <p>V spletni trgovini www.magushop.si ponudnik omogoča ${paymentMethodsSentence()}.</p>
        <p>Cene, navedene na spletni strani, ne vključujejo poštnine. Poštnina znaša ${shippingCost} ne glede na izbran način plačila. Za naročila nad ${freeShippingFrom} je poštnina brezplačna. Vse cene so v evrih in so končne. Ponudnik ni zavezanec za DDV, zato DDV ni obračunan. Vse znižane cene veljajo do razprodaje zalog.</p>
        <p>Ponudnik si pridržuje pravico do dnevnih sprememb cen, razen če ni drugače navedeno.</p>
      `,
    },
    {
      title: "2.2 Dobavni rok",
      content: `
        <p>Dobavni rok je izražen v delovnih dneh. Za izdelke, ki so na zalogi, je odprema v 1–2 delovnih dneh. V kolikor je za naročen izdelek rok dobave daljši, ponudnik kupcu pošlje elektronsko obvestilo o predvidenem roku dobave.</p>
      `,
    },
    {
      title: "3. Pravica do odstopa od nakupa",
      content: `
        <p>Potrošnik ima pravico, da v 14 dneh od prevzema artiklov podjetju sporoči (<a href="mailto:info@magushop.si">info@magushop.si</a>), da odstopa od pogodbe, ne da bi mu bilo treba navesti razlog. Rok se začne šteti en dan po datumu prevzema. Edini strošek potrošnika je strošek vračila artikla. Artikel je potrebno vrniti najkasneje v roku 14 dni od oddanega sporočila o odstopu.</p>
        <p>Več informacij najdete na strani <a href="/reklamacije-in-vracila/">Reklamacije in vračila</a>.</p>
      `,
    },
    {
      title: "3.1 Garancija in stvarna napaka",
      content: `
        <p>Artikli imajo garancijo, če je tako navedeno na garancijskem listu ali na računu. Potrošnik lahko napake uveljavlja iz naslova garancije ali neskladnosti blaga (stvarne napake) v skladu z ZVPot-1. Prodajalec odgovarja za neskladnost, ki se pokaže v dveh letih od dobave blaga.</p>
        <p>Potrošnik, ki je pravilno obvestil prodajalca o napaki, ima pravico zahtevati: odpravo napake, vrnitev dela plačanega zneska, zamenjavo blaga ali vrnitev plačanega zneska.</p>
      `,
    },
    {
      title: "3.2 Poškodovane pošiljke in pritožbe",
      content: `
        <p>Če ste ob prevzemu opazili fizično poškodbo paketa, morate sprožiti postopek reklamacije pri dostavni službi in izpolniti Zapisnik o poškodovani pošiljki. Priporočamo, da paket odprete v prisotnosti kurirja.</p>
        <p>Pritožbe oddajte prek e-poštnega naslova <a href="mailto:info@magushop.si">info@magushop.si</a>. Podjetje Spletna trgovina MAGU SHOP, Grega Jerič s.p. ne priznava nobenega izvajalca izvensodnega reševanja potrošniških sporov (IRPS) kot pristojnega za reševanje potrošniškega spora.</p>
      `,
    },
    {
      title: "4. Varnost, zasebnost in komunikacija",
      content: `
        <p>Ponudnik uporablja ustrezna tehnološka in organizacijska sredstva za zaščito prenosa in shranjevanja osebnih podatkov, naročil ter plačil.</p>
        <p>Ponudnik se zavezuje k trajnemu varovanju vseh osebnih podatkov v skladu z veljavno zakonodajo. Več v <a href="/pravilnik-o-zasebnosti/">pravilniku o zasebnosti</a>.</p>
        <p>Ponudnik bo z uporabnikom stopil v stik preko sredstev komunikacije na daljavo le, če temu uporabnik izrecno ne nasprotuje.</p>
      `,
    },
    {
      title: "5. Odveza odgovornosti in lastninska pravica",
      content: `
        <p>Ponudnik se po svojih najboljših možnostih trudi zagotoviti ažurnost in pravilnost podatkov na spletni strani. V primeru razprodaje ali sprememb bo kupec obveščen in mu bo omogočen odstop od naročila ali zamenjava artikla.</p>
        <p>Ponudnik si pridržuje lastninsko pravico na poslanih izdelkih, dokler le-ti niso v celoti plačani. Vse cene so v EUR.</p>
      `,
    },
  ],
};
