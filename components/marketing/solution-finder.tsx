import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { bodyParts, type BodyPart } from "@/config/body-parts";
import { cn } from "@/lib/utils/cn";

const FEATURED_ID = "general";

export function SolutionFinder() {
  const featured = bodyParts.find((p) => p.id === FEATURED_ID) ?? bodyParts[0];
  const rest = bodyParts.filter((p) => p.id !== featured.id);

  return (
    <section
      id="body-map"
      className="relative overflow-hidden bg-[var(--color-background)] py-16 md:py-24"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 0%, color-mix(in srgb, var(--color-accent) 6%, transparent), transparent 70%)",
        }}
      />

      <Container className="relative">
        <SectionHeader
          label="Hitri vodnik"
          title="Kaj vas muči?"
          description="Izberite predel – v trenutku vas vodimo do izdelkov, namenjenih prav temu."
        />

        <div className="mx-auto mt-12 max-w-5xl md:mt-14">
          <FeaturedArea part={featured} />

          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((part) => (
              <li key={part.id}>
                <AreaLink part={part} />
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 text-center text-sm text-[var(--color-text-secondary)]">
          Niste prepričani?{" "}
          <Link
            href="/kontakt/"
            className="font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
          >
            Pišite nam
          </Link>{" "}
          – z veseljem svetujemo.
        </p>
      </Container>
    </section>
  );
}

function FeaturedArea({ part }: { part: BodyPart }) {
  return (
    <Link
      href={part.href}
      className="group relative flex flex-col gap-6 overflow-hidden rounded-[2px] border-[0.5px] border-[var(--color-border)] bg-[var(--color-background-subtle)] p-6 transition-colors duration-300 hover:border-[color-mix(in_srgb,var(--color-accent)_40%,var(--color-border))] sm:flex-row sm:items-center sm:gap-10 sm:p-8 md:p-10"
    >
      <div
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full opacity-60"
        aria-hidden
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 14%, transparent), transparent 70%)",
        }}
      />

      <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-accent)] ring-[0.5px] ring-[var(--color-border)] transition-colors duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-white group-hover:ring-[var(--color-accent)] sm:h-[4.5rem] sm:w-[4.5rem]">
        <AreaIcon id={part.id} size={28} />
      </span>

      <span className="relative min-w-0 flex-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
          Najbolj iskano
        </span>
        <span className="mt-2 flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)] md:text-3xl">
          {part.label}
          <ArrowIcon className="opacity-40 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
        </span>
        <span className="mt-2 block max-w-xl text-base leading-[1.65] text-[var(--color-text-secondary)]">
          {part.description}
        </span>
      </span>

      <span className="relative hidden shrink-0 text-sm font-semibold text-[var(--color-accent)] md:inline">
        Poglej izdelke
      </span>
    </Link>
  );
}

function AreaLink({ part }: { part: BodyPart }) {
  return (
    <Link
      href={part.href}
      className={cn(
        "group flex h-full items-start gap-4 rounded-[2px] border-[0.5px] border-[var(--color-border)] bg-white p-5 transition-colors duration-300",
        "hover:border-[color-mix(in_srgb,var(--color-accent)_35%,var(--color-border))] hover:bg-[var(--color-background-subtle)]",
      )}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-background-subtle)] text-[var(--color-accent)] transition-colors duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-white">
        <AreaIcon id={part.id} size={20} />
      </span>

      <span className="min-w-0 flex-1 pt-0.5">
        <span className="flex items-center gap-2 text-[0.9375rem] font-semibold tracking-[-0.01em] text-[var(--color-text-primary)]">
          {part.label}
          <ArrowIcon className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
        </span>
        <span className="mt-1 block text-sm leading-[1.55] text-[var(--color-text-secondary)]">
          {part.description}
        </span>
      </span>
    </Link>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      className={cn("shrink-0", className)}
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

function AreaIcon({ id, size = 22 }: { id: string; size?: number }) {
  const s = {
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (id) {
    case "head":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M13 3a7 7 0 0 1 7 7c0 2-1 3.5-2 5l.5 4-4 .5-.5 1.5H9v-3.5c-2.5-1.5-4-4-4-7A7 7 0 0 1 13 3z"
            {...s}
          />
          <path d="M9.5 10h1.5l1-2 1.5 4 1-2h1.5" {...s} />
        </svg>
      );
    case "neck":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M8 4c0 3 .5 5-1.5 7.5S5 16 6 19" {...s} />
          <path d="M16 4c0 3-.5 5 1.5 7.5S19 16 18 19" {...s} />
          <path d="M9 12h6M9 15.5h6" {...s} />
        </svg>
      );
    case "shoulders":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="6" r="3" {...s} />
          <path d="M3 19c1-4.5 4.5-7 9-7s8 2.5 9 7" {...s} />
          <path d="M6.5 14.5 5 19M17.5 14.5 19 19" {...s} />
        </svg>
      );
    case "stress":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 4c1.5 2 2.5 4 2.5 6S13 14 12 14s-2.5-2-2.5-4S10.5 6 12 4z" {...s} />
          <path d="M4 11c2.5.5 4.5 2 5.5 4.5" {...s} />
          <path d="M20 11c-2.5.5-4.5 2-5.5 4.5" {...s} />
          <path d="M4.5 17c2.5 2 5 3 7.5 3s5-1 7.5-3" {...s} />
        </svg>
      );
    case "back":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 3v18" {...s} />
          <path d="M9 6h6M8.5 9.5h7M8.5 13h7M9 16.5h6M10 20h4" {...s} />
        </svg>
      );
    case "legs":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M10 4c2.5 0 4 2 4 5 0 2-1 3.5-1.5 5.5-.3 1.2.5 2 .5 3.5 0 1.5-1 3-3 3s-3-1.5-3-3c0-1.5.8-2.3.5-3.5C7 12.5 6 11 6 9c0-3 1.5-5 4-5z"
            {...s}
          />
          <path d="M17 4.5v2M19.5 7.5v2" {...s} />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="4" y="8" width="16" height="12" rx="2.5" {...s} />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" {...s} />
          <path d="M12 11.5v5M9.5 14h5" {...s} />
        </svg>
      );
  }
}
