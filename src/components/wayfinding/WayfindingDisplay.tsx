import React from "react";
import { DirectionalArrow, Direction } from "./DirectionalArrows";
import { MedicalIcon, MedicalIconType } from "./MedicalIcons";

export interface Destination {
  id: string;
  name: string;
  direction: Direction;
  iconType: MedicalIconType;
  unitNumber: string;
}

interface WayfindingDisplayProps {
  zone: string;
  level: string;
  destinations: Destination[];
  maxDestinations?: 1 | 2 | 4 | 8;
}

export const WayfindingDisplay: React.FC<WayfindingDisplayProps> = ({
  zone,
  level,
  destinations,
  maxDestinations = 8,
}) => {
  // Limit destinations to maxDestinations
  const displayedDestinations = destinations.slice(0, maxDestinations);

  // Determine grid layout based on number of destinations
  const getGridLayout = () => {
    const count = displayedDestinations.length;
    if (count <= 1) return "grid-rows-1";
    if (count <= 2) return "grid-rows-2";
    if (count <= 4) return "grid-rows-4";
    return "grid-rows-8";
  };

  // Dynamic text sizing based on name length
  const getTextSize = (text: string) => {
    const length = text.length;

    // Adjust the text size dynamically based on the character length
    if (length <= 10) {
      return "text-[clamp(3rem,8vw,8rem)]"; // Large text for shorter names
    }
    if (length <= 20) {
      return "text-[clamp(2.5rem,6vw,6rem)]"; // Medium text for medium-length names
    }
    if (length <= 30) {
      return "text-[clamp(2rem,5vw,5rem)]"; // Smaller text for longer names
    }
    return "text-[clamp(1rem,4vw,4rem)]"; // Very small text for very long names
  };

  const getUnitNumberSize = () => {
    return "text-[clamp(2rem,3vw,4rem)]";
  };

  // Determine spacing based on number of destinations
  const getSpacing = () => {
    const count = displayedDestinations.length;
    if (count <= 1) return "py-12";
    if (count <= 2) return "py-8";
    if (count <= 4) return "py-6";
    return "py-4";
  };

  return (
    <div className="flex flex-col min-h-screen bg-background p-8">
      {/* Header */}
      <div className="mb-4">
        <div className="bg-zone text-zone-foreground px-8 py-6 rounded-lg shadow-lg">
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
              <div className="flex-shrink-0 mr-6">
                <DirectionalArrow
                  direction={destination.direction}
                  className="text-primary w-[7vh] h-[7vh]"
                />
              </div>

              {/* Destination Name */}
              <div
                className={`flex-1 ${getTextSize(
                  destination.name
                )} font-semibold text-foreground text-left`}
              >
                {destination.name}
              </div>

              {/* Medical Icon */}
              <div className="flex-shrink-0 mx-6">
                <div className="bg-iconBg rounded-full p-4">
                  <MedicalIcon
                    type={destination.iconType}
                    className="w-[6vh] h-[6vh]"
                  />
                </div>
              </div>

              {/* Unit Number */}
              <div
                className={`flex-shrink-0 text-right ${getUnitNumberSize()} font-mono text-codeText font-medium`}
              >
                {destination.unitNumber}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
