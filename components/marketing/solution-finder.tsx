import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { bodyParts } from "@/config/body-parts";

const POPULAR_ID = "head";

export function SolutionFinder() {
  return (
    <section
      id="body-map"
      className="bg-[var(--color-background-subtle)] py-16 md:py-24"
    >
      <Container>
        <SectionHeader
          label="Hitri vodnik"
          title="Kaj vas muči?"
          description="Izberite težavo in v nekaj sekundah pridete do izdelkov, ki so narejeni prav zanjo."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bodyParts.map((part) => {
            const isPopular = part.id === POPULAR_ID;
            return (
              <Link
                key={part.id}
                href={part.href}
                className="group relative flex items-start gap-4 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-accent)]/50 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
              >
                {isPopular && (
                  <span className="absolute right-4 top-4 rounded-[20px] bg-[var(--color-accent)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
                    Najbolj iskano
                  </span>
                )}

                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] transition-colors group-hover:bg-[var(--color-accent)] group-hover:text-white">
                  <AreaIcon id={part.id} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-base font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                    {part.label}
                    <ArrowIcon />
                  </span>
                  <span className="mt-1 block text-sm leading-[1.6] text-[var(--color-text-secondary)]">
                    {part.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-[var(--color-text-secondary)]">
          Niste prepričani, kaj potrebujete?{" "}
          <Link
            href="/kontakt/"
            className="font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
          >
            Pišite nam
          </Link>{" "}
          – z veseljem svetujemo.
        </p>
      </Container>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      className="shrink-0 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
      aria-hidden
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AreaIcon({ id }: { id: string }) {
  const s = {
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (id) {
    case "head":
      // Head profile with pulse
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M13 3a7 7 0 0 1 7 7c0 2-1 3.5-2 5l.5 4-4 .5-.5 1.5H9v-3.5c-2.5-1.5-4-4-4-7A7 7 0 0 1 13 3z"
            {...s}
          />
          <path d="M9.5 10h1.5l1-2 1.5 4 1-2h1.5" {...s} />
        </svg>
      );
    case "neck":
      // Neck / cervical support
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M8 4c0 3 .5 5-1.5 7.5S5 16 6 19" {...s} />
          <path d="M16 4c0 3-.5 5 1.5 7.5S19 16 18 19" {...s} />
          <path d="M9 12h6M9 15.5h6" {...s} />
        </svg>
      );
    case "shoulders":
      // Shoulders arc
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="6" r="3" {...s} />
          <path d="M3 19c1-4.5 4.5-7 9-7s8 2.5 9 7" {...s} />
          <path d="M6.5 14.5 5 19M17.5 14.5 19 19" {...s} />
        </svg>
      );
    case "stress":
      // Lotus / calm
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 4c1.5 2 2.5 4 2.5 6S13 14 12 14s-2.5-2-2.5-4S10.5 6 12 4z" {...s} />
          <path d="M4 11c2.5.5 4.5 2 5.5 4.5" {...s} />
          <path d="M20 11c-2.5.5-4.5 2-5.5 4.5" {...s} />
          <path d="M4.5 17c2.5 2 5 3 7.5 3s5-1 7.5-3" {...s} />
        </svg>
      );
    case "back":
      // Spine
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 3v18" {...s} />
          <path d="M9 6h6M8.5 9.5h7M8.5 13h7M9 16.5h6M10 20h4" {...s} />
        </svg>
      );
    case "legs":
      // Footprint
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M10 4c2.5 0 4 2 4 5 0 2-1 3.5-1.5 5.5-.3 1.2.5 2 .5 3.5 0 1.5-1 3-3 3s-3-1.5-3-3c0-1.5.8-2.3.5-3.5C7 12.5 6 11 6 9c0-3 1.5-5 4-5z"
            {...s}
          />
          <path d="M17 4.5v2M19.5 7.5v2" {...s} />
        </svg>
      );
    default:
      // General / toolkit plus
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="4" y="8" width="16" height="12" rx="2.5" {...s} />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" {...s} />
          <path d="M12 11.5v5M9.5 14h5" {...s} />
        </svg>
      );
  }
}
