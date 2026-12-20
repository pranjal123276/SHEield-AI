
"use client";

import dynamic from "next/dynamic";

import JourneyForm from "@/features/safe-journey/components/Journeyform";
import JourneyStatus from "@/features/safe-journey/components/JourneyStatus";
import { useJourney } from "@/features/safe-journey/hooks/useJourney";

const JourneyMap = dynamic(
  () => import("@/features/safe-journey/components/JourneyMap"),
  {
    ssr: false,
    loading: () => (
      <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
        Loading Safe Journey Map...
      </div>
    ),
  }
);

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
