"use client";

interface StartSessionProps {
  onStart: () => void;
}

export default function StartSession({
  onStart,
}: StartSessionProps) {
  return (
    <button
      onClick={onStart}
      className="rounded-lg bg-primary px-5 py-2 text-white hover:opacity-90"
    >
      🚶 Start Companion Mode
    </button>
  );
}