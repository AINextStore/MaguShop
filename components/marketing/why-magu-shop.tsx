import type { IconName } from "@/components/ui/icon";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { Section } from "@/components/ui/section";

const pillars: Array<{ icon: IconName; title: string; description: string }> = [
  {
    icon: "target",
    title: "Rešitve, ne produkti",
    description:
      "Vsak izdelek izberemo za konkretno telesno težavo – migrene, napetost, sklepe ali regeneracijo.",
  },
  {
    icon: "leaf",
    title: "Naravne metode",
    description:
      "Termoterapija in preverjeni pripomočki brez zdravil – varna uporaba doma, kadarkoli jo potrebujete.",
  },
  {
    icon: "check",
    title: "Preizkušeno s strani kupcev",
    description:
      "Visoke ocene in resnične izkušnje ljudi, ki so našli olajšanje z našimi rešitvami.",
  },
  {
    icon: "message",
    title: "Osebna podpora",
    description:
      "Slovenska ekipa vam pomaga izbrati pravo rešitev – od izbire do dostave.",
  },
];

export function WhyMaguShop() {
  return (
    <Section variant="default" className="!py-14 md:!py-20">
      <SectionHeader
        label="Zakaj Magu Shop"
        title="Razumemo vaš problem – in imamo rešitev"
        description="Nismo tržnica. Smo specialist, ki skrbno izbere pripomočke za resnične vsakodnevne bolečine."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
        {pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-2xl bg-white p-6 ring-1 ring-stone-200/70"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Icon name={pillar.icon} size={20} />
            </span>
            <h3 className="mt-4 font-display text-base font-bold text-brand-900">
              {pillar.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
