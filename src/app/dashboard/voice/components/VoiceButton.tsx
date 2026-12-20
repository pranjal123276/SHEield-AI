
"use client";

interface Props {
  onStart: () => void;
  onStop: () => void;
  active: boolean;
}

export default function VoiceButton({
  onStart,
  onStop,
  active,
}: Props) {
  return (
    <button
      onClick={active ? onStop : onStart}
      className={`rounded-xl px-6 py-3 font-semibold text-white transition ${
        active
          ? "bg-red-600 hover:bg-red-700"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      {active ? "Stop Voice SOS" : "Start Voice SOS"}
    </button>
  );
}
