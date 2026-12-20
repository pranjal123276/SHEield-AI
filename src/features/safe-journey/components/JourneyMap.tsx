
"use client";

import { MapContainer, TileLayer, Polyline, CircleMarker, Popup, useMap } from "react-leaflet";
import { useEffect } from "react";

interface JourneyMapProps {
  latitude?: number;
  longitude?: number;
  routeCoordinates?: [number, number][];
}

function FitRoute({ coordinates }: { coordinates: [number, number][] }) {
  const map = useMap();

  useEffect(() => {
    if (coordinates.length > 0) {
      map.fitBounds(coordinates, { padding: [40, 40] });
    }
  }, [coordinates, map]);

  return null;
}

export default function JourneyMap({
  latitude,
  longitude,
  routeCoordinates = [],
}: JourneyMapProps) {
  if (latitude === undefined || longitude === undefined) {
    return null;
  }

  const center: [number, number] = [latitude, longitude];

  return (
    <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-2xl font-bold">📍 Safe Journey Map</h2>

      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: "400px", width: "100%", borderRadius: "12px" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {routeCoordinates.length > 0 && (
          <>
            <FitRoute coordinates={routeCoordinates} />

            <Polyline
              positions={routeCoordinates}
              pathOptions={{ color: "blue", weight: 5 }}
            />

            <CircleMarker center={routeCoordinates[0]} pathOptions={{ color: "green" }} radius={9}>
              <Popup>Starting Point</Popup>
            </CircleMarker>

            <CircleMarker center={routeCoordinates[routeCoordinates.length - 1]} pathOptions={{ color: "red" }} radius={9}>
              <Popup>Destination</Popup>
            </CircleMarker>
          </>
        )}

        {routeCoordinates.length === 0 && (
          <CircleMarker center={center} pathOptions={{ color: "green" }} radius={9}>
            <Popup>Your current location</Popup>
          </CircleMarker>
        )}
      </MapContainer>

      <p className="mt-3 text-sm text-slate-600">
        Green = Starting point | Red = Destination
      </p>
    </div>
  );
}
