import { CheckoutForm } from "@/components/checkout/checkout-form";
import { Container } from "@/components/ui/container";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Blagajna | Magu Shop",
  description: "Dokončajte nakup varno in hitro.",
  path: "/checkout/",
  noIndex: true,
});

export default function CheckoutPage() {
  return (
    <div className="premium-page min-h-screen">
      <Container className="py-10 md:py-16">
        <header className="page-header mb-10 max-w-2xl">
          <p className="section-label text-[var(--color-accent)]">
            Varen nakup
          </p>
          <h1 className="section-title text-[var(--color-text-primary)]">
            Blagajna
          </h1>
          <p className="mt-2 text-[var(--color-text-secondary)]">
            Vse na eni strani – kontakt, dostava in plačilo
          </p>
        </header>
        <CheckoutForm />
      </Container>
    </div>
  );
}
