"use client";

import SOSButton from "@/features/sos/components/SOSButton";

export default function SOSPage() {
  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          🚨 Smart SOS
        </h1>

        <p className="mt-2 text-slate-600">
          Trigger an emergency alert instantly.
        </p>
      </div>

      <SOSButton />

    </div>
  );
}