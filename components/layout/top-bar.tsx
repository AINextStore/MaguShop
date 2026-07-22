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
    <div className="bg-[var(--color-text-primary)]">
      <div className="mx-auto flex h-10 max-w-7xl items-center gap-4 px-4 sm:gap-5 sm:px-6 lg:px-8">
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="group flex shrink-0 items-center gap-2 text-white/70 transition-colors hover:text-white"
        >
          <MailIcon />
          <span className="hidden text-[11px] font-medium tracking-wide sm:inline">
            {siteConfig.contact.email}
          </span>
        </a>

        <div className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden />

        <div
          className="relative h-10 min-w-0 flex-1 overflow-hidden"
          aria-live="polite"
        >
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out",
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0",
            )}
          >
            <p className="truncate text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-white/90">
              {shopFeatures[active].label}
            </p>
          </div>
        </div>

        <div className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden />

        <a
          href={siteConfig.contact.phoneHref}
          className="group flex shrink-0 items-center gap-2 text-white/70 transition-colors hover:text-white"
        >
          <PhoneIcon />
          <span className="text-[11px] font-medium tracking-wide">
            {siteConfig.contact.phone}
          </span>
        </a>
      </div>
    </div>
  );
}

function MailIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden>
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

function PhoneIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden>
      <path
        d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
