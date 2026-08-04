"use client";

import { useState } from "react";

interface JourneyFormProps {
  onStart: (
    start: string,
    destination: string,
    latitude?: number,
    longitude?: number
  ) => void;
}

export default function JourneyForm({
  onStart,
}: JourneyFormProps) {
  const [start, setStart] = useState("");
  const [destination, setDestination] = useState("");
  const [error, setError] = useState("");

  function getCurrentLocation() {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        onStart(
          start.trim(),
          destination.trim(),
          position.coords.latitude,
          position.coords.longitude
        );
      },
      () => {
        setError("Unable to fetch current location.");
      }
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!start.trim() || !destination.trim()) {
      setError("Please fill all fields.");
      return;
    }

    setError("");
    getCurrentLocation();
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
          placeholder="Starting Location"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
        />

        <input
          type="text"
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
        />

        {error && (
          <p className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
        >
          Start Journey
        </button>
      </div>
    </form>
  );
}