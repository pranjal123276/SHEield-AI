"use client";

interface JourneyMapProps {
  latitude?: number;
  longitude?: number;
}

export default function JourneyMap({
  latitude,
  longitude,
}: JourneyMapProps) {
  if (latitude === undefined || longitude === undefined) {
    return null;
  }

  return (
    <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold">
        📍 Live Location
      </h2>

      <iframe
        title="Google Map"
        width="100%"
        height="400"
        className="rounded-xl"
        loading="lazy"
        src={`https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
      />

      <div className="mt-4 text-sm text-slate-600">
        Latitude: <strong>{latitude.toFixed(5)}</strong>
        <br />
        Longitude: <strong>{longitude.toFixed(5)}</strong>
      </div>
    </div>
  );
}