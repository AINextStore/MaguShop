import Link from "next/link";
import { MaguLogo } from "@/components/brand/magu-logo";
import { CookieSettingsButton } from "@/components/layout/cookie-settings-button";
import { PaymentMethodsBar } from "@/components/trust/payment-methods-bar";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function Footer({
  shopCategories = [],
}: {
  shopCategories?: Array<{ name: string; slug: string }>;
}) {
  // A category with the same name as a fixed link would list it twice.
  const fixedLabels = new Set<string>(
    footerNav.shop.map((link) => link.label.toLowerCase()),
  );
  const shopLinks = [
    ...footerNav.shop,
    ...shopCategories
      .filter((category) => !fixedLabels.has(category.name.toLowerCase()))
      .map((category) => ({
        label: category.name,
        href: `/product-category/${category.slug}/`,
      })),
  ];
  // The company name already ends with a full stop ("s.p.").
  const companyName = siteConfig.company.name.replace(/\.$/, "");
  return (
    <footer className="relative bg-midnight text-white">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <MaguLogo variant="on-dark" className="text-white" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              {siteConfig.description}
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-block text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                {siteConfig.contact.phone}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-block text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                {siteConfig.contact.email}
              </a>
            </div>
            <PaymentMethodsBar variant="dark" className="mt-8" />
          </div>

          <FooterColumn
            className="lg:col-span-2"
            title="Trgovina"
            links={shopLinks}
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
          >
            <CookieSettingsButton className="text-left text-white/75 transition-colors hover:text-white" />
          </FooterColumn>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-white/45 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {companyName}. Vse pravice pridržane.
          </p>
          <p className="text-center text-xs sm:text-right">
            {siteConfig.company.address}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  className,
  children,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
  className?: string;
  /** Extra last entry that is not a link, e.g. a button. */
  children?: React.ReactNode;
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
        {children && <li>{children}</li>}
      </ul>
    </div>
  );
}
