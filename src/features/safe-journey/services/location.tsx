
export interface PlaceLocation {
  name: string;
  latitude: number;
  longitude: number;
}

export interface RouteInfo {
  coordinates: [number, number][];
  distance: number;
  duration: number;
}

// Search a place using OpenStreetMap
export async function searchPlace(
  place: string
): Promise<PlaceLocation> {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(place)}`
  );

  if (!response.ok) {
    throw new Error("Place search failed.");
  }

  const data = await response.json();

  if (!data.length) {
    throw new Error("Place not found. Try another location.");
  }

  return {
    name: data[0].display_name,
    latitude: Number(data[0].lat),
    longitude: Number(data[0].lon),
  };
}

// Get route using OSRM
export async function getRoute(
  start: PlaceLocation,
  destination: PlaceLocation
): Promise<RouteInfo> {
  const url =
    `https://router.project-osrm.org/route/v1/driving/` +
    `${start.longitude},${start.latitude};` +
    `${destination.longitude},${destination.latitude}` +
    `?overview=full&geometries=geojson`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to calculate route.");
  }

  const data = await response.json();

  if (!data.routes?.length) {
    throw new Error("No route found.");
  }

  const route = data.routes[0];

  return {
    coordinates: route.geometry.coordinates.map(
      (point: number[]) => [point[1], point[0]]
    ),
    distance: route.distance / 1000,
    duration: route.duration / 60,
  };
}
