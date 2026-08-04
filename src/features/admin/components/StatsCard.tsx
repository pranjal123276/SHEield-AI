import { Stat } from "../types";

interface Props {
  stat: Stat;
}

export default function StatsCard({ stat }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div
        className={`mb-5 h-3 w-20 rounded-full ${stat.color}`}
      />

      <p className="text-sm font-medium text-slate-500">
        {stat.title}
      </p>

      <h2 className="mt-2 text-4xl font-bold text-slate-900">
        {stat.value}
      </h2>

      <p className="mt-3 text-sm text-emerald-600">
        ↑ Updated just now
      </p>
    </div>
  );
}