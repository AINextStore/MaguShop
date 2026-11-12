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
        <header className="mb-8 max-w-2xl md:mb-10">
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--color-text-primary)] md:text-4xl">
            Blagajna
          </h1>
          <p className="mt-2 text-[var(--color-text-secondary)]">
            Kontakt, dostava in plačilo – vse na eni strani
          </p>
        </header>
        <CheckoutForm standalone />
      </Container>
    </div>
  );
}
