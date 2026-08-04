"use client";

import { useState } from "react";
import { Journey } from "../types";

export function useJourney() {
  const [journey, setJourney] = useState<Journey>({
    start: "",
    destination: "",
    status: "idle",
    eta: "",
    latitude: 0,
    longitude: 0,
  });

  const startJourney = () => {
    setJourney((prev) => ({
      ...prev,
      status: "active",
    }));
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

  const updateJourney = (
    data: Partial<Journey>
  ) => {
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