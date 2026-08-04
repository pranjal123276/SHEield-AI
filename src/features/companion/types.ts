export interface CompanionSession {
  id: string;
  destination: string;
  startTime: string;
  status: "active" | "completed";
  checkIn: boolean;
}