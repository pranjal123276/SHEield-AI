
"use client";

import { useState } from "react";
import { Journey } from "../types";

export function useJourney() {
  const [journey, setJourney] = useState<Journey>({
    start: "",
    destination: "",
    status: "idle",
    eta: "",
    latitude: undefined,
    longitude: undefined,
    routeCoordinates: [],
  });

  const startJourney = (
    start: string,
    destination: string,
    latitude?: number,
    longitude?: number,
    destinationLatitude?: number,
    destinationLongitude?: number,
    routeCoordinates?: [number, number][],
    distanceKm?: number,
    durationMin?: number
  ) => {
    setJourney({
      start,
      destination,
      latitude,
      longitude,
      destinationLatitude,
      destinationLongitude,
      routeCoordinates: routeCoordinates ?? [],
      distanceKm,
      durationMin,
      eta: durationMin !== undefined
        ? `${Math.round(durationMin)} minutes`
        : "",
      status: "active",
      startTime: new Date().toISOString(),
    });
  };

  const completeJourney = () => {
    setJourney((prev) => ({
      ...prev,
      status: "completed",
    }));
  };

  const emergencyJourney = () => {
    alert("Emergency alert triggered!");
  };

  const updateJourney = (data: Partial<Journey>) => {
    setJourney((prev) => ({
      ...prev,
      ...data,
    }));
  };

  return {
    journey,
    setJourney,
    updateJourney,
    startJourney,
    completeJourney,
    emergencyJourney,
  };
}
