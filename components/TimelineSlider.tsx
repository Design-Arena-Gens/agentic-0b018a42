'use client';

import { Journey } from "../data/journeys";
import clsx from "clsx";

interface TimelineSliderProps {
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  journeysByYear: Record<number, Journey[]>;
  onSelectJourney: (journey: Journey) => void;
}

export function TimelineSlider({
  min,
  max,
  value,
  onChange,
  journeysByYear,
  onSelectJourney
}: TimelineSliderProps) {
  const years = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  const displayYears = years.filter((year, index) => index % 3 === 0 || year === max || year === min);
  const focusedJourneys = journeysByYear[value] ?? [];

  return (
    <section
      aria-labelledby="timeline-heading"
      className="glass-panel mt-6 rounded-3xl border border-borderGray px-6 py-5 shadow-card lg:px-8"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p id="timeline-heading" className="text-sm uppercase tracking-wide text-slate-500">
            Timeline Filter
          </p>
          <p className="font-heading text-2xl text-royal">
            {value}
          </p>
        </div>
        <div className="flex-1">
          <label htmlFor="year-range" className="sr-only">
            Filter journeys by year
          </label>
          <input
            id="year-range"
            type="range"
            min={min}
            max={max}
            value={value}
            onChange={(event) => onChange(Number(event.target.value))}
            className="w-full"
          />
          <div className="mt-2 flex justify-between text-[11px] uppercase tracking-wide text-slate-500">
            {displayYears.map((year) => (
              <span key={year}>{year}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {focusedJourneys.length === 0 ? (
          <p className="text-sm text-slate-500">
            No documented journeys in this year. Slide to explore other periods.
          </p>
        ) : (
          focusedJourneys.map((journey) => (
            <button
              key={journey.id}
              type="button"
              onClick={() => onSelectJourney(journey)}
              className={clsx(
                "group w-full rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-left shadow transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal sm:w-auto"
              )}
            >
              <p className="font-heading text-lg text-royal group-hover:text-royalLight">
                {journey.title}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">
                {formatRange(journey.startDate, journey.endDate)} · {journey.theme}
              </p>
            </button>
          ))
        )}
      </div>
    </section>
  );
}

function formatRange(start: string, end: string) {
  const startYear = new Date(start).getFullYear();
  const endYear = new Date(end).getFullYear();
  if (startYear === endYear) {
    return `${startYear}`;
  }
  return `${startYear} – ${endYear}`;
}
