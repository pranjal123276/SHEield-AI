"use client";

import JourneyForm from "@/features/safe-journey/components/Journeyform";
import JourneyStatus from "@/features/safe-journey/components/JourneyStatus";
import JourneyMap from "@/features/safe-journey/components/JourneyMap";

import { useJourney } from "@/features/safe-journey/hooks/useJourney";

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