export interface Journey {
  start: string;
  destination: string;
  status: "idle" | "active" | "completed";
  eta: string;
  latitude?: number;
  longitude?: number;
  startTime?: string;
  id?: string;
}