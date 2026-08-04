import type { CompanionSession } from "../types";

interface Props {
  session: CompanionSession;
}

export default function CompanionCard({ session }: Props) {
  return (
    <div className="rounded-xl border p-6 space-y-3">
      <h2 className="text-xl font-semibold">Journey Details</h2>

      <p>Destination: {session.destination}</p>
      <p>Start Time: {session.startTime}</p>
      <p>Status: {session.status}</p>
    </div>
  );
}