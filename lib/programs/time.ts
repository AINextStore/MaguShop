import type { BreathPattern, ProgramStep } from "./types";

export function formatDuration(minutes: number): string {
  if (minutes === 1) return "1 minuta";
  if (minutes === 2) return "2 minuti";
  if (minutes === 3 || minutes === 4) return `${minutes} minute`;
  return `${minutes} minut`;
}

export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

/** Reads "vdih N ... izdih N" from the step text. Does not invent a pattern. */
export function breathPatternFromStep(step: ProgramStep): BreathPattern | null {
  const match = step.text.match(
    /vdih\s+(\d+)\s+sekund[a-zčšž]*.*?izdih\s+(\d+)/i,
  );
  if (!match) return null;

  const inhaleSeconds = Number(match[1]);
  const exhaleSeconds = Number(match[2]);
  const cycle = inhaleSeconds + exhaleSeconds;
  if (!inhaleSeconds || !exhaleSeconds || cycle <= 0) return null;

  let cycles = 1;
  if (/trije\s+počasni\s+vdihi/i.test(step.text)) {
    cycles = 3;
  } else if (step.seconds) {
    cycles = Math.max(1, Math.floor(step.seconds / cycle));
  }

  return { inhaleSeconds, exhaleSeconds, cycles };
}

export function breathPhase(
  elapsedSeconds: number,
  pattern: BreathPattern,
): "Vdih" | "Izdih" {
  const cycle = pattern.inhaleSeconds + pattern.exhaleSeconds;
  const position = elapsedSeconds % cycle;
  return position < pattern.inhaleSeconds ? "Vdih" : "Izdih";
}

export function breathPhaseSeconds(
  elapsedSeconds: number,
  pattern: BreathPattern,
): number {
  const cycle = pattern.inhaleSeconds + pattern.exhaleSeconds;
  const position = elapsedSeconds % cycle;
  return position < pattern.inhaleSeconds
    ? pattern.inhaleSeconds
    : pattern.exhaleSeconds;
}
