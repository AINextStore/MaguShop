import type { LegalPageContent } from "@/lib/legal/types";

/**
 * Draft written from how the shop works today (orders, payments, contact
 * form, cookies). Have a lawyer confirm it before relying on it, and update
 * it whenever a new service that receives customer data is added.
 */
export const privacyContent: LegalPageContent = {
  title: "Pravilnik o zasebnosti",
  description:
    "Pravilnik o zasebnosti spletne trgovine Magu Shop – katere osebne podatke obdelujemo, zakaj in kakšne so vaše pravice.",
  path: "/pravilnik-o-zasebnosti/",
  updatedAt: "12. november 2026",
  sections: [
    {
      id: "upravljavec",
      title: "1. Upravljavec podatkov",
      content: `
        <p>Upravljavec osebnih podatkov je Spletna trgovina MAGU SHOP, Grega Jerič s.p., Sovretova ulica 5, 1231 Ljubljana – Črnuče.</p>
        <p>Za vsa vprašanja o osebnih podatkih nam pišite na <a href="mailto:info@magushop.si">info@magushop.si</a> ali pokličite 041 681 023.</p>
      `,
    },
    {
      id: "podatki",
      title: "2. Katere podatke obdelujemo in zakaj",
      content: `
        <ul>
          <li><strong>Naročilo:</strong> ime in priimek, naslov za dostavo, e-poštni naslov, telefonska številka, naročeni izdelki in način plačila. Podatke potrebujemo za izvedbo naročila, dostavo in obveščanje o naročilu (pravna podlaga: izvajanje pogodbe).</li>
          <li><strong>Račun in knjigovodstvo:</strong> podatki z računa, ki jih moramo hraniti po davčnih in računovodskih predpisih (pravna podlaga: zakonska obveznost).</li>
          <li><strong>Vprašanja, vračila in reklamacije:</strong> podatki, ki jih vpišete v kontaktni obrazec ali obrazec za reklamacije oziroma nam jih pošljete po e-pošti ali telefonu, vključno s številko bančnega računa, če želite vračilo kupnine (pravna podlaga: izvajanje pogodbe in naš zakoniti interes, da vam odgovorimo).</li>
          <li><strong>Delovanje in varnost strani:</strong> tehnični podatki, kot sta IP-naslov in vrsta brskalnika, ki nastanejo ob obisku strani in jih uporabljamo za zaščito pred zlorabami (pravna podlaga: zakoniti interes).</li>
        </ul>
        <p>Podatkov o plačilnih karticah ne vidimo in jih ne hranimo. Vnesete jih neposredno pri ponudniku plačil.</p>
        <p>Novic po e-pošti ne pošiljamo in vaših podatkov ne uporabljamo za oglaševanje.</p>
      `,
    },
    {
      id: "prejemniki",
      title: "3. Komu podatke posredujemo",
      content: `
        <p>Podatke posredujemo samo izvajalcem, ki jih potrebujemo za izvedbo naročila, in samo v obsegu, ki je za to potreben:</p>
        <ul>
          <li>dostavnima službama Pošta Slovenije in GLS – ime, naslov in kontakt za dostavo,</li>
          <li>ponudnikoma plačil Stripe in PayPal – podatki, potrebni za izvedbo plačila,</li>
          <li>ponudnikom gostovanja spletne trgovine in e-pošte ter drugim izvajalcem, ki za nas opravljajo storitve (na primer računovodstvo).</li>
        </ul>
        <p>Nekateri izvajalci (na primer Stripe, PayPal in ponudnik gostovanja) lahko podatke obdelujejo tudi zunaj Evropske unije. V takih primerih prenos temelji na ustreznih zaščitnih ukrepih po Splošni uredbi o varstvu podatkov. Podatkov ne prodajamo in jih ne posredujemo tretjim osebam za njihove namene.</p>
      `,
    },
    {
      id: "hramba",
      title: "4. Kako dolgo podatke hranimo",
      content: `
        <ul>
          <li>Podatke o naročilih in račune hranimo toliko časa, kolikor zahtevajo davčni in računovodski predpisi (praviloma 10 let).</li>
          <li>Sporočila in podatke iz obrazcev hranimo, dokler vprašanje, vračilo ali reklamacija ni rešena, in še do izteka rokov za uveljavljanje zahtevkov.</li>
          <li>Trajanje piškotkov je navedeno v <a href="/piskotki/">politiki piškotkov</a>.</li>
        </ul>
      `,
    },
    {
      id: "pravice",
      title: "5. Vaše pravice",
      content: `
        <p>V zvezi s svojimi osebnimi podatki imate pravico do dostopa, popravka, izbrisa, omejitve obdelave, prenosljivosti in ugovora obdelavi, ki temelji na zakonitem interesu. Zahtevo pošljite na <a href="mailto:info@magushop.si">info@magushop.si</a>. Odgovorili vam bomo najpozneje v enem mesecu.</p>
        <p>Če menite, da z vašimi podatki ne ravnamo pravilno, lahko vložite pritožbo pri Informacijskem pooblaščencu Republike Slovenije, Dunajska cesta 22, 1000 Ljubljana, <a href="https://www.ip-rs.si" target="_blank" rel="noopener noreferrer">www.ip-rs.si</a>.</p>
      `,
    },
    {
      id: "varnost",
      title: "6. Varnost podatkov",
      content: `
        <p>Povezava s spletno trgovino je šifrirana. Dostop do podatkov o naročilih imajo samo osebe, ki ga potrebujejo za izvedbo naročila. Če bi prišlo do kršitve varnosti, ki bi lahko ogrozila vaše pravice, vas bomo o tem obvestili v skladu s predpisi.</p>
      `,
    },
    {
      id: "piskotki",
      title: "7. Piškotki",
      content: `
        <p>Spletna trgovina uporablja nujne piškotke za košarico in oddajo naročila. Druge piškotke uporabimo samo z vašo privolitvijo. Podrobnosti so v <a href="/piskotki/">politiki piškotkov</a>, kjer je opisano tudi, kako izbiro spremenite.</p>
      `,
    },
  ],
};
