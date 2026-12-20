
"use client";

import useVoice from "@/features/voice/hooks/useVoice";
import VoiceButton from "@/features/voice/components/VoiceButton";
import VoiceIndicator from "@/features/voice/components/VoiceIndicator";
import VoiceResponse from "@/features/voice/components/VoiceResponse";

export default function VoicePage() {
  const {
    listening,
    response,
    startListening,
    stopListening,
    emergencyPending,
    countdown,
    confirmEmergency,
    cancelEmergency,
  } = useVoice();

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">
        Voice Emergency Assistant
      </h1>

      <VoiceIndicator active={listening} />

      <VoiceButton
        active={listening}
        onStart={startListening}
        onStop={() => stopListening()}
      />

      {emergencyPending && (
        <div className="rounded-xl border border-red-300 bg-red-50 p-5 space-y-4">
          <h2 className="text-xl font-bold text-red-700">
            Emergency Detected!
          </h2>

          <p className="text-red-700">
            Please confirm if you need emergency assistance.
          </p>

          <p className="text-3xl font-bold text-red-700">
            {countdown}
          </p>

          <div className="flex gap-3">
            <button
              onClick={confirmEmergency}
              className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white"
            >
              Confirm SOS
            </button>

            <button
              onClick={cancelEmergency}
              className="rounded-lg border border-gray-400 px-5 py-3 font-semibold"
            >
              Cancel SOS
            </button>
          </div>
        </div>
      )}

      <VoiceResponse response={response} />
    </div>
  );
}
