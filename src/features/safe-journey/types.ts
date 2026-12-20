
export interface Journey {
  start: string;
  destination: string;
  status: "idle" | "active" | "completed";
  eta: string;

  // Current / starting location
  latitude?: number;
  longitude?: number;

  // Destination coordinates
  destinationLatitude?: number;
  destinationLongitude?: number;

  // Route information
  routeCoordinates?: [number, number][];
  distanceKm?: number;
  durationMin?: number;

  startTime?: string;
  id?: string;
}
