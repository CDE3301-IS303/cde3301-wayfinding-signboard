import React from "react";
import { DirectionalArrow, Direction } from "./DirectionalArrows";
import { MedicalIcon, MedicalIconType } from "./MedicalIcons";

export interface Destination {
  id: string;
  name: string;
  direction: Direction;
  iconType: MedicalIconType;
  unitNumber: string;
  floor: string;
}

interface WayfindingDisplayProps {
  zone: string;
  level: string;
  destinations: Destination[];
  maxDestinations?: 1 | 2 | 4 | 8;
  zoneMap: Record<string, string>;
}

export const WayfindingDisplay: React.FC<WayfindingDisplayProps> = ({
  zone,
  level,
  destinations,
  maxDestinations = 8,
  zoneMap,
}) => {
  // Limit destinations to maxDestinations
  const displayedDestinations = destinations.slice(0, maxDestinations);

  const zoneClass = () => {
    if (process.env.NEXT_PUBLIC_SIGNBOARD === "0") {
      return "bg-zone-b";
    }
    return "bg-zone-d";
  };

  // Determine grid layout based on number of destinations
  const getGridLayout = () => {
    const count = displayedDestinations.length;
    if (count <= 1) return "grid-rows-1";
    if (count <= 2) return "grid-rows-2";
    if (count <= 4) return "grid-rows-4";
    return "grid-rows-8";
  };

  const getDirectionalArrowSize = () => {
    const count = displayedDestinations.length;
    if (count <= 1) return "w-[10vh] h-[10vh]";
    if (count <= 2) return "w-[8vh] h-[8vh]";
    if (count <= 4) return "w-[7vh] h-[7vh]";
    return "w-[7vh] h-[7vh]";
  };

  const getTextSize = () => {
    const count = displayedDestinations.length;
    // if (count <= 1) return "text-[clamp(4rem,10vw,10rem)]";
    if (count <= 2) return "text-[clamp(3.5rem,9vw,9rem)]";
    if (count <= 4) return "text-[clamp(3rem,8vw,8rem)]";
    return "text-[clamp(2.5rem,6vw,6rem)]";
  };

  const getMedicalIconSize = () => {
    const count = displayedDestinations.length;
    if (count <= 1) return "w-[9vh] h-[9vh]";
    if (count <= 2) return "w-[8vh] h-[8vh]";
    if (count <= 4) return "w-[6vh] h-[6vh]";
    return "w-[6vh] h-[6vh]";
  };

  const getUnitNumberSize = () => {
    const count = displayedDestinations.length;
    if (count <= 2) return "text-[clamp(2.5rem,5vw,5rem)]";
    if (count <= 4) return "text-[clamp(2rem,3vw,4rem)]";
    return "text-[clamp(2rem,3vw,4rem)]";
  };

  // Determine spacing based on number of destinations
  const getSpacing = () => {
    const count = displayedDestinations.length;
    if (count <= 1) return "py-6";
    if (count <= 2) return "py-4";
    if (count <= 4) return "py-2";
    return "py-4";
  };

  return (
    <div className="flex flex-col min-h-screen bg-background p-8">
      {/* Header */}
      <div className="mb-4">
        <div
          className={`${zoneClass()} text-zone-foreground px-8 py-6 rounded-lg shadow-lg`}
        >
          <h1 className="text-5xl font-bold text-center">
            Zone {zone} - Level {level}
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
                {/* Show floor number below arrow if direction is up or down */}
                {(destination.direction === "up" ||
                  destination.direction === "down") && (
                  <div className="mt-2 text-4xl font-bold text-primary">
                    Level {destination.floor}
                  </div>
                )}
              </div>

              {/* Destination Name */}
              <div
                className={`flex-1 ${getTextSize()} font-semibold text-foreground text-left`}
              >
                {destination.name}
              </div>

              {/* Container for Medical Icon and Unit Number */}
              <div className="flex-shrink-0 mx-6 flex flex-col items-center">
                {/* Medical Icon */}
                <div
                  className={`rounded-full p-4 ${
                    zoneMap[destination.name]
                      ? `bg-zone-${zoneMap[destination.name]}`
                      : "bg-iconBg"
                  }`}
                >
                  <MedicalIcon
                    type={destination.iconType}
                    className={`${getMedicalIconSize()}`}
                  />
                </div>

                {/* Unit Number */}
                <div
                  className={`flex-shrink-0 text-right ${getUnitNumberSize()} font-mono text-codeText font-medium`}
                >
                  {destination.unitNumber}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
