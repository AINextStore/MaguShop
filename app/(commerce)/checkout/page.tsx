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
          <p className="section-label">Varen nakup</p>
          <h1 className="section-title text-brand-900">Blagajna</h1>
          <p className="mt-2 text-brand-500">
            Dokončajte naročilo v 3 preprostih korakih
          </p>
        </header>
        <CheckoutForm />
      </Container>
    </div>
  );
}
