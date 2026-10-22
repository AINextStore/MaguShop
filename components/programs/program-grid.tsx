import Link from "next/link";
import { programs, formatDuration, programPath } from "@/lib/programs";

export function ProgramGrid() {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {programs.map((program) => (
        <li key={program.slug}>
          <article className="flex h-full flex-col rounded-[24px] border border-[var(--color-border)] bg-white p-6">
            <h2 className="text-xl font-bold tracking-[-0.03em] text-[var(--color-text-primary)]">
              {program.title}
            </h2>
            <p className="mt-2 text-sm font-semibold text-[var(--color-accent)]">
              {formatDuration(program.durationMinutes)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {program.summary}
            </p>
            <Link
              href={programPath(program.slug)}
              className="mt-6 inline-flex h-12 items-center justify-center self-start rounded-xl bg-[var(--color-accent)] px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              Začni
            </Link>
          </article>
        </li>
      ))}
    </ul>
  );
}
