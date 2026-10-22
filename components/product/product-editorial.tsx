import Image from "next/image";
import type { ProductLook } from "@/config/product-looks";

export function ProductEditorial({
  name,
  look,
  images,
}: {
  name: string;
  look: ProductLook;
  images: Array<{ src: string; alt: string }>;
}) {
  const photos = images.filter((image) => image.src);
  const support = photos[1] ?? photos[2] ?? photos[3] ?? photos[0];

  return (
    <section className="mt-10 overflow-hidden rounded-[28px] border-[0.5px] border-[var(--color-border)] bg-white md:mt-16">
      <div className="grid md:grid-cols-2">
        {support ? (
          <div className="relative order-2 aspect-square bg-[var(--color-background-subtle)] md:order-1">
            <Image
              src={support.src}
              alt={support.alt || name}
              fill
              unoptimized
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        ) : null}
        <div className="order-1 flex flex-col justify-center px-6 py-8 md:order-2 md:px-10 md:py-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
            O izdelku
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--color-text-primary)]">
            {name}
          </h2>
          <p className="mt-5 text-base leading-[1.7] text-[var(--color-text-secondary)]">
            {look.lead}
          </p>
          <p className="mt-4 text-base leading-[1.7] text-[var(--color-text-secondary)]">
            {look.detail}
          </p>
        </div>
      </div>
    </section>
  );
}
