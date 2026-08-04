"use client";

import JourneyForm from "./components/Journeyform";
import JourneyStatus from "./components/JourneyStatus";
import JourneyMap from "./components/JourneyMap";

import { useJourney } from "./hooks/useJourney";

export default function SafeJourneyPage() {
  const {
    journey,
    startJourney,
    completeJourney,
    emergencyJourney,
  } = useJourney();

  return (
    <div className="space-y-8">
      <JourneyForm onStart={startJourney} />

      <JourneyStatus
        journey={journey}
        onComplete={completeJourney}
        onEmergency={emergencyJourney}
      />

      <JourneyMap
        latitude={journey.latitude}
        longitude={journey.longitude}
      />
    </div>
  );
}