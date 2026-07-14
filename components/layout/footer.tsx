import Link from "next/link";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

const trustItems = [
  { icon: "⭐", label: "Ocena kupcev" },
  { icon: "🚚", label: "Hitra dostava" },
  { icon: "↩️", label: "30 dni za vračilo" },
  { icon: "🔒", label: "Varno plačilo" },
  { icon: "🇸🇮", label: "Slovensko podjetje" },
];

export function Footer() {
  return (
    <footer className="relative bg-midnight text-white">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden
      />

      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-4 py-8 sm:px-6 lg:px-8">
          {trustItems.map((item) => (
            <span
              key={item.label}
              className="flex items-center gap-2 text-sm text-white/55"
            >
              <span aria-hidden>{item.icon}</span>
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 font-display text-sm font-bold text-white ring-1 ring-white/15">
                M
              </span>
              <span className="font-display text-xl font-bold text-white">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              Specialist za lajšanje vsakodnevnih bolečin. Skrbno izbrani
              izdelki za migrene, mišice, sklepe in sprostitev – naravno in
              brez zdravil.
            </p>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="mt-5 inline-block text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {siteConfig.contact.email}
            </a>
          </div>

          <FooterColumn
            className="lg:col-span-2"
            title="Rešitve"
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

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-white/45 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {siteConfig.company.name}. Vse pravice
            pridržane.
          </p>
          <p className="text-center text-xs sm:text-right">{siteConfig.company.address}</p>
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
      <h3 className="section-label mb-4 text-white/40">{title}</h3>
      <ul className="space-y-2.5 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-white/75 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
