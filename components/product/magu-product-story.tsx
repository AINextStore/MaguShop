"use client";

import { useRef, useState } from "react";
import { InlineIcon, type InlineIconName } from "@/components/ui/inline-icons";
import { SHOW_STRIKETHROUGH_PRICES } from "@/config/pricing";
import type { MaguProductStoryContent } from "@/config/magu-story";
import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";

interface MaguProductStoryProps {
  story: MaguProductStoryContent;
  /** Live product price from WooCommerce (for value section) */
  productPrice: number;
  /** Hide sections already covered on a landing page */
  omit?: Array<
    | "benefits"
    | "materials"
    | "timeline"
    | "howTo"
    | "comparison"
    | "reviews"
    | "value"
    | "faq"
    | "guarantee"
  >;
}

export function MaguProductStory({
  story,
  productPrice,
  omit = [],
}: MaguProductStoryProps) {
  const skip = new Set(omit);
  return (
    <div className="mt-10 space-y-10 md:mt-16 md:space-y-16">
      {!skip.has("benefits") && <BenefitsSection benefits={story.benefits} />}
      {!skip.has("comparison") && (
        <ComparisonSection comparison={story.comparison} />
      )}
      {!skip.has("howTo") && <HowToSection steps={story.howTo} />}
      {!skip.has("materials") && <MaterialsSection materials={story.materials} />}
      {!skip.has("timeline") && <TimelineSection timeline={story.timeline} />}
      {!skip.has("reviews") && <ReviewsSection reviews={story.reviews} />}
      {!skip.has("value") && (
        <ValueSection value={story.value} productPrice={productPrice} />
      )}
      {!skip.has("faq") && <FaqSection faq={story.faq} />}
      {!skip.has("guarantee") && (
        <GuaranteeSection guarantee={story.guarantee} />
      )}
    </div>
  );
}

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="max-w-2xl">
      <p className="section-label text-[var(--color-accent)]">{label}</p>
      <h2 className="section-title mt-2 text-[var(--color-text-primary)]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-[1.7] text-[var(--color-text-secondary)]">
          {description}
        </p>
      )}
    </header>
  );
}

function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:p-7",
        className,
      )}
    >
      {children}
    </div>
  );
}

