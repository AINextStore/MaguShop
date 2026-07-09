export const mainNav = [
  { label: "Domov", href: "/" },
  { label: "Trgovina", href: "/trgovina/" },
  { label: "O nas", href: "/o-nas/" },
  { label: "Kontakt", href: "/kontakt/" },
] as const;

export const footerNav = {
  shop: [
    { label: "Vsi izdelki", href: "/trgovina/" },
    { label: "Gel kapa za migreno", href: "/product/gel-kapa-za-migreno/" },
    {
      label: "Terapevtska zapestnica",
      href: "/product/terapevtska-zapestnica-z-energijo/",
    },
  ],
  company: [
    { label: "O nas", href: "/o-nas/" },
    { label: "Kontakt", href: "/kontakt/" },
    { label: "Košarica", href: "/kosarica/" },
  ],
  legal: [
    {
      label: "Splošni pogoji poslovanja",
      href: "/splosni-pogoji-poslovanja/",
    },
    { label: "Reklamacije in vračila", href: "/reklamacije-in-vracila/" },
    { label: "Pravilnik o zasebnosti", href: "/pravilnik-o-zasebnosti/" },
    { label: "Politika piškotkov", href: "/piskotki/" },
  ],
} as const;
