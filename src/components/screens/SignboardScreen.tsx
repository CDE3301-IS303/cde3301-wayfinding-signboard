import React, { useState } from "react";
import {
  WayfindingDisplay,
  Destination,
} from "@/components/wayfinding/WayfindingDisplay";
import { DIRECTION_ORDER } from "@/components/wayfinding/DirectionalArrows";

const sampleDestinations: Destination[] = [
  {
    id: "1",
    name: "24-HR Urgent Care Centre",
    direction: "right",
    iconType: "urgent-care",
    unitNumber: "A01-05",
  },
  {
    id: "2",
    name: "Ward 8",
    direction: "right",
    iconType: "ward",
    unitNumber: "",
  },
  {
    id: "3",
    name: "Endoscopy Centre",
    direction: "here",
    iconType: "endoscopy",
    unitNumber: "D01-05",
  },
  {
    id: "4",
    name: "NUCOHS Dental Clinic",
    direction: "left",
    iconType: "dental",
    unitNumber: "D01-01",
  },
  {
    id: "5",
    name: "Ear, Nose And Throat Centre",
    direction: "left",
    iconType: "ent",
    unitNumber: "C01-01",
  },
  {
    id: "6",
    name: "General Surgery Clinic",
    direction: "left",
    iconType: "surgery",
    unitNumber: "C03-01",
  },
  {
    id: "7",
    name: "Ward 2",
    direction: "left",
    iconType: "ward",
    unitNumber: "",
  },
  {
    id: "8",
    name: "Ward 3",
    direction: "left",
    iconType: "ward",
    unitNumber: "",
  },
];

const SignboardScreen = () => {
  const [maxDestinations, setMaxDestinations] = useState<1 | 2 | 4 | 8>(4);
  const [page, setPage] = useState(0); // 0: first 4, 1: next 4

  // Animate between pages every 10 seconds
  React.useEffect(() => {
    const interval = setInterval(() => {
      setPage((prev) => (prev === 0 ? 1 : 0));
    }, 10000); // 10 seconds
    return () => clearInterval(interval);
  }, []);

  // Sort all destinations by fixed direction order first
  const sortedAllDestinations = [...sampleDestinations].sort(
    (a, b) =>
      DIRECTION_ORDER.indexOf(a.direction) -
      DIRECTION_ORDER.indexOf(b.direction)
  );

  // Then slice for current page
  const pagedDestinations = sortedAllDestinations.slice(
    page * maxDestinations,
    page * maxDestinations + maxDestinations
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Wayfinding Display */}
      <WayfindingDisplay
        zone="D"
        level="1"
        destinations={pagedDestinations}
        maxDestinations={maxDestinations}
      />
    </div>
  );
};

export default SignboardScreen;
