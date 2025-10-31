'use client';

import { useMemo, useState } from "react";
import { categories as categoryList, Destination, Journey, TravelCategory } from "../data/journeys";
import clsx from "clsx";

export interface SidebarDestination {
  destination: Destination;
  journey: Journey;
  year: number;
}

interface SidebarProps {
  activeCategories: TravelCategory[];
  onToggleCategory: (category: TravelCategory) => void;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  onSelectDestination: (destination: Destination, journey: Journey) => void;
  onResetFilters: () => void;
  destinations: SidebarDestination[];
}

export function Sidebar({
  activeCategories,
  onToggleCategory,
  searchQuery,
  onSearchQueryChange,
  onSelectDestination,
  onResetFilters,
  destinations
}: SidebarProps) {
  const [open, setOpen] = useState(true);

  const suggestions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return destinations.slice(0, 6);
    }

    return destinations
      .filter(({ destination }) => {
        const haystack = `${destination.city} ${destination.country}`.toLowerCase();
        return haystack.includes(query);
      })
      .slice(0, 8);
  }, [destinations, searchQuery]);

  return (
    <aside className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="absolute -right-4 top-4 z-20 rounded-full bg-royal px-3 py-1 text-xs font-semibold text-white shadow-lg transition hover:bg-royalLight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
        aria-expanded={open}
        aria-controls="sidebar-panel"
      >
        {open ? "Hide Filters" : "Show Filters"}
      </button>

      <div
        id="sidebar-panel"
        className={clsx(
          "glass-panel scrollbar-thin w-full max-w-xs space-y-6 overflow-y-auto rounded-3xl border border-borderGray px-5 py-6 shadow-card transition-all duration-300 lg:static lg:max-h-none lg:px-6 lg:py-8",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none -translate-x-3 opacity-0 lg:pointer-events-auto lg:opacity-100"
        )}
      >
        <header>
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Navigation
          </p>
          <h1 className="font-heading text-3xl text-royal">
            Royal Journeys
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Explore Mohammad Reza Shah&apos;s international engagements, filter by purpose, or jump straight to a destination.
          </p>
        </header>

        <section aria-labelledby="filter-heading">
          <div className="flex items-center justify-between">
            <p id="filter-heading" className="text-xs uppercase tracking-wide text-slate-500">
              Filter by purpose
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="text-xs font-semibold uppercase tracking-wide text-royal hover:text-royalLight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
            >
              Reset
            </button>
          </div>
          <div className="mt-3 space-y-3">
            {categoryList.map((category) => {
              const active = activeCategories.includes(category.id);
              return (
                <label
                  key={category.id}
                  className={clsx(
                    "flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 transition",
                    active
                      ? "border-royal bg-white shadow"
                      : "border-borderGray bg-white/60 hover:border-royalLight"
                  )}
                >
                  <span className="text-sm font-medium text-slate-700">
                    {category.label}
                  </span>
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() => onToggleCategory(category.id)}
                    className="h-5 w-5 accent-royal"
                  />
                </label>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="search-heading">
          <p id="search-heading" className="text-xs uppercase tracking-wide text-slate-500">
            Destination index
          </p>
          <div className="mt-2 rounded-2xl border border-borderGray bg-white px-4 py-3 shadow-sm focus-within:border-royal focus-within:ring-2 focus-within:ring-royalLight">
            <label htmlFor="destination-search" className="sr-only">
              Search destinations
            </label>
            <input
              id="destination-search"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchQueryChange(event.target.value)}
              placeholder="Search cities or countries"
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>

          <ul className="mt-3 space-y-2">
            {suggestions.map(({ destination, journey, year }) => (
              <li key={destination.id}>
                <button
                  type="button"
                  className="w-full rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-left text-sm text-slate-700 transition hover:-translate-y-0.5 hover:border-royal hover:text-royal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
                  onClick={() => onSelectDestination(destination, journey)}
                >
                  <span className="block font-heading text-lg text-royal">
                    {destination.city}, {destination.country}
                  </span>
                  <span className="block text-xs uppercase tracking-wide text-slate-500">
                    {year} · {journey.title}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </aside>
  );
}
