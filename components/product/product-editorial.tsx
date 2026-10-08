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
  const primary = photos[0];
  const rest = photos.slice(1, 3);

  return (
    <section className="mt-16 overflow-hidden rounded-[28px] border-[0.5px] border-[var(--color-border)] bg-white md:mt-20">
      <div className="grid lg:grid-cols-2">
        {primary ? (
          <div className="relative min-h-[320px] bg-[var(--color-background-subtle)] lg:min-h-[520px]">
            <Image
              src={primary.src}
              alt={primary.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        ) : null}
        <div className="flex flex-col justify-center px-6 py-10 md:px-10 md:py-14">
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
      {rest.length > 0 && (
        <div className="grid border-t border-[var(--color-border)] sm:grid-cols-2">
          {rest.map((image) => (
            <div
              key={image.src}
              className="relative aspect-[16/10] bg-[var(--color-background-subtle)]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
