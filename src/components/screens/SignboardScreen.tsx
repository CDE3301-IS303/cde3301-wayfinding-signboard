import React, { useState, useEffect, useRef } from "react";
import {
  WayfindingDisplay,
  Destination,
} from "@/components/wayfinding/WayfindingDisplay";
import { DIRECTION_ORDER } from "@/components/wayfinding/DirectionalArrows";

const sampleDestinations: Destination[] = [
  {
    id: "1",
    name: "Urgent Care Centre",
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

const SIGNBOARD_ID = "0";
const POLL_INTERVAL = 3000; // ms
const USER_DISPLAY_DURATION = 20000; // ms

function parseCSV(csv: string): Record<string, string> {
  const lines = csv.split("\n").filter(Boolean);
  const result: Record<string, string> = {};
  for (let i = 1; i < lines.length; i++) {
    const [name, direction] = lines[i].split(/,(.+)/); // allow commas in name
    if (name && direction)
      result[name.replace(/^"|"$/g, "").trim()] = direction.trim();
  }
  return result;
}

const SignboardScreen = () => {
  const DEFAULT_MAX_DESTINATIONS: 1 | 2 | 4 | 8 = 4;
  const [maxDestinations, setMaxDestinations] = useState<1 | 2 | 4 | 8>(
    DEFAULT_MAX_DESTINATIONS
  );
  const [page, setPage] = useState(0); // 0: first 4, 1: next 4
  const [csvDirections, setCsvDirections] = useState<Record<string, string>>(
    {}
  );
  const [userDestination, setUserDestination] = useState<null | Destination[]>(
    null
  );
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastEventId = useRef<string | null>(null);

  // Load CSV directions on mount
  useEffect(() => {
    fetch(`/lookup/signboard_${SIGNBOARD_ID}/directions.csv`)
      .then((res) => res.text())
      .then((csv) => setCsvDirections(parseCSV(csv)));
  }, []);

  // Animate between pages every 10 seconds (only if not showing user destination)
  useEffect(() => {
    if (userDestination) return;
    const interval = setInterval(() => {
      setPage((prev) => (prev === 0 ? 1 : 0));
    }, 10000);
    return () => clearInterval(interval);
  }, [userDestination]);

  // Poll for new RFID events
  useEffect(() => {
    const poll = async () => {
      try {
        const res = await fetch(
          "http://localhost:8000/rfid_events/recent_unique?signboard_id=" +
            SIGNBOARD_ID
        );
        if (!res.ok) return;
        const data = await res.json();
        const events = data.events;
        if (!Array.isArray(events) || events.length === 0) {
          setUserDestination(null);
          setMaxDestinations(DEFAULT_MAX_DESTINATIONS);
          return;
        }

        // Determine how many destinations to show: 4, 2, or 1
        let showCount: 1 | 2 | 4 = 1;
        if (events.length >= 4) showCount = 4;
        else if (events.length >= 2) showCount = 2;

        // Take the most recent events
        const recentEvents = events.slice(0, showCount);

        // Fetch destination details for each event
        const userDestinations: Destination[] = [];
        for (const ev of recentEvents) {
          const userRes = await fetch(
            `http://localhost:8000/users/destination/${ev.rfid_tag_id}`
          );
          if (!userRes.ok) continue;
          const userDest = await userRes.json();
          const direction =
            csvDirections[userDest.destination_name] || "straight";
          userDestinations.push({
            id: ev.rfid_tag_id,
            name: userDest.destination_name,
            direction: direction as (typeof DIRECTION_ORDER)[number],
            iconType: userDest.destination_icon || "ward",
            unitNumber: userDest.destination_unitNumber || "",
          });
        }

        if (userDestinations.length > 0) {
          setUserDestination(userDestinations);
          setMaxDestinations(showCount);
          // Hide after duration
          if (timeoutRef.current) clearTimeout(timeoutRef.current);
          timeoutRef.current = setTimeout(() => {
            setUserDestination(null);
            setMaxDestinations(DEFAULT_MAX_DESTINATIONS);
          }, USER_DISPLAY_DURATION);
        } else {
          setUserDestination(null);
          setMaxDestinations(DEFAULT_MAX_DESTINATIONS);
        }
      } catch (e) {
        // ignore errors
      }
    };
    const interval = setInterval(poll, POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [csvDirections]);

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

  // If userDestination is set, show only that
  const displayDestinations = userDestination
    ? userDestination
    : pagedDestinations;

  return (
    <div className="min-h-screen bg-background">
      {/* Wayfinding Display */}
      <WayfindingDisplay
        zone="D"
        level="1"
        destinations={displayDestinations}
        maxDestinations={maxDestinations}
      />
    </div>
  );
};

export default SignboardScreen;
