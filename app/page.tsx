'use client';

import { useEffect, useMemo, useState } from "react";
import { WorldMap } from "../components/WorldMap";
import { TimelineSlider } from "../components/TimelineSlider";
import { DestinationModal } from "../components/DestinationModal";
import { JourneyBottomSheet } from "../components/JourneyBottomSheet";
import { Sidebar, SidebarDestination } from "../components/Sidebar";
import { journeys as journeyData, Journey, Destination, categories as categoryList, TravelCategory } from "../data/journeys";

const allCategoryIds = categoryList.map((category) => category.id);

export default function Page() {
  const [selectedYear, setSelectedYear] = useState(() => getMaxYear(journeyData));
  const [activeCategories, setActiveCategories] = useState<TravelCategory[]>(allCategoryIds);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [selectedJourney, setSelectedJourney] = useState<Journey | null>(null);
  const [selectedDestinationJourney, setSelectedDestinationJourney] = useState<Journey | null>(null);
  const [highlightedDestinationId, setHighlightedDestinationId] = useState<string | null>(null);

  const destinationIndex = useMemo<SidebarDestination[]>(() => {
    return journeyData.flatMap((journey) =>
      journey.destinations.map((destination) => ({
        destination,
        journey,
        year: new Date(destination.startDate).getFullYear()
      }))
    );
  }, []);

  const filteredJourneys = useMemo(() => {
    const maxYear = selectedYear;
    return journeyData.reduce<Journey[]>((accumulator, journey) => {
      const journeyYear = new Date(journey.startDate).getFullYear();
      if (journeyYear > maxYear) {
        return accumulator;
      }

      const destinations = journey.destinations.filter((destination) =>
        activeCategories.includes(destination.category)
      );

      if (destinations.length === 0) {
        return accumulator;
      }

      accumulator.push({
        ...journey,
        destinations
      });
      return accumulator;
    }, []);
  }, [activeCategories, selectedYear]);

  const timelineJourneysByYear = useMemo(() => {
    return journeyData.reduce<Record<number, Journey[]>>((map, journey) => {
      const year = new Date(journey.startDate).getFullYear();
      if (!map[year]) {
        map[year] = [];
      }
      map[year].push(journey);
      return map;
    }, {});
  }, []);

  useEffect(() => {
    if (
      selectedDestination &&
      !activeCategories.includes(selectedDestination.category)
    ) {
      setSelectedDestination(null);
      setHighlightedDestinationId(null);
    }
  }, [activeCategories, selectedDestination]);

  const minYear = useMemo(() => getMinYear(journeyData), []);
  const maxYear = useMemo(() => getMaxYear(journeyData), []);

  const handleSelectDestination = (destination: Destination, journey: Journey) => {
    setSelectedDestination(destination);
    setSelectedDestinationJourney(journey);
    setHighlightedDestinationId(destination.id);
    const destinationYear = new Date(destination.startDate).getFullYear();
    setSelectedYear(destinationYear);
  };

  const handleResetFilters = () => {
    setActiveCategories(allCategoryIds);
    setSearchQuery("");
  };

  const toggleCategory = (category: TravelCategory) => {
    setActiveCategories((current) => {
      if (current.includes(category)) {
        return current.filter((item) => item !== category);
      }
      return [...current, category];
    });
  };

  const highlightedJourneyId = selectedJourney?.id ?? selectedDestinationJourney?.id ?? undefined;

  return (
    <main className="mx-auto flex min-h-screen max-w-[1440px] flex-col gap-6 px-4 py-8 lg:flex-row lg:gap-8 lg:px-10 lg:py-10">
      <Sidebar
        activeCategories={activeCategories}
        onToggleCategory={toggleCategory}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        onSelectDestination={handleSelectDestination}
        onResetFilters={handleResetFilters}
        destinations={
          searchQuery
            ? destinationIndex.filter(({ destination }) =>
                `${destination.city} ${destination.country}`
                  .toLowerCase()
                  .includes(searchQuery.trim().toLowerCase())
              )
            : destinationIndex
        }
      />

      <div className="flex flex-1 flex-col">
        <section className="relative flex flex-1 flex-col rounded-3xl bg-cream p-4 shadow-card lg:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-baseline lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Interactive Atlas
              </p>
              <h2 className="font-heading text-4xl text-royal">
                Mapping Royal Diplomacy
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
                Hover or tap the pulsing markers to uncover historic meetings. Dotted paths animate each journey&apos;s sequence as you scrub through time.
              </p>
            </div>
          </div>
          <div className="mt-4 flex-1">
            <WorldMap
              journeys={filteredJourneys}
              selectedJourneyId={highlightedJourneyId}
              selectedDestinationId={selectedDestination?.id ?? undefined}
              highlightedDestinationId={highlightedDestinationId ?? undefined}
              onSelectDestination={(destination) => {
                const journey = journeyData.find((item) =>
                  item.destinations.some((d) => d.id === destination.id)
                );
                if (journey) {
                  handleSelectDestination(destination, journey);
                }
              }}
              onSelectJourney={(journey) => {
                const fullJourney =
                  journeyData.find((item) => item.id === journey.id) ?? journey;
                setSelectedJourney(fullJourney);
                setSelectedDestinationJourney(fullJourney);
              }}
            />
          </div>
        </section>

        <TimelineSlider
          min={minYear}
          max={maxYear}
          value={selectedYear}
          onChange={setSelectedYear}
          journeysByYear={timelineJourneysByYear}
          onSelectJourney={(journey) => {
            const fullJourney =
              journeyData.find((item) => item.id === journey.id) ?? journey;
            setSelectedJourney(fullJourney);
            setSelectedDestinationJourney(fullJourney);
          }}
        />
      </div>

      <DestinationModal
        open={Boolean(selectedDestination)}
        destination={selectedDestination ?? undefined}
        journey={selectedDestinationJourney ?? undefined}
        onClose={() => {
          setSelectedDestination(null);
          setHighlightedDestinationId(null);
        }}
      />

      <JourneyBottomSheet
        journey={selectedJourney}
        open={Boolean(selectedJourney)}
        onClose={() => setSelectedJourney(null)}
        onFocusDestination={(destinationId) => {
          const journey = journeyData.find((item) =>
            item.destinations.some((destination) => destination.id === destinationId)
          );
          const destination = journey?.destinations.find((dest) => dest.id === destinationId);
          if (destination && journey) {
            handleSelectDestination(destination, journey);
          }
        }}
      />
    </main>
  );
}

function getMinYear(journeys: Journey[]) {
  return journeys.reduce((min, journey) => {
    const year = new Date(journey.startDate).getFullYear();
    return year < min ? year : min;
  }, Infinity);
}

function getMaxYear(journeys: Journey[]) {
  return journeys.reduce((max, journey) => {
    const year = new Date(journey.startDate).getFullYear();
    return year > max ? year : max;
  }, -Infinity);
}
