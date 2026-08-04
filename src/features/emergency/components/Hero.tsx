import {
  EMERGENCY_TITLE,
  EMERGENCY_SUBTITLE,
} from "../constant";

export default function Hero() {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-red-500 to-red-700 p-8 text-white shadow-lg">
      <h1 className="text-4xl font-bold">
        🚨 {EMERGENCY_TITLE}
      </h1>

      <p className="mt-3 max-w-2xl text-red-100">
        {EMERGENCY_SUBTITLE}
      </p>
    </div>
  );
}