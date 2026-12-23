"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { getContent } from "@/lib/content";
import { galleryThumbSrc } from "@/lib/content.shared";
import type { Locale } from "@/lib/i18n";

type GalleryProps = {
  locale: Locale;
};

export function Gallery({ locale }: GalleryProps) {
  const { galleryImages, ui } = getContent(locale);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const isOpen = activeIndex !== null;
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveIndex(null);
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (step !== 0) {
        setActiveIndex((current) =>
          current === null ? null : (current + step + galleryImages.length) % galleryImages.length
        );
      }
    }

    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, [isOpen, galleryImages.length]);

  const showNext = () =>
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % galleryImages.length
    );
  const showPrev = () =>
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + galleryImages.length) % galleryImages.length
    );

  return (
    <section className="py-24 sm:py-32 bg-cream-soft">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={ui.galleryEyebrow}
          title={ui.galleryTitle}
          description={ui.galleryDescription}
        />

        {/* Layout a cascata (CSS columns, non grid): righe di altezza
            uniforme non hanno senso con foto di orientamento diverso, e le
            colonne ridistribuiscono da sole ogni card nella colonna più
            corta. `break-inside-avoid` impedisce a una card di spezzarsi fra
            due colonne. */}
        <div className="columns-2 gap-4 sm:columns-3 sm:gap-6 lg:columns-4">
          {galleryImages.map((image, index) => (
            <button
              key={image.alt}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative mb-4 block w-full overflow-hidden rounded-sm break-inside-avoid sm:mb-6"
            >
              {image.src ? (
                <Image
                  src={galleryThumbSrc(image.src)}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <ImagePlaceholder
                  label=""
                  className="w-full"
                  style={{ aspectRatio: `${image.width} / ${image.height}` }}
                />
              )}
              <div className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-200 group-hover:bg-ink/30 group-hover:opacity-100">
                <ZoomIn className="h-6 w-6 text-cream" strokeWidth={1.5} />
              </div>
            </button>
          ))}
        </div>
      </Container>

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={ui.galleryTitle}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 px-4"
          onClick={() => setActiveIndex(null)}
        >
          {/* `z-10` sui tre pulsanti: la foto è `relative` e viene dopo nel
              DOM, quindi sugli schermi stretti copriva la freccia sinistra. */}
          <button
            ref={closeButtonRef}
            type="button"
            aria-label={ui.galleryCloseLabel}
            className="absolute top-6 right-6 z-10 cursor-pointer rounded-full bg-ink/50 p-1 text-cream"
            onClick={() => setActiveIndex(null)}
          >
            <X className="h-7 w-7" />
          </button>

          <button
            type="button"
            aria-label={ui.galleryPrevLabel}
            className="absolute left-4 z-10 cursor-pointer rounded-full bg-ink/50 p-1 text-cream sm:left-8"
            onClick={(event) => {
              event.stopPropagation();
              showPrev();
            }}
          >
            <ChevronLeft className="h-8 w-8" />
          </button>

          <div
            className="relative max-h-[85dvh] w-full max-w-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            {galleryImages[activeIndex].src ? (
              <Image
                src={galleryImages[activeIndex].src}
                alt={galleryImages[activeIndex].alt}
                width={galleryImages[activeIndex].width}
                height={galleryImages[activeIndex].height}
                className="h-auto max-h-[85dvh] w-full object-contain"
              />
            ) : (
              <ImagePlaceholder className="aspect-[4/3] w-full" />
            )}
          </div>

          <button
            type="button"
            aria-label={ui.galleryNextLabel}
            className="absolute right-4 z-10 cursor-pointer rounded-full bg-ink/50 p-1 text-cream sm:right-8"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
          >
            <ChevronRight className="h-8 w-8" />
          </button>
        </div>
      )}
    </section>
  );
}
