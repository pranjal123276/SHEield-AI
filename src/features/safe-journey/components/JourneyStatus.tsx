"use client";

import { Journey } from "../types";

interface JourneyStatusProps {
  journey: Journey;
  onComplete: () => void;
  onEmergency: () => void;
}

export default function JourneyStatus({
  journey,
  onComplete,
  onEmergency,
}: JourneyStatusProps) {
  return (
    <div className="rounded-xl border p-5 space-y-3">

      <h2 className="text-xl font-semibold">
        Journey Status
      </h2>

      <p>
        Destination: {journey.destination}
      </p>

      <p>
        Status: {journey.status}
      </p>

      <div className="flex gap-3">

        <button
          onClick={onComplete}
          className="rounded-lg bg-green-600 px-4 py-2 text-white"
        >
          Complete
        </button>

        <button
          onClick={onEmergency}
          className="rounded-lg bg-red-600 px-4 py-2 text-white"
        >
          Emergency
        </button>

      </div>

    </div>
  );
}