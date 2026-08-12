"use client";

import { useState } from "react";
import { images } from "@/lib/images";

type JourneyImage = {
  src: string;
  alt: string;
  caption: string;
};

function GalleryItem({
  image,
  index,
  onOpen,
}: {
  image: JourneyImage;
  index: number;
  onOpen: (index: number) => void;
}) {
  return (
    <button
      onClick={() => onOpen(index)}
      className="group relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
      aria-label={`View photo: ${image.alt}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      {/* Caption overlay */}
      <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
        <p className="text-white text-sm font-medium">{image.caption}</p>
      </div>
    </button>
  );
}

function Lightbox({
  images: imgs,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  images: JourneyImage[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const img = imgs[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-zinc-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded"
          aria-label="Close photo viewer"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-zinc-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img.src}
            alt={img.alt}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Caption + nav */}
        <div className="flex items-center justify-between mt-4 px-1">
          <button
            onClick={onPrev}
            className="text-zinc-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-1"
            aria-label="Previous photo"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <p className="text-zinc-300 text-sm text-center font-medium">
            {img.caption}{" "}
            <span className="text-zinc-600 text-xs">
              {index + 1} / {imgs.length}
            </span>
          </p>
          <button
            onClick={onNext}
            className="text-zinc-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-1"
            aria-label="Next photo"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function JourneyGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleOpen = (index: number) => setLightboxIndex(index);
  const handleClose = () => setLightboxIndex(null);
  const handlePrev = () =>
    setLightboxIndex((i) =>
      i !== null ? (i - 1 + images.journey.length) % images.journey.length : 0
    );
  const handleNext = () =>
    setLightboxIndex((i) =>
      i !== null ? (i + 1) % images.journey.length : 0
    );

  return (
    <section
      id="journey"
      className="bg-zinc-950 py-24 sm:py-32 border-t border-zinc-900"
      aria-labelledby="journey-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col gap-4 mb-14">
          <div className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            The Journey
          </div>
          <h2
            id="journey-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight"
          >
            From Ideas to Launch.
          </h2>
          <p className="text-zinc-500 text-base max-w-2xl leading-relaxed">
            Every hackathon taught us something. HACKED V1 is the system we
            built from those lessons.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.journey.map((image, index) => (
            <GalleryItem
              key={image.src}
              image={image}
              index={index}
              onOpen={handleOpen}
            />
          ))}
        </div>

        <p className="mt-8 text-xs text-zinc-600 text-center">
          Add your real photos to{" "}
          <code className="text-zinc-500">/public/images/journey/</code>
        </p>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={images.journey}
          index={lightboxIndex}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
}
