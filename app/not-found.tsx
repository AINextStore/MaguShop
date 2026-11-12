import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <div className="premium-page min-h-[60vh]">
      <Container className="flex flex-col items-center py-24 text-center">
        <p className="font-display text-7xl font-bold text-brand-200" aria-hidden>
          404
        </p>
        <p className="section-label mt-6 text-brand-400">Napaka</p>
        <h1 className="section-title mt-2 text-brand-900">
          Stran ni bila najdena
        </h1>
        <p className="mt-4 max-w-md text-brand-600">
          Stran, ki jo iščete, ne obstaja ali je bila premaknjena.
        </p>
        <Link href="/" className="mt-10">
          <Button size="lg">Nazaj na začetno stran</Button>
        </Link>
      </Container>
    </div>
  );
}
