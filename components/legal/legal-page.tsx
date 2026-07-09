import Link from "next/link";
import { Container } from "@/components/ui/container";
import { buildPageMetadata } from "@/lib/seo/metadata";
import type { LegalPageContent } from "@/lib/legal/types";

interface LegalPageProps {
  content: LegalPageContent;
}

export function buildLegalMetadata(content: LegalPageContent) {
  return buildPageMetadata({
    title: `${content.title} | Magu Shop`,
    description: content.description,
    path: content.path,
  });
}

export function LegalPage({ content }: LegalPageProps) {
  return (
    <div className="premium-page min-h-screen">
      <Container className="py-12 md:py-20">
        <nav className="mb-8 text-sm text-brand-400">
          <Link href="/" className="transition-colors hover:text-brand-700">
            Domov
          </Link>
          <span className="mx-2">/</span>
          <span className="text-brand-700">{content.title}</span>
        </nav>

        <header className="page-header max-w-3xl">
          <p className="section-label">Pravne informacije</p>
          <h1 className="section-title text-brand-900">{content.title}</h1>
          {content.updatedAt && (
            <p className="mt-3 text-sm text-brand-400">
              Nazadnje posodobljeno: {content.updatedAt}
            </p>
          )}
        </header>

        <article className="prose-legal mt-10 max-w-3xl">
          {content.sections.map((section, index) => (
            <section key={section.id ?? section.title ?? index} className="mb-10">
              {section.title && (
                <h2 className="font-display mb-4 text-xl font-bold text-brand-900">
                  {section.title}
                </h2>
              )}
              <div
                className="legal-content space-y-4 text-brand-600 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: section.content }}
              />
            </section>
          ))}
        </article>

        <footer className="mt-12 border-t border-brand-100 pt-8">
          <p className="text-sm text-brand-500">
            Vprašanja? Pišite na{" "}
            <a
              href="mailto:info@magushop.si"
              className="font-medium text-brand-700 hover:underline"
            >
              info@magushop.si
            </a>{" "}
            ali obiščite{" "}
            <Link href="/kontakt/" className="font-medium text-brand-700 hover:underline">
              kontaktno stran
            </Link>
            .
          </p>
        </footer>
      </Container>
    </div>
  );
}
