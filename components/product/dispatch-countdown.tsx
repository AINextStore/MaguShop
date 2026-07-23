"use client";

import { useEffect, useState } from "react";

const CUTOFF_HOUR = 14;

/**
 * Honest urgency: orders placed before 14:00 on a workday ship the same day.
 * Shows a live countdown to the cutoff, or the next dispatch day otherwise.
 */
export function DispatchCountdown() {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    function update() {
      const now = new Date();
      const day = now.getDay(); // 0 = Sunday, 6 = Saturday
      const isWorkday = day >= 1 && day <= 5;
      const beforeCutoff = now.getHours() < CUTOFF_HOUR;

      if (isWorkday && beforeCutoff) {
        const cutoff = new Date(now);
        cutoff.setHours(CUTOFF_HOUR, 0, 0, 0);
        const diffMs = cutoff.getTime() - now.getTime();
        const hours = Math.floor(diffMs / 3_600_000);
        const minutes = Math.floor((diffMs % 3_600_000) / 60_000);
        const time =
          hours > 0 ? `${hours} h ${minutes} min` : `${minutes} min`;
        setLabel(`Naročite v naslednjih ${time} in paket oddamo še danes.`);
      } else if (day === 5 && !beforeCutoff) {
        setLabel("Naročite zdaj – paket oddamo v ponedeljek.");
      } else if (day === 6 || day === 0) {
        setLabel("Naročite zdaj – paket oddamo v ponedeljek.");
      } else {
        setLabel("Naročite zdaj – paket oddamo jutri.");
      }
    }

    update();
    const interval = setInterval(update, 30_000);
    return () => clearInterval(interval);
  }, []);

  if (!label) return null;

  return (
    <p className="mt-3 flex items-center gap-2 rounded-xl bg-[var(--color-background-subtle)] px-3 py-2.5 text-sm text-[var(--color-text-primary)]">
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0 text-[var(--color-accent)]"
        aria-hidden
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M12 7v5l3 3"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label}
    </p>
  );
}
