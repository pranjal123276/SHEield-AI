interface GoogleMapCardProps {
  latitude: number;
  longitude: number;
}

export default function GoogleMapCard({
  latitude,
  longitude,
}: GoogleMapCardProps) {
  const mapUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;

  return (
    <div className="mt-6 w-full max-w-3xl rounded-2xl border bg-white p-6 shadow-lg">
      <h2 className="mb-4 text-2xl font-bold">
        📍 Live Location
      </h2>

      <iframe
        title="Google Map"
        src={`https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
        width="100%"
        height="350"
        loading="lazy"
        className="rounded-xl border"
      />

      <div className="mt-5 flex gap-4">
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Open in Google Maps
        </a>

        <button
          onClick={() => {
            navigator.clipboard.writeText(mapUrl);
            alert("Location copied!");
          }}
          className="rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
        >
          Copy Location Link
        </button>
      </div>
    </div>
  );
}