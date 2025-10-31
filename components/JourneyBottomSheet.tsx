'use client';

import { AnimatePresence, motion } from "framer-motion";
import { Journey } from "../data/journeys";

interface JourneyBottomSheetProps {
  journey?: Journey | null;
  open: boolean;
  onClose: () => void;
  onFocusDestination: (destinationId: string) => void;
}

export function JourneyBottomSheet({
  journey,
  open,
  onClose,
  onFocusDestination
}: JourneyBottomSheetProps) {
  return (
    <AnimatePresence>
      {open && journey && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-40 flex flex-col justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="pointer-events-auto flex-1 bg-slate-900/30" onClick={onClose} />
          <motion.section
            className="pointer-events-auto bottom-sheet glass-panel relative border-t border-borderGray px-6 py-6 shadow-2xl backdrop-blur-lg sm:px-8"
            data-open={open}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}
            aria-label={`${journey.title} details`}
          >
            <div className="mx-auto max-w-5xl">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Journey Overview
                  </p>
                  <h2 className="font-heading text-2xl text-royal">
                    {journey.title}
                  </h2>
                  <p className="text-sm uppercase tracking-wide text-slate-500">
                    {formatDateRange(journey.startDate, journey.endDate)} · {journey.theme}
                  </p>
                </div>
                <button
                  type="button"
                  className="hidden rounded-full bg-royal px-4 py-2 text-sm font-semibold text-white shadow hover:bg-royalLight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
                  onClick={onClose}
                >
                  Close
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                {journey.description}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {journey.destinations.map((destination) => (
                  <button
                    key={destination.id}
                    type="button"
                    onClick={() => onFocusDestination(destination.id)}
                    className="group rounded-2xl border border-borderGray bg-white/90 px-4 py-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-royal hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
                  >
                    <p className="font-heading text-lg text-royal group-hover:text-royalLight">
                      {destination.city}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">
                      {destination.country} · {formatDateRange(destination.startDate, destination.endDate)}
                    </p>
                    <p
                      className="mt-2 text-sm text-slate-600"
                      style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden"
                      }}
                    >
                      {destination.summary}
                    </p>
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="mt-6 inline-flex rounded-full bg-royal px-4 py-2 text-sm font-semibold text-white shadow hover:bg-royalLight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:hidden"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function formatDateRange(start: string, end: string) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
  return `${formatter.format(new Date(start))} – ${formatter.format(new Date(end))}`;
}
