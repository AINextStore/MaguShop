import Link from "next/link";
import { ReturnForm } from "@/components/returns/return-form";
import { Container } from "@/components/ui/container";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Obrazec za reklamacije in vračila | Magu Shop",
  description:
    "Oddajte zahtevek za vračilo kupnine, menjavo ali reklamacijo izdelka Magu Shop.",
  path: "/obrazec-za-reklamacije/",
});

export default function ReturnRequestPage() {
  return (
    <div className="premium-page min-h-screen">
      <Container className="py-12 md:py-20">
        <header className="page-header max-w-2xl">
          <p className="section-label">Vračila</p>
          <h1 className="section-title text-[var(--color-text-primary)]">
            Obrazec za reklamacije in vračila
          </h1>
          <p className="mt-4 text-lg text-[var(--color-text-secondary)]">
            Izpolnite zahtevek za vračilo kupnine, menjavo ali reklamacijo.
            Pravila so na strani{" "}
            <Link
              href="/reklamacije-in-vracila/"
              className="font-semibold text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-2 hover:decoration-[var(--color-accent)]"
            >
              Reklamacije in vračila
            </Link>
            .
          </p>
        </header>

        <div className="mt-12 max-w-3xl">
          <ReturnForm />
        </div>
      </Container>
    </div>
  );
}
