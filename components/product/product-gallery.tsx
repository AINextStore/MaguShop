"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";
import type { WCImage } from "@/lib/woocommerce/types";

interface ProductGalleryProps {
  images: WCImage[];
  productName: string;
  /** Short, non-medical fragment used in alt text. */
  caption?: string;
}

function imageAlt(
  productName: string,
  caption: string | undefined,
  index: number,
  total: number,
) {
  const detail = caption?.trim() || "Fotografija izdelka";
  const place = total > 1 ? ` Pogled ${index + 1} od ${total}.` : "";
  return `${productName}. ${detail}.${place}`;
}

export function ProductGallery({
  images,
  productName,
  caption,
}: ProductGalleryProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const count = images.length;

  const stepSize = () => {
    const el = scrollerRef.current;
    const child = el?.querySelector("button");
    if (!el || !child) return el?.clientWidth ?? 1;
    return child.getBoundingClientRect().width + 8;
  };

  const onScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || window.matchMedia("(min-width: 768px)").matches) return;
    const step = stepSize();
    if (step <= 0) return;
    const index = Math.round(el.scrollLeft / step);
    setActive(Math.min(count - 1, Math.max(0, index)));
  }, [count]);

  const scrollTo = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({ left: index * stepSize(), behavior: "smooth" });
  };

  if (count === 0) {
    return (
      <div
        className="aspect-square rounded-[18px] bg-[var(--color-background-subtle)]"
        aria-hidden
      />
    );
  }

  return (
    <>
      <div className="min-w-0">
        <div
          ref={scrollerRef}
          onScroll={onScroll}
          className={cn(
            "flex snap-x snap-mandatory gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            "md:grid md:snap-none md:overflow-visible",
            count === 1 ? "md:grid-cols-1" : "md:grid-cols-2",
          )}
        >
          {images.map((image, index) => {
            const extra = count > 4 && index === 3 ? count - 4 : 0;
            return (
              <button
                key={`${image.id}-${index}`}
                type="button"
                onClick={() => setLightbox(index)}
                className={cn(
                  "relative aspect-square w-full shrink-0 snap-center overflow-hidden rounded-[18px] bg-[var(--color-background-subtle)]",
                  count > 4 && index >= 4 && "md:hidden",
                  count === 3 && index === 0 && "md:col-span-2",
                )}
                aria-label={
                  extra > 0
                    ? `Odpri vse slike, še ${extra}`
                    : `Povečaj sliko ${index + 1}`
                }
              >
                <FrameImage
                  image={image}
                  alt={imageAlt(productName, caption, index, count)}
                  priority={index === 0}
                  sizes={
                    count === 1 || (count === 3 && index === 0)
                      ? "(max-width: 768px) 100vw, 576px"
                      : "(max-width: 768px) 100vw, 284px"
                  }
                />
                {extra > 0 && (
                  <span className="absolute inset-0 hidden items-center justify-center bg-black/45 text-3xl font-semibold tracking-[-0.03em] text-white md:flex">
                    +{extra}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {count > 1 && (
          <div className="mt-3 flex justify-center gap-1.5 md:hidden">
            {images.map((image, index) => (
              <button
                key={`dot-${image.id}-${index}`}
                type="button"
                aria-label={`Slika ${index + 1}`}
                onClick={() => scrollTo(index)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  index === active
                    ? "w-5 bg-[var(--color-accent)]"
                    : "w-1.5 bg-[var(--color-text-primary)]/25",
                )}
              />
            ))}
          </div>
        )}
      </div>

      {lightbox != null && (
        <Lightbox
          images={images}
          index={lightbox}
          productName={productName}
          caption={caption}
          onClose={() => setLightbox(null)}
          onIndex={setLightbox}
        />
      )}
    </>
  );
}

function FrameImage({
  image,
  alt,
  priority,
  sizes,
}: {
  image: WCImage;
  alt: string;
  priority?: boolean;
  sizes: string;
}) {
  const [natural, setNatural] = useState<{ w: number; h: number } | null>(
    image.width && image.height ? { w: image.width, h: image.height } : null,
  );

  return (
    <span className="absolute inset-0 flex items-center justify-center">
      <Image
        src={image.src}
        alt={alt}
        width={image.width && image.width > 0 ? image.width : 800}
        height={image.height && image.height > 0 ? image.height : 800}
        priority={priority}
        sizes={sizes}
        className="object-contain"
        style={{
          width: "auto",
          height: "auto",
          maxWidth: natural ? `min(100%, ${natural.w}px)` : "100%",
          maxHeight: natural ? `min(100%, ${natural.h}px)` : "100%",
        }}
        onLoad={(event) => {
          if (natural) return;
          const img = event.currentTarget;
          if (img.naturalWidth > 0) {
            setNatural({ w: img.naturalWidth, h: img.naturalHeight });
          }
        }}
      />
    </span>
  );
}

function Lightbox({
  images,
  index,
  productName,
  caption,
  onClose,
  onIndex,
}: {
  images: WCImage[];
  index: number;
  productName: string;
  caption?: string;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  const [zoom, setZoom] = useState(false);
  const touchX = useRef<number | null>(null);
  const image = images[index];

  useEffect(() => {
    setZoom(false);
  }, [index]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndex((index + 1) % images.length);
      if (event.key === "ArrowLeft") {
        onIndex((index - 1 + images.length) % images.length);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [images.length, index, onClose, onIndex]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Galerija: ${productName}`}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-full w-full max-w-4xl flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between text-white">
          <p className="text-sm">
            {index + 1} / {images.length}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setZoom((value) => !value)}
              className="rounded-full bg-white/15 px-3 py-1.5 text-sm"
            >
              {zoom ? "Pomanjšaj" : "Povečaj"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-white/15 px-3 py-1.5 text-sm"
            >
              Zapri
            </button>
          </div>
        </div>

        <div
          className={cn(
            "flex min-h-0 flex-1 items-center justify-center overflow-auto",
            zoom ? "cursor-zoom-out" : "cursor-zoom-in",
          )}
          onClick={() => setZoom((value) => !value)}
          onTouchStart={(event) => {
            touchX.current = event.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchX.current == null || images.length < 2) return;
            const delta = (event.changedTouches[0]?.clientX ?? 0) - touchX.current;
            if (delta > 40) onIndex((index - 1 + images.length) % images.length);
            if (delta < -40) onIndex((index + 1) % images.length);
            touchX.current = null;
          }}
        >
          <Image
            src={image.src}
            alt={imageAlt(productName, caption, index, images.length)}
            width={image.width && image.width > 0 ? image.width : 1600}
            height={image.height && image.height > 0 ? image.height : 1600}
            sizes="100vw"
            className={cn(
              "h-auto max-h-[80vh] w-auto max-w-full object-contain transition-transform",
              zoom && "max-h-none scale-150",
            )}
          />
        </div>

        {images.length > 1 && (
          <div className="mt-3 flex justify-between">
            <button
              type="button"
              onClick={() => onIndex((index - 1 + images.length) % images.length)}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold"
            >
              Prejšnja
            </button>
            <button
              type="button"
              onClick={() => onIndex((index + 1) % images.length)}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold"
            >
              Naslednja
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
