import Hero from "@/features/emergency/components/Hero";
import EmergencyGrid from "@/features/emergency/components/EmergencyGrid";

export default function EmergencyPage() {
  return (
    <div className="space-y-8">
      <Hero />
      <EmergencyGrid />
    </div>
  );
}