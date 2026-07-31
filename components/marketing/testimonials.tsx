import Link from "next/link";
import { fallbackTestimonials } from "@/lib/woocommerce/fallback";
import { SectionHeader } from "@/components/ui/section-header";
import { Section } from "@/components/ui/section";
import { InlineIcon } from "@/components/ui/inline-icons";

const HOMEPAGE_LIMIT = 6;

export function Testimonials({
  limit = HOMEPAGE_LIMIT,
  showAllLink = true,
}: {
  limit?: number;
  showAllLink?: boolean;
} = {}) {
  const items = fallbackTestimonials.slice(0, limit);

  return (
    <Section variant="muted">
      <SectionHeader
        label="Resnične zgodbe"
        title="Njihove besede povedo več kot naše"
        description="Vsako mnenje je od kupca, ki je bil na začetku prav tam, kjer ste vi zdaj."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((t) => (
          <TestimonialCard key={t.id} testimonial={t} />
        ))}
      </div>
      {showAllLink && fallbackTestimonials.length > limit && (
        <div className="mt-10 text-center">
          <Link
            href="/mnenja/"
            className="text-sm font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
          >
            Vsa mnenja ({fallbackTestimonials.length}) →
          </Link>
        </div>
      )}
    </Section>
  );
}

export function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof fallbackTestimonials)[number];
}) {
  return (
    <blockquote className="flex h-full flex-col rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <div className="flex gap-0.5 text-[var(--color-accent)]" aria-hidden>
        {[...Array(testimonial.rating)].map((_, i) => (
          <InlineIcon key={i} name="star" size={14} filled />
        ))}
      </div>
      <p className="mt-5 flex-1 text-sm leading-[1.7] text-[var(--color-text-secondary)]">
        &ldquo;{testimonial.text}&rdquo;
      </p>
      <footer className="mt-6 flex items-center gap-3 border-t border-[var(--color-border)] pt-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-accent)]/10 text-sm font-bold text-[var(--color-accent)]">
          {testimonial.name.charAt(0)}
        </span>
        <div>
          <cite className="not-italic text-sm font-semibold text-[var(--color-text-primary)]">
            {testimonial.name}
          </cite>
          <p className="flex items-center gap-1 text-xs text-[var(--color-text-secondary)]">
            <InlineIcon
              name="check"
              size={11}
              className="text-[var(--color-accent)]"
            />
            Preverjen nakup · {testimonial.product}
          </p>
        </div>
      </footer>
    </blockquote>
  );
}
