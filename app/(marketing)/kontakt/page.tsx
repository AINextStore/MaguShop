import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Kontakt | Magu Shop",
  description:
    "Stopite v stik z Magu Shop. Pišite nam za vprašanja o izdelkih, naročilih ali dostavi.",
  path: "/kontakt/",
});

const contactInfo = [
  {
    icon: "phone" as const,
    label: "Telefon",
    value: siteConfig.contact.phone,
    href: siteConfig.contact.phoneHref,
  },
  {
    icon: "mail" as const,
    label: "E-pošta",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    icon: "pin" as const,
    label: "Naslov",
    value: siteConfig.company.address,
  },
  {
    icon: "clock" as const,
    label: "Odzivni čas",
    value: "Običajno v 24 urah (delovni dni)",
  },
];

export default function ContactPage() {
  return (
    <div className="premium-page min-h-screen">
      <Container className="py-12 md:py-20">
        <header className="page-header max-w-2xl">
          <p className="section-label">Stik</p>
          <h1 className="section-title text-brand-900">
            Kontaktirajte nas
          </h1>
          <p className="mt-4 text-lg text-brand-600">
            Imate vprašanje o izdelku, naročilu ali dostavi? Z veseljem vam
            pomagamo.
          </p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-5 lg:gap-12">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          <aside className="space-y-4 lg:col-span-2">
            {contactInfo.map((item) => (
              <div key={item.label} className="card-premium rounded-2xl p-5">
                <ContactMark name={item.icon} />
                <p className="section-label mt-4 text-[var(--color-text-secondary)]">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-1 block font-medium text-brand-800 transition-colors hover:text-brand-600"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-1 font-medium text-brand-800">{item.value}</p>
                )}
              </div>
            ))}

            <div className="card-premium rounded-2xl p-5">
              <p className="font-semibold text-[var(--color-text-primary)]">
                Reklamacije in vračila
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                Za vračilo ali reklamacijo uporabite naš{" "}
                <a
                  href="https://docs.google.com/forms/d/1lWCoYkquaMwg_gzqAFSp3fxkWmMh1jKgxZmc7rqbe0U/edit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-2 hover:decoration-[var(--color-accent)]"
                >
                  obrazec
                </a>{" "}
                ali pišite na{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-semibold text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-2 hover:decoration-[var(--color-accent)]"
                >
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}

function ContactMark({ name }: { name: "phone" | "mail" | "pin" | "clock" }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-accent)]">
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
        {name === "phone" && (
          <path
            d="M8 3.5h2.2l1.2 3.2-1.6 1a12 12 0 0 0 5.5 5.5l1-1.6 3.2 1.2V15a2.5 2.5 0 0 1-2.7 2.5A14.5 14.5 0 0 1 5.5 6.2 2.5 2.5 0 0 1 8 3.5z"
            {...common}
          />
        )}
        {name === "mail" && (
          <>
            <rect x="3.5" y="5.5" width="17" height="13" rx="2" {...common} />
            <path d="M4 7l8 6 8-6" {...common} />
          </>
        )}
        {name === "pin" && (
          <>
            <path
              d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"
              {...common}
            />
            <circle cx="12" cy="11" r="2" {...common} />
          </>
        )}
        {name === "clock" && (
          <>
            <circle cx="12" cy="12" r="8" {...common} />
            <path d="M12 8v4.5l3 2" {...common} />
          </>
        )}
      </svg>
    </span>
  );
}
