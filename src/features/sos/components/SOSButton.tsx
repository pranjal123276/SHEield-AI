"use client";

import { useEffect, useState } from "react";
import EmergencyStatus from "./EmergencyStatus";
import LocationCard from "./LocationCard";
import GoogleMapCard from "./GoogleMapCard";
export default function SOSButton() {
  const [countdown, setCountdown] =useState<number | null>(null);
  const [activated, setActivated] = useState(false);

  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [locationError, setLocationError] = useState("");

  // -----------------------------
  // Get Current Location
  // -----------------------------
  function getLocation() {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log("Location Success:", position);

        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
      },
      (error) => {
        console.log("Location Error:", error);

        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError("Location permission denied.");
            break;

          case error.POSITION_UNAVAILABLE:
            setLocationError("Location unavailable.");
            break;

          case error.TIMEOUT:
            setLocationError("Location request timed out.");
            break;

          default:
            setLocationError("Unable to retrieve location.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }

  // -----------------------------
  // Countdown Logic
  // -----------------------------
  useEffect(() => {
    if (countdown === null) return;

    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => (prev !== null ? prev - 1 : null));
      }, 1000);

      return () => clearTimeout(timer);
    }

    // Countdown finished
    const timer = setTimeout(() => {
      setActivated(true);
      setCountdown(null);
      getLocation();
    }, 0);

    return () => clearTimeout(timer);
  }, [countdown]);

  // -----------------------------
  // Start SOS
  // -----------------------------
  function handleSOS() {
    setActivated(false);
    setLatitude(null);
    setLongitude(null);
    setLocationError("");
    setCountdown(5);
  }

  // -----------------------------
  // Cancel SOS
  // -----------------------------
  function cancelSOS() {
    setCountdown(null);
    setActivated(false);
  }

  return (
    <div className="flex flex-col items-center">
      {/* SOS Button */}
      {!activated && countdown === null && (
        <>
          <button
            onClick={handleSOS}
            className="flex h-56 w-56 items-center justify-center rounded-full bg-red-600 text-5xl font-bold text-white shadow-lg transition hover:scale-105 active:scale-95"
          >
            SOS
          </button>

          <p className="mt-8 text-lg text-slate-600">
            Press only during an emergency.
          </p>
        </>
      )}

      {/* Countdown */}
      {countdown !== null && (
        <div className="text-center">
          <h2 className="text-3xl font-bold text-red-600">
            Sending Emergency Alert
          </h2>

          <div className="mt-8 text-8xl font-extrabold">
            {countdown}
          </div>

          <button
            onClick={cancelSOS}
            className="mt-8 rounded-xl bg-slate-800 px-8 py-3 text-white hover:bg-slate-700"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Activated */}
      {activated && (
        <>
          <EmergencyStatus
            title="🚨 SOS Activated"
            description="Emergency mode has been activated successfully."
          />

         {latitude !== null && longitude !== null && (
  <>
    <LocationCard
      latitude={latitude}
      longitude={longitude}
    />

    <GoogleMapCard
      latitude={latitude}
      longitude={longitude}
    />
  </>
)}
          {locationError && (
            <p className="mt-6 text-red-600 font-medium">
              {locationError}
            </p>
          )}
        </>
      )}
    </div>
  );
}