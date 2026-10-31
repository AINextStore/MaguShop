export const mainNav = [
  { label: "Domov", href: "/" },
  { label: "Trgovina", href: "/trgovina/" },
  { label: "Zapestnice", href: "/zapestnice/" },
  { label: "Programi", href: "/programi/" },
  { label: "Nasveti", href: "/nasveti/" },
  { label: "O nas", href: "/o-nas/" },
  { label: "Kontakt", href: "/kontakt/" },
] as const;

export const footerNav = {
  shop: [
    { label: "Vsi izdelki", href: "/trgovina/" },
    { label: "Zapestnice", href: "/zapestnice/" },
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
    { label: "Obrazec za reklamacije", href: "/obrazec-za-reklamacije/" },
    { label: "Pravilnik o zasebnosti", href: "/pravilnik-o-zasebnosti/" },
    { label: "Politika piškotkov", href: "/piskotki/" },
  ],
} as const;
