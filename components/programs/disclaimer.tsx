export const PROGRAM_DISCLAIMER =
  "MAGU ni medicinski pripomoček in ne nadomešča nasveta zdravnika.";

export function ProgramDisclaimer() {
  return (
    <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
      {PROGRAM_DISCLAIMER}
    </p>
  );
}
