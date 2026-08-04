export default function DashboardHeader() {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-4xl font-bold text-slate-900">
          🛡 Admin Dashboard
        </h1>

        <p className="mt-2 text-slate-500">
          Monitor users, SOS alerts, community activity and platform health.
        </p>
      </div>

      <div className="rounded-2xl bg-blue-50 px-5 py-3 text-right">
        <p className="text-sm text-slate-500">
          System Status
        </p>

        <p className="font-semibold text-emerald-600">
          ● All Services Online
        </p>
      </div>
    </div>
  );
}