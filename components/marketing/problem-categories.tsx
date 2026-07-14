import Image from "next/image";
import Link from "next/link";
import { problemCategories } from "@/config/problem-categories";
import { SectionHeader } from "@/components/ui/section-header";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils/cn";

export function ProblemCategories() {
  return (
    <Section id="problem-categories" variant="muted" className="!py-14 md:!py-20">
      <SectionHeader
        label="Iskanje rešitve"
        title="Za kateri problem iščete rešitev?"
        description="Izberite področje in poiščite preizkušeno rešitev – brez brskanja po stotinah izdelkov."
      />

      {/* Mobile: horizontal scroll */}
      <div className="-mx-4 mt-10 flex gap-4 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-12 lg:grid-cols-3 xl:grid-cols-5">
        {problemCategories.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            className={cn(
              "group flex w-[78vw] max-w-[280px] shrink-0 flex-col overflow-hidden rounded-2xl bg-white sm:w-auto sm:max-w-none",
              "ring-1 ring-stone-200/80",
              "shadow-[0_4px_20px_color-mix(in_srgb,var(--brand-950)_3%,transparent)]",
              "transition-all duration-300 active:scale-[0.98] sm:hover:-translate-y-0.5 sm:hover:ring-brand-200/70",
              "sm:hover:shadow-[0_12px_32px_color-mix(in_srgb,var(--brand-950)_6%,transparent)]",
            )}
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-brand-50 to-sage-50/60 sm:aspect-[4/3]">
              <Image
                src={category.image}
                alt=""
                fill
                className="object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
                sizes="280px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/55 via-brand-950/5 to-transparent" />
              <span
                className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-base shadow-sm backdrop-blur-sm"
                aria-hidden
              >
                {category.icon}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <h3 className="font-display text-[0.9375rem] font-bold leading-snug text-brand-900 sm:text-base">
                {category.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">
                {category.description}
              </p>
              <span className="mt-3 text-sm font-semibold text-brand-600">
                Poglej rešitve →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
