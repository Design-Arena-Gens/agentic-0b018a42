'use client';

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import clsx from "clsx";

interface GalleryCarouselProps {
  images: string[];
  alt: string;
}

export function GalleryCarousel({ images, alt }: GalleryCarouselProps) {
  const [index, setIndex] = useState(0);

  if (images.length === 0) {
    return null;
  }

  const advance = (direction: 1 | -1) => {
    setIndex((prev) => {
      const next = prev + direction;
      if (next < 0) {
        return images.length - 1;
      }
      if (next >= images.length) {
        return 0;
      }
      return next;
    });
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-borderGray bg-white">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={images[index]}
          className="relative h-52 w-full sm:h-64"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <Image
            src={images[index]}
            alt={alt}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover"
            priority={index === 0}
          />
        </motion.div>
      </AnimatePresence>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => advance(-1)}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-royal px-3 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-royalLight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Previous photograph"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => advance(1)}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-royal px-3 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-royalLight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Next photograph"
          >
            ›
          </button>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {images.map((image, dotIndex) => (
              <button
                key={image}
                type="button"
                aria-label={`View photograph ${dotIndex + 1}`}
                className={clsx(
                  "h-2 w-2 rounded-full transition",
                  dotIndex === index ? "bg-white" : "bg-white/50"
                )}
                onClick={() => setIndex(dotIndex)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
