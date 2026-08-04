interface LocationCardProps {
  latitude: number;
  longitude: number;
}

export default function LocationCard({
  latitude,
  longitude,
}: LocationCardProps) {
  return (
    <div className="mt-6 w-full max-w-xl rounded-xl border bg-white p-6 shadow">
      <h3 className="mb-4 text-xl font-bold">
        📍 Current Location
      </h3>

      <p>
        <strong>Latitude:</strong> {latitude}
      </p>

      <p>
        <strong>Longitude:</strong> {longitude}
      </p>
    </div>
  );
}