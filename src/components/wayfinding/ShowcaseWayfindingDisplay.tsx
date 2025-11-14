import React from "react";
import { DirectionalArrow, Direction } from "./DirectionalArrows";
import { ShowcaseIcon, ShowcaseIconType } from "./ShowcaseIcons";

export interface Destination {
  id: string;
  name: string;
  direction: Direction;
  iconType: ShowcaseIconType;
  floor: string;
}

interface WayfindingDisplayProps {
  destinations: Destination[];
  maxDestinations?: 1 | 2 | 4;
}

export const ShowcaseWayfindingDisplay: React.FC<WayfindingDisplayProps> = ({
  destinations,
  maxDestinations = 4,
}) => {
  // Limit destinations to maxDestinations
  const displayedDestinations = destinations.slice(0, maxDestinations);

  // Determine grid layout based on number of destinations
  const getGridLayout = () => {
    const count = displayedDestinations.length;
    if (count <= 1) return "grid-rows-1";
    if (count <= 2) return "grid-rows-2";
    return "grid-rows-4";
  };

  const getDirectionalArrowSize = () => {
    const count = displayedDestinations.length;
    if (count <= 1) return "w-[10vh] h-[10vh]";
    if (count <= 2) return "w-[8vh] h-[8vh]";
    return "w-[7vh] h-[7vh]";
  };

  const getTextSize = () => {
    const count = displayedDestinations.length;
    // if (count <= 1) return "text-[clamp(4rem,10vw,10rem)]";
    if (count <= 2) return "text-[clamp(3.5rem,9vw,9rem)]";
    return "text-[clamp(3rem,8vw,8rem)]";
  };

  const getShowcaseIconSize = () => {
    const count = displayedDestinations.length;
    if (count <= 1) return "w-[9vh] h-[9vh]";
    if (count <= 2) return "w-[8vh] h-[8vh]";
    return "w-[6vh] h-[6vh]";
  };

  // Determine spacing based on number of destinations
  const getSpacing = () => {
    const count = displayedDestinations.length;
    if (count <= 1) return "py-6";
    if (count <= 2) return "py-4";
    return "py-2";
  };

  return (
    <div className="flex flex-col min-h-screen bg-background p-8">
      {/* Header */}
      <div className="mb-4">
        <div className="bg-nus text-zone-foreground px-8 py-6 rounded-lg shadow-lg">
          <h1 className="text-5xl font-bold text-center">
            EDIC Project Showcase
          </h1>
        </div>
      </div>

      {/* Destinations Grid */}
      <div className={`flex-1 grid ${getGridLayout()} gap-6`}>
        {displayedDestinations.map((destination) => (
          <div
            key={destination.id}
            className={`bg-destination border-2 border-destination-border rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 ${getSpacing()} flex items-center h-full`}
          >
            <div className="flex items-center justify-between px-8 w-full">
              {/* Direction Arrow */}
              <div className="flex-shrink-0 mr-6 flex flex-col items-center">
                <DirectionalArrow
                  direction={destination.direction}
                  className={`text-primary ${getDirectionalArrowSize()}`}
                />
              </div>

              {/* Destination Name */}
              <div
                className={`flex-1 ${getTextSize()} font-semibold text-foreground text-left`}
              >
                {destination.name}
              </div>

              {/* Container for Showcase Icon and Unit Number */}
              <div className="flex-shrink-0 mx-2 flex flex-col items-center">
                {/* Showcase Icon */}
                <ShowcaseIcon
                  type={destination.iconType}
                  className={`${getShowcaseIconSize()}`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
