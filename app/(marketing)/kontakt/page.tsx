import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import type { IconName } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Kontakt | Magu Shop",
  description:
    "Stopite v stik z Magu Shop. Pišite nam za vprašanja o izdelkih, naročilih ali dostavi.",
  path: "/kontakt/",
});

const contactInfo: Array<{
  icon: IconName;
  label: string;
  value: string;
  href?: string;
}> = [
  {
    icon: "mail",
    label: "E-pošta",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    icon: "map-pin",
    label: "Naslov",
    value: siteConfig.company.address,
  },
  {
    icon: "clock",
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
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={item.icon} size={20} />
                </span>
                <p className="section-label mt-4 text-brand-400">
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

            <div className="card-premium rounded-2xl bg-brand-700 p-5 text-white">
              <p className="font-display font-bold">Reklamacije in vračila</p>
              <p className="mt-2 text-sm text-brand-100">
                Za vračilo ali reklamacijo uporabite naš{" "}
                <a
                  href="https://docs.google.com/forms/d/1lWCoYkquaMwg_gzqAFSp3fxkWmMh1jKgxZmc7rqbe0U/edit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  obrazec
                </a>{" "}
                ali pišite na info@magushop.si.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
