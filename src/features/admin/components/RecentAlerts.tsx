import { alerts } from "../data/mockData";

export default function RecentAlerts() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-2xl font-semibold">
        Recent SOS Alerts
      </h2>

      <div className="space-y-4">

        {alerts.map((alert) => (

          <div
            key={alert.id}
            className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
          >

            <div>

              <h3 className="font-semibold">
                {alert.location}
              </h3>

              <p className="text-sm text-slate-500">
                {alert.time}
              </p>

            </div>

            <span
              className={`rounded-full px-3 py-1 text-sm font-medium
              ${
                alert.status === "Resolved"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {alert.status}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}