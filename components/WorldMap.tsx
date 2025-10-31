'use client';

import { useMemo, useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
  Line
} from "react-simple-maps";
import { Journey, Destination } from "../data/journeys";
import clsx from "clsx";

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface WorldMapProps {
  journeys: Journey[];
  selectedJourneyId?: string;
  selectedDestinationId?: string;
  highlightedDestinationId?: string;
  onSelectDestination: (destination: Destination) => void;
  onSelectJourney: (journey: Journey) => void;
}

interface MapDestination {
  journeyId: string;
  journeyTitle: string;
  journeyCategory: Journey["category"];
  destination: Destination;
  dateLabel: string;
}

const tooltipBg = "rgba(30, 58, 138, 0.85)";

export function WorldMap({
  journeys,
  selectedJourneyId,
  selectedDestinationId,
  highlightedDestinationId,
  onSelectDestination,
  onSelectJourney
}: WorldMapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const destinations = useMemo<MapDestination[]>(() => {
    return journeys.flatMap((journey) =>
      journey.destinations.map((destination) => ({
        journeyId: journey.id,
        journeyTitle: journey.title,
        journeyCategory: journey.category,
        destination,
        dateLabel: formatDateRange(destination.startDate, destination.endDate)
      }))
    );
  }, [journeys]);

  return (
    <div className="relative h-full rounded-3xl border border-borderGray bg-cream shadow-inner">
      <ComposableMap
        projectionConfig={{ scale: 160 }}
        className="h-full w-full"
        style={{
          backgroundColor: "#F9F6F0"
        }}
      >
        <ZoomableGroup minZoom={0.7} maxZoom={3} translateExtent={[[-180, -90], [180, 90]]}>
          <Geographies geography={geoUrl}>
            {({ geographies }: { geographies: any[] }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#F9F6F0"
                  stroke="#D1D5DB"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { outline: "none", fill: "#F3EFE6" },
                    pressed: { outline: "none", fill: "#EDE8DC" }
                  }}
                />
              ))
            }
          </Geographies>

          {journeys.map((journey) => {
            const pairs = createPairs(journey.destinations);
            return pairs.map(([from, to], index) => (
              <Line
                key={`${journey.id}-${from.id}-${to.id}-${index}`}
                coordinates={[from.coordinates, to.coordinates]}
                stroke="#60A5FA"
                strokeWidth={selectedJourneyId === journey.id ? 3.5 : 2.2}
                strokeLinecap="round"
                className="route-line"
                onClick={() => onSelectJourney(journey)}
                style={{
                  cursor: "pointer",
                  opacity: 0.88,
                  pointerEvents: "stroke"
                }}
              />
            ));
          })}

          {destinations.map(({ destination, journeyId, journeyTitle, dateLabel }) => {
            const isSelected = selectedDestinationId === destination.id;
            const isHighlighted =
              highlightedDestinationId === destination.id || hoveredId === destination.id;

            return (
              <Marker
                key={destination.id}
                coordinates={destination.coordinates}
                onMouseEnter={() => setHoveredId(destination.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === destination.id ? null : prev))}
              >
                <g className="flex items-center justify-center">
                  <button
                    type="button"
                    aria-label={`${destination.city}, ${destination.country} - ${journeyTitle}`}
                    onClick={() => onSelectDestination(destination)}
                    className={clsx(
                      "pulse-marker grid h-5 w-5 place-items-center rounded-full border-2 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal",
                      isSelected ? "border-royal bg-royal" : "border-royal bg-royalLight"
                    )}
                  >
                    <span
                      className={clsx(
                        "inline-block h-1.5 w-1.5 rounded-full",
                        isSelected ? "bg-cream" : "bg-royal"
                      )}
                    />
                  </button>

                  {(isHighlighted || isSelected) && (
                    <g transform="translate(12, -12)">
                      <rect
                        x={0}
                        y={-34}
                        rx={6}
                        width={200}
                        height={52}
                        fill={tooltipBg}
                        opacity={0.95}
                      />
                      <text
                        x={12}
                        y={-15}
                        fill="#F9F6F0"
                        fontSize={12}
                        fontFamily="var(--font-body)"
                      >
                        {destination.city}, {destination.country}
                      </text>
                      <text
                        x={12}
                        y={0}
                        fill="#DBEAFE"
                        fontSize={11}
                        fontFamily="var(--font-body)"
                      >
                        {dateLabel}
                      </text>
                    </g>
                  )}
                </g>
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>
    </div>
  );
}

function createPairs(destinations: Destination[]) {
  const pairs: [Destination, Destination][] = [];
  for (let i = 0; i < destinations.length - 1; i += 1) {
    pairs.push([destinations[i], destinations[i + 1]]);
  }
  return pairs;
}

function formatDateRange(start: string, end: string) {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  return `${formatter.format(startDate)} – ${formatter.format(endDate)}`;
}
