"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
  const [lightbox, setLightbox] = useState<number | null>(null);
  const count = images.length;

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
      <div className="min-w-0 w-full">
        <div
          className={cn(
            "grid w-full gap-2",
            count === 1 ? "grid-cols-1" : "grid-cols-2",
          )}
        >
          {images.map((image, index) => {
            const extra = count > 4 && index === 3 ? count - 4 : 0;
            return (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => setLightbox(index)}
                className={cn(
                  "relative aspect-square w-full min-w-0 overflow-hidden rounded-[18px] bg-[var(--color-background-subtle)]",
                  count > 4 && index >= 4 && "hidden",
                  count === 3 && index === 0 && "col-span-2",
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
                  <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-3xl font-semibold tracking-[-0.03em] text-white">
                    +{extra}
                  </span>
                )}
              </button>
            );
          })}
        </div>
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
  if (!image.src) return null;

  return (
    <Image
      src={image.src}
      alt={alt}
      fill
      unoptimized
      priority={priority}
      sizes={sizes}
      className="object-contain"
    />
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
            unoptimized
            sizes="100vw"
            className={cn(
              "h-auto max-h-[80vh] w-full max-w-full object-contain transition-transform",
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
