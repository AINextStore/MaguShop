import { PROMO_CODE, PROMO_PERCENT } from "@/config/promo";
import { siteConfig } from "@/config/site";

export function TopBar() {
  return (
    <div className="bg-[var(--color-text-primary)]">
      <div className="mx-auto flex h-10 max-w-7xl items-center gap-3 px-4 sm:gap-5 sm:px-6 lg:px-8">
        <a
          href={`mailto:${siteConfig.contact.email}`}
          aria-label={`E-pošta: ${siteConfig.contact.email}`}
          className="group flex shrink-0 items-center gap-2 text-white/70 transition-colors hover:text-white"
        >
          <MailIcon />
          <span className="hidden text-[11px] font-medium tracking-wide md:inline">
            {siteConfig.contact.email}
          </span>
        </a>

        <div className="hidden h-4 w-px bg-white/15 md:block" aria-hidden />

        <p className="min-w-0 flex-1 text-center text-[11px] font-semibold uppercase tracking-[0.06em] text-white/90 sm:tracking-[0.1em]">
          Koda <span className="text-white">{PROMO_CODE}</span> za{" "}
          {PROMO_PERCENT}&nbsp;% popust
        </p>

        <div className="hidden h-4 w-px bg-white/15 md:block" aria-hidden />

        <a
          href={siteConfig.contact.phoneHref}
          aria-label={`Telefon: ${siteConfig.contact.phone}`}
          className="group flex shrink-0 items-center gap-2 text-white/70 transition-colors hover:text-white"
        >
          <PhoneIcon />
          <span className="hidden text-[11px] font-medium tracking-wide sm:inline">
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
