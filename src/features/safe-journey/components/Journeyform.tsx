
"use client";

import { useState } from "react";
import { searchPlace, getRoute } from "../services/location";

interface JourneyFormProps {
  onStart: (
    start: string,
    destination: string,
    latitude?: number,
    longitude?: number,
    destinationLatitude?: number,
    destinationLongitude?: number,
    routeCoordinates?: [number, number][],
    distanceKm?: number,
    durationMin?: number
  ) => void;
}

export default function JourneyForm({ onStart }: JourneyFormProps) {
  const [start, setStart] = useState("");
  const [destination, setDestination] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!start.trim() || !destination.trim()) {
      setError("Please enter both starting location and destination.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const startPlace = await searchPlace(start.trim());
      const destinationPlace = await searchPlace(destination.trim());

      const route = await getRoute(startPlace, destinationPlace);

      onStart(
        startPlace.name,
        destinationPlace.name,
        startPlace.latitude,
        startPlace.longitude,
        destinationPlace.latitude,
        destinationPlace.longitude,
        route.coordinates,
        route.distance,
        route.duration
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to calculate journey. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border bg-white p-6 shadow-sm"
    >
      <h2 className="mb-6 text-2xl font-bold">
        🚗 Start Safe Journey
      </h2>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Starting Location (e.g. LDCE Ahmedabad)"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
        />

        <input
          type="text"
          placeholder="Destination (e.g. Ahmedabad Railway Station)"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
        />

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 disabled:opacity-60"
        >
          {loading ? "Finding Route..." : "Start Journey"}
        </button>
      </div>
    </form>
  );
}
