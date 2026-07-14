import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Naročilo uspešno | Magu Shop",
  description: "Hvala za vaše naročilo.",
  path: "/narocilo-uspesno/",
  noIndex: true,
});

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;

  return (
    <div className="premium-page min-h-screen">
      <Container className="py-16 md:py-24">
        <div className="card-premium mx-auto max-w-xl rounded-3xl p-10 text-center md:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-700">
            <Icon name="check" size={28} strokeWidth={2.5} />
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold text-brand-900">
            Hvala za naročilo!
          </h1>
          <p className="mt-3 text-brand-600">
            Vaše naročilo je bilo uspešno oddano. Potrditev boste prejeli na
            e-poštni naslov.
          </p>
          {order && (
            <p className="mt-5 rounded-2xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-800">
              Številka naročila: <span className="font-bold">{order}</span>
            </p>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/trgovina/">
              <Button size="lg">Nadaljuj z nakupovanjem</Button>
            </Link>
            <Link href="/">
              <Button variant="outline" size="lg">
                Nazaj na domačo stran
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
