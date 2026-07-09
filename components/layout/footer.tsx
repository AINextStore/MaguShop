import Link from "next/link";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-brand-950 via-midnight to-midnight-elevated text-brand-100">
      <div
        className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-copper-500/8 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-64 w-64 rounded-full bg-accent/6 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-copper-400/25 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-950 font-display text-sm font-bold text-white shadow-lg shadow-black/25">
                M
              </span>
              <span className="font-display text-xl font-bold text-white">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-300/90">
              {siteConfig.description}
            </p>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="mt-5 inline-block text-sm font-medium text-copper-200 transition-colors hover:text-copper-100"
            >
              {siteConfig.contact.email}
            </a>
          </div>

          <FooterColumn
            className="lg:col-span-2"
            title="Trgovina"
            links={footerNav.shop}
          />
          <FooterColumn
            className="lg:col-span-2"
            title="Podjetje"
            links={footerNav.company}
          />
          <FooterColumn
            className="lg:col-span-4"
            title="Pravne informacije"
            links={footerNav.legal}
          />
        </div>
      </div>

      <div className="relative border-t border-white/8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-7 text-sm text-brand-400 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {siteConfig.company.name}. Vse pravice
            pridržane.
          </p>
          <p className="text-xs text-brand-500/80">{siteConfig.company.address}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  className,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
  className?: string;
}) {
  return (
    <div className={className}>
      <h3 className="section-label mb-5 text-copper-400/70">{title}</h3>
      <ul className="space-y-3 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-brand-300/90 transition-colors hover:text-copper-200"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
