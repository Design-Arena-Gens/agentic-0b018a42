'use client';

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Destination, Journey } from "../data/journeys";
import { GalleryCarousel } from "./GalleryCarousel";

interface DestinationModalProps {
  destination?: Destination;
  journey?: Journey;
  open: boolean;
  onClose: () => void;
}

export function DestinationModal({
  destination,
  journey,
  open,
  onClose
}: DestinationModalProps) {
  return (
    <AnimatePresence>
      {open && destination && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            aria-label="Close destination details"
            onClick={onClose}
          />

          <motion.article
            role="dialog"
            aria-modal="true"
            aria-label={`${destination.city}, ${destination.country} visit details`}
            className="relative z-10 flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-borderGray bg-cream shadow-2xl"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <div className="grid grid-cols-1 gap-0 lg:grid-cols-[2fr,1fr]">
              <div className="relative h-64 w-full overflow-hidden border-b border-borderGray lg:h-full lg:border-b-0 lg:border-r">
                <Image
                  src={destination.mainImage}
                  alt={`${destination.city} main historical photograph`}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent p-6 text-white">
                  <p className="font-heading text-3xl tracking-wide">
                    {destination.city}, {destination.country}
                  </p>
                  <p className="mt-1 text-sm uppercase tracking-widest text-slate-200">
                    {formatDateRange(destination.startDate, destination.endDate)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-6 p-6 lg:p-8">
                {journey && (
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      Journey
                    </p>
                    <p className="font-heading text-lg text-royal">
                      {journey.title}
                    </p>
                  </div>
                )}

                <div>
                  <h3 className="font-heading text-xl text-royal">Visit Summary</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {destination.summary}
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-xl text-royal">Cultural & Political Clout</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {destination.significance}
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-xl text-royal">Key Engagements</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                    {destination.meetings.map((meeting) => (
                      <li key={meeting}>{meeting}</li> // intentionally succinct for screen readers
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="border-t border-borderGray bg-white/80 p-6 lg:px-8 lg:py-7">
              <h3 className="font-heading text-lg text-royal">Swipeable Gallery</h3>
              <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">
                Archival stills documenting the visit
              </p>
              <div className="mt-4">
                <GalleryCarousel images={destination.gallery} alt={destination.city} />
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="absolute right-5 top-5 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-royal shadow hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
            >
              Close
            </button>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function formatDateRange(start: string, end: string) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });
  return `${formatter.format(new Date(start))} – ${formatter.format(new Date(end))}`;
}
