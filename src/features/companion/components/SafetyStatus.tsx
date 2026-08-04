interface SafetyStatusProps {
  active: boolean;
}

export default function SafetyStatus({
  active,
}: SafetyStatusProps) {
  return (
    <div
      className={`rounded-lg border p-4 font-medium ${
        active
          ? "border-green-500 bg-green-50 text-green-700"
          : "border-gray-300 bg-gray-50 text-gray-600"
      }`}
    >
      {active
        ? "🟢 Companion Mode is Active"
        : "⚪ Companion Mode is Inactive"}
    </div>
  );
}