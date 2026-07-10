"use client";

import { useEffect, useState } from "react";
import { shopFeatures } from "@/config/top-bar";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils/cn";

const INTERVAL_MS = 4000;

export function TopBar() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const timer = setInterval(() => {
      setVisible(false);
      timeout = setTimeout(() => {
        setActive((prev) => (prev + 1) % shopFeatures.length);
        setVisible(true);
      }, 280);
    }, INTERVAL_MS);
    return () => {
      clearInterval(timer);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="top-bar-premium relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-copper-300/60 to-transparent" />

      <div className="mx-auto flex h-11 max-w-7xl items-center gap-5 px-4 sm:px-6 lg:px-8">
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="group flex shrink-0 items-center gap-2 text-white/75 transition-colors hover:text-white"
        >
          <MailIcon />
          <span className="hidden text-[11px] font-medium tracking-wide sm:inline">
            {siteConfig.contact.email}
          </span>
        </a>

        <div className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden />

        <div
          className="relative h-11 min-w-0 flex-1 overflow-hidden"
          aria-live="polite"
        >
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center gap-2.5 transition-all duration-500 ease-out",
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0",
            )}
          >
            <span className="h-1 w-1 shrink-0 rounded-full bg-accent shadow-[0_0_8px_color-mix(in_srgb,var(--accent)_60%,transparent)]" />
            <p className="truncate text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-xs">
              {shopFeatures[active].label}
            </p>
            <span className="h-1 w-1 shrink-0 rounded-full bg-accent shadow-[0_0_8px_color-mix(in_srgb,var(--accent)_60%,transparent)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MailIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="shrink-0 text-copper-200" aria-hidden>
      <path
        d="M4 6h16v12H4V6Zm0 0 8 6 8-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