function BenefitsSection({
  benefits,
}: {
  benefits: MaguProductStoryContent["benefits"];
}) {
  return (
    <section>
      <SectionHeading
        label="Prednosti"
        title="Zakaj jo kupiti"
        description="Za kaj se uporablja in kaj od nje dobite – na prvi pogled."
      />
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {benefits.map((b) => (
          <li
            key={b.title}
            className="flex gap-4 rounded-[20px] border border-[var(--color-accent)]/15 bg-[var(--brand-50)] p-5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-white">
              <InlineIcon name="check" size={16} strokeWidth={2.75} />
            </span>
            <div>
              <h3 className="text-base font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                {b.title}
              </h3>
              <p className="mt-1.5 text-sm leading-[1.65] text-[var(--color-text-secondary)]">
                {b.text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function MaterialsSection({
  materials,
}: {
  materials: MaguProductStoryContent["materials"];
}) {
  return (
    <section>
      <SectionHeading
        label="Sestava"
        title="Materiali in specifikacije"
        description="Kaj točno nosite – z jasnimi specifikacijami, brez marketinške meglice."
      />
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {materials.map((m) => (
          <li key={m.name}>
            <Card className="h-full">
              <h3 className="text-base font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                {m.name}
              </h3>
              <p className="mt-2 text-sm font-medium leading-[1.6] text-[var(--color-accent)]">
                {m.specs}
              </p>
              {m.origin && (
                <p className="mt-3 text-sm leading-[1.7] text-[var(--color-text-secondary)]">
                  {m.origin}
                </p>
              )}
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}

function TimelineSection({
  timeline,
}: {
  timeline: MaguProductStoryContent["timeline"];
}) {
  return (
    <section>
      <SectionHeading
        label="Kako deluje"
        title="Časovnica pričakovanj"
        description="Realističen ritm – vsak organizem se odzove drugače."
      />

      {/* Desktop: horizontal timeline bar */}
      <div className="relative mt-14 hidden lg:block">
        <div
          className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-5 h-0.5 bg-[var(--color-border)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute left-[12.5%] top-5 h-0.5 w-[75%] bg-[var(--color-accent)]"
          aria-hidden
        />
        <ol className="relative grid grid-cols-4 gap-6">
          {timeline.map((step, i) => (
            <li
              key={step.period}
              className="relative flex flex-col items-center text-center"
            >
              <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--color-accent)] bg-white text-sm font-bold text-[var(--color-accent)] shadow-[0_0_0_4px_var(--color-background)]">
                {i + 1}
              </span>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)]">
                {step.period}
              </p>
              <h3 className="mt-2 text-base font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.7] text-[var(--color-text-secondary)]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Mobile / tablet: vertical visual timeline */}
      <ol className="relative mt-10 space-y-0 lg:hidden">
        {timeline.map((step, i) => {
          const isLast = i === timeline.length - 1;
          return (
            <li key={step.period} className="relative flex gap-5 pb-8 last:pb-0">
              <div className="relative flex w-10 shrink-0 flex-col items-center">
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--color-accent)] bg-white text-sm font-bold text-[var(--color-accent)]">
                  {i + 1}
                </span>
                {!isLast && (
                  <span
                    className="absolute top-10 bottom-0 w-0.5 bg-[var(--color-accent)]/30"
                    aria-hidden
                  />
                )}
              </div>
              <Card className="flex-1 !p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)]">
                  {step.period}
                </p>
                <h3 className="mt-1 text-base font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-[var(--color-text-secondary)]">
                  {step.text}
                </p>
              </Card>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function HowToSection({
  steps,
}: {
  steps: MaguProductStoryContent["howTo"];
}) {
  return (
    <section>
      <SectionHeading
        label="Uporaba"
        title="Namestitev v nekaj korakih"
        description="Enostavno: namestite in nosite čez dan."
      />
      <ol className="mt-8 grid gap-3 sm:grid-cols-2">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="flex gap-4 rounded-[20px] border-[0.5px] border-[var(--color-border)] bg-white p-5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-100)] text-sm font-bold text-[var(--color-accent)]">
              {i + 1}
            </span>
            <div>
              <h3 className="text-base font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-[1.65] text-[var(--color-text-secondary)]">
                {step.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ComparisonSection({
  comparison,
}: {
  comparison: MaguProductStoryContent["comparison"];
}) {
  return (
    <section>
      <SectionHeading
        label="Plusi in minusi"
        title="Kaj dobite – in česa navadna izbira nima"
        description="Zelena kljukica je vključeno. Rdeči križec pomeni, da tega ni."
      />
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <article className="rounded-[24px] bg-[var(--color-accent)] p-6 text-white shadow-[0_16px_40px_rgba(61,107,92,0.22)] md:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
            Plusi
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em]">
            {comparison.maguLabel}
          </h3>
          <ul className="mt-6 space-y-2.5">
            {comparison.rows.map((row) => (
              <li
                key={row.label}
                className="flex items-start gap-3 rounded-2xl bg-white/10 px-3.5 py-3"
              >
                <OutcomeMark positive />
                <div>
                  <p className="text-sm font-semibold leading-snug">{row.label}</p>
                  {typeof row.magu === "string" && (
                    <p className="mt-1 text-sm leading-snug text-white/75">
                      {row.magu}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-[24px] border border-[#eadfdb] bg-[#fbf7f6] p-6 md:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-warning)]">
            Minusi
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
            {comparison.ordinaryLabel}
          </h3>
          <ul className="mt-6 space-y-2.5">
            {comparison.rows.map((row) => (
              <li
                key={row.label}
                className="flex items-start gap-3 rounded-2xl bg-white px-3.5 py-3"
              >
                <OutcomeMark />
                <div>
                  <p className="text-sm font-semibold leading-snug text-[var(--color-text-primary)]">
                    {row.label}
                  </p>
                  <p className="mt-1 text-sm leading-snug text-[var(--color-warning)]">
                    {row.ordinary === false ? "Ni vključeno" : row.ordinary}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

function OutcomeMark({ positive = false }: { positive?: boolean }) {
  return (
    <span
      className={cn(
        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
        positive
          ? "bg-white text-[var(--color-accent)]"
          : "bg-[var(--color-warning)] text-white",
      )}
      aria-hidden
    >
      {positive ? (
        <InlineIcon name="check" size={14} strokeWidth={2.75} />
      ) : (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
          <path
            d="M6 6l12 12M18 6L6 18"
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="round"
          />
        </svg>
      )}
    </span>
  );
}

function SliderArrow({
  direction,
  onClick,
  label,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border-[0.5px] border-[var(--color-border)] bg-white text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d={direction === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function ReviewsSection({
  reviews,
}: {
  reviews: MaguProductStoryContent["reviews"];
}) {
  const withPhotos = reviews.filter((r) => (r.images?.length ?? 0) > 0).slice(0, 3);
  const textOnly = reviews.filter((r) => !r.images?.length);
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollByCards(direction: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-review-card]");
    const amount = card ? card.offsetWidth + 16 : el.clientWidth;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  return (
    <section>
      <SectionHeading
        label="Ocene kupcev"
        title="Resnične izkušnje"
        description="Kratke, konkretne zgodbe – vključno s fotografijami nošenja, kjer so na voljo."
      />

      {withPhotos.length > 0 && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {withPhotos.map((r) => (
            <blockquote key={r.name} className="flex flex-col">
              <Card className="flex h-full flex-col overflow-hidden !p-0">
                <div className="relative aspect-[4/3] bg-[var(--color-background-subtle)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={r.images![0]}
                    alt={`Fotografija kupca: ${r.name}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <ReviewStars rating={r.rating} />
                  <p className="mt-3 text-sm leading-[1.7] text-[var(--color-text-secondary)]">
                    &ldquo;{r.text}&rdquo;
                  </p>
                  <ReviewFooter name={r.name} meta={r.meta} />
                </div>
              </Card>
            </blockquote>
          ))}
        </div>
      )}

      {textOnly.length > 0 && (
        <div className={withPhotos.length > 0 ? "mt-8" : "mt-10"}>
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-[var(--color-text-primary)]">
              Več mnenj
            </p>
            {textOnly.length > 4 && (
              <div className="hidden gap-2 sm:flex">
                <SliderArrow
                  direction="prev"
                  onClick={() => scrollByCards(-1)}
                  label="Prejšnja mnenja"
                />
                <SliderArrow
                  direction="next"
                  onClick={() => scrollByCards(1)}
                  label="Naslednja mnenja"
                />
              </div>
            )}
          </div>

          <div
            ref={scrollerRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {textOnly.map((r) => (
              <blockquote
                key={r.name}
                data-review-card
                className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] xl:w-[calc(25%-12px)]"
              >
                <Card className="h-full">
                  <ReviewStars rating={r.rating} />
                  <p className="mt-4 line-clamp-5 text-sm leading-[1.7] text-[var(--color-text-secondary)]">
                    &ldquo;{r.text}&rdquo;
                  </p>
                  <ReviewFooter name={r.name} meta={r.meta} />
                </Card>
              </blockquote>
            ))}
          </div>
          <p className="mt-3 text-center text-[11px] text-[var(--color-text-secondary)] sm:hidden">
            Podrsajte za več mnenj →
          </p>
        </div>
      )}
    </section>
  );
}

function ReviewStars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-[var(--color-accent)]" aria-hidden>
      {[...Array(rating)].map((_, i) => (
        <InlineIcon key={i} name="star" size={13} filled />
      ))}
    </div>
  );
}

function ReviewFooter({ name, meta }: { name: string; meta?: string }) {
  return (
    <footer className="mt-auto flex items-center gap-3 border-t border-[var(--color-border)] pt-4">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-accent)]/10 text-sm font-bold text-[var(--color-accent)]">
        {name.charAt(0)}
      </span>
      <div>
        <cite className="not-italic text-sm font-semibold text-[var(--color-text-primary)]">
          {name}
        </cite>
        <p className="flex items-center gap-1 text-xs text-[var(--color-text-secondary)]">
          <InlineIcon
            name="check"
            size={11}
            className="text-[var(--color-accent)]"
          />
          {meta ?? "Preverjen nakup"}
        </p>
      </div>
    </footer>
  );
}

function ValueSection({
  value,
  productPrice,
}: {
  value: MaguProductStoryContent["value"];
  productPrice: number;
}) {
  const savings = Math.max(0, value.componentsPrice - productPrice);

  return (
    <section>
      <SectionHeading
        label="Vrednost"
        title="Kaj dobite za svojo ceno"
        description="Pregledna primerjava – da veste, zakaj se izplača."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Card className="bg-[var(--color-background-subtle)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-secondary)]">
            {value.componentsLabel}
          </p>
          <p
            className={cn(
              "mt-3 text-3xl font-bold tracking-[-0.01em] text-[var(--color-text-secondary)]",
              SHOW_STRIKETHROUGH_PRICES && "line-through decoration-[var(--color-border)]",
            )}
          >
            {formatPrice(value.componentsPrice)}
          </p>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            Ločeni deli, brez garancije paketa
          </p>
        </Card>
        <Card className="border-[var(--color-accent)]/30 ring-1 ring-[var(--color-accent)]/15">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)]">
            {value.maguLabel}
          </p>
          <p className="mt-3 text-3xl font-bold tracking-[-0.01em] text-[var(--color-accent)]">
            {formatPrice(productPrice)}
          </p>
          {savings > 0 && (
            <p className="mt-2 text-sm font-semibold text-[var(--color-text-primary)]">
              Prihranek približno {formatPrice(savings)}
            </p>
          )}
          <p className="mt-3 text-sm leading-[1.7] text-[var(--color-text-secondary)]">
            {value.note}
          </p>
        </Card>
      </div>
    </section>
  );
}

function FaqSection({ faq }: { faq: MaguProductStoryContent["faq"] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section>
      <SectionHeading
        label="Pogosta vprašanja"
        title="Vse, kar vas zanima pred nakupom"
      />
      <div className="mt-10 w-full overflow-hidden rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        {faq.map((item, index) => {
          const isOpen = open === index;
          return (
            <div
              key={item.question}
              className="border-b border-[var(--color-border)] last:border-b-0"
            >
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[var(--color-background-subtle)] md:px-6"
                onClick={() => setOpen(isOpen ? null : index)}
                aria-expanded={isOpen}
              >
                <span className="text-sm font-semibold text-[var(--color-text-primary)] md:text-base">
                  {item.question}
                </span>
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-background-subtle)] text-[var(--color-text-secondary)] transition-transform",
                    isOpen && "rotate-180 bg-[var(--color-accent)]/10 text-[var(--color-accent)]",
                  )}
                  aria-hidden
                >
                  ▾
                </span>
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-sm leading-[1.7] text-[var(--color-text-secondary)] md:px-6">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function GuaranteeSection({
  guarantee,
}: {
  guarantee: MaguProductStoryContent["guarantee"];
}) {
  return (
    <section>
      <Card className="flex flex-col gap-6 bg-[var(--color-background-subtle)] md:flex-row md:items-center md:justify-between md:gap-10 md:p-8">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
            <InlineIcon name="shield" size={22} />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)]">
              Odstop od pogodbe
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
              {guarantee.returnDays}-dnevno vračilo
            </h2>
            <p className="mt-2 max-w-md text-sm leading-[1.7] text-[var(--color-text-secondary)]">
              {guarantee.note}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-[20px] border-[0.5px] border-[var(--color-border)] bg-white px-4 py-2 text-sm font-medium text-[var(--color-text-primary)]">
            <InlineIcon
              name="return"
              size={15}
              className="text-[var(--color-accent)]"
            />
            {guarantee.returnDays}-dnevno vračilo
          </span>
          <span className="inline-flex items-center gap-2 rounded-[20px] border-[0.5px] border-[var(--color-border)] bg-white px-4 py-2 text-sm font-medium text-[var(--color-text-primary)]">
            <InlineIcon
              name="truck"
              size={15}
              className="text-[var(--color-accent)]"
            />
            {guarantee.delivery}
          </span>
        </div>
      </Card>
    </section>
  );
}
