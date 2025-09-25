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

  // Determine text size based on number of destinations
  const getTextSize = () => {
    const count = displayedDestinations.length;
    if (count <= 1) return "text-4xl";
    if (count <= 2) return "text-3xl";
    if (count <= 4) return "text-2xl";
    return "text-xl";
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
    <div className="min-h-screen bg-background p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="bg-zone text-zone-foreground px-8 py-6 rounded-lg shadow-lg">
          <h1 className="text-5xl font-bold text-center">
            Zone {zone} - Level {level}
          </h1>
        </div>
      </div>

      {/* Destinations Grid */}
      <div className={`grid ${getGridLayout()} gap-4 max-w-6xl mx-auto`}>
        {displayedDestinations.map((destination) => (
          <div
            key={destination.id}
            className={`bg-destination border-2 border-destination-border rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 ${getSpacing()}`}
          >
            <div className="flex items-center justify-between px-8 h-full">
              {/* Direction Arrow */}
              <div className="flex-shrink-0 mr-6">
                <DirectionalArrow
                  direction={destination.direction}
                  className="text-primary w-12 h-12"
                />
              </div>

              {/* Destination Name */}
              <div
                className={`flex-1 ${getTextSize()} font-semibold text-foreground text-left`}
              >
                {destination.name}
              </div>

              {/* Medical Icon */}
              <div className="flex-shrink-0 mx-6">
                <div className="bg-iconBg rounded-full p-4">
                  <MedicalIcon
                    type={destination.iconType}
                    className="w-10 h-10"
                  />
                </div>
              </div>

              {/* Unit Number */}
              <div
                className={`flex-shrink-0 text-right ${getTextSize()} font-mono text-codeText font-medium`}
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
