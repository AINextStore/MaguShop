export const mainNav = [
  { label: "Domov", href: "/" },
  { label: "Trgovina", href: "/trgovina/" },
  { label: "Zapestnice", href: "/zapestnice/" },
  { label: "Nasveti", href: "/nasveti/" },
  { label: "O nas", href: "/o-nas/" },
  { label: "Kontakt", href: "/kontakt/" },
] as const;

export const footerNav = {
  shop: [
    { label: "Vsi izdelki", href: "/trgovina/" },
    { label: "Zapestnice", href: "/zapestnice/" },
    {
      label: "Splošno / pripomočki",
      href: "/product-category/splosno-pripomocki/",
    },
    { label: "Vrat in ramena", href: "/product-category/vrat-in-ramena/" },
    { label: "Hrbet", href: "/product-category/hrbet/" },
    {
      label: "Sprostitev in napetost",
      href: "/product-category/sprostitev-in-napetost/",
    },
    { label: "Noge in stopala", href: "/product-category/noge-in-stopala/" },
    { label: "Glava", href: "/product-category/glava/" },
  ],
  company: [
    { label: "O nas", href: "/o-nas/" },
    { label: "Nasveti", href: "/nasveti/" },
    { label: "Mnenja", href: "/mnenja/" },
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
