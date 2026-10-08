import { FREE_SHIPPING_THRESHOLD } from "@/config/shipping";
import { formatPrice } from "@/lib/utils/format-price";
import { SectionHeader } from "@/components/ui/section-header";
import { Section } from "@/components/ui/section";
import { InlineIcon, type InlineIconName } from "@/components/ui/inline-icons";

const benefits: Array<{
  icon: InlineIconName;
  title: string;
  description: string;
}> = [
  {
    icon: "leaf",
    title: "Naravno lajšanje",
    description: "Brez zdravil in kemikalij – varna uporaba doma, vsak dan.",
  },
  {
    icon: "bolt",
    title: "Hitro delovanje",
    description: "Olajšanje že po prvih minutah uporabe, ne po tednih.",
  },
  {
    icon: "shield",
    title: "Preizkušeno na nas",
    description: "Prodajamo samo izdelke, ki smo jih testirali sami.",
  },
  {
    icon: "truck",
    title: "Pri vas v 1–2 dneh",
    description: `Hitro pošiljanje iz Slovenije, brezplačno nad ${formatPrice(FREE_SHIPPING_THRESHOLD)}.`,
  },
];

export function BenefitsGrid() {
  return (
    <Section>
      <SectionHeader
        label="Naša obljuba"
        title="Zakaj kupci ostanejo pri nas"
        description="Štiri stvari, na katere se lahko zanesete pri vsakem naročilu."
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit) => (
          <div
            key={benefit.title}
            className="group rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-7 text-center shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-colors hover:border-[var(--color-accent)]/40"
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
              <InlineIcon name={benefit.icon} size={22} />
            </span>
            <h3 className="mt-5 text-base font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
              {benefit.title}
            </h3>
            <p className="mt-2 text-sm leading-[1.6] text-[var(--color-text-secondary)]">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
