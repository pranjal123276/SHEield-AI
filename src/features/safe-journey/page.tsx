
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
        routeCoordinates={journey.routeCoordinates}
      />

      {journey.distanceKm !== undefined && (
        <div className="rounded-xl border bg-white p-5">
          <h3 className="text-lg font-semibold">Journey Details</h3>
          <p>Distance: {journey.distanceKm.toFixed(2)} km</p>
          <p>Estimated Time: {journey.durationMin?.toFixed(0)} minutes</p>
        </div>
      )}
    </div>
  );
}
