"use client";

import Hero from "@/features/companion/components/Hero";
import CompanionCard from "@/features/companion/components/CompanionCard";
import StartSession from "@/features/companion/components/StartSession";
import SafetyStatus from "@/features/companion/components/SafetyStatus";
import useCompanion from "@/features/companion/hooks/useCompanion";

export default function CompanionPage() {
  const {
    session,
    active,
    startSession,
  } = useCompanion();

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <Hero />

      <CompanionCard session={session} />

      <StartSession
        onStart={startSession}
      />

      <SafetyStatus
        active={active}
      />
    </div>
  );
}