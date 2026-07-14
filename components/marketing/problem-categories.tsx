import Image from "next/image";
import Link from "next/link";
import { problemCategories } from "@/config/problem-categories";
import { SectionHeader } from "@/components/ui/section-header";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils/cn";

export function ProblemCategories() {
  return (
    <Section id="problem-categories" variant="muted">
      <SectionHeader
        label="Iskanje rešitve"
        title="Za kateri problem iščete rešitev?"
        description="Izberite področje, ki vas muči – prikazali vam bomo preizkušene izdelke, zasnovane za točno ta izziv."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {problemCategories.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            className={cn(
              "group flex flex-col overflow-hidden rounded-[1.35rem] bg-white",
              "ring-1 ring-stone-200/80",
              "shadow-[0_8px_28px_color-mix(in_srgb,var(--brand-950)_4%,transparent)]",
              "transition-all duration-300 hover:-translate-y-1 hover:ring-brand-200/70",
              "hover:shadow-[0_16px_40px_color-mix(in_srgb,var(--brand-950)_7%,transparent)]",
            )}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-50 to-sage-50/60">
              <Image
                src={category.image}
                alt=""
                fill
                className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/50 via-brand-950/10 to-transparent" />
              <span
                className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-lg shadow-sm backdrop-blur-sm"
                aria-hidden
              >
                {category.icon}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-base font-bold leading-snug text-brand-900 transition-colors group-hover:text-brand-600">
                {category.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                {category.description}
              </p>
              <span className="mt-4 text-sm font-semibold text-brand-600 transition-transform group-hover:translate-x-0.5">
                Poglej rešitve →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
