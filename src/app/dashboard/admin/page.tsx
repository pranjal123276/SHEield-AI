import DashboardHeader from "@/features/admin/components/DashboardHeader";
import StatsCard from "@/features/admin/components/StatsCard";
import UserTable from "@/features/admin/components/UserTable";
import RecentAlerts from "@/features/admin/components/RecentAlerts";

import { stats } from "@/features/admin/data/mockData";

export default function AdminPage() {
  return (
    <div className="space-y-8">

      <DashboardHeader />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {stats.map((stat) => (
          <StatsCard
            key={stat.title}
            stat={stat}
          />
        ))}

      </div>

      <div className="grid gap-8 xl:grid-cols-2">

        <UserTable />

        <RecentAlerts />

      </div>

    </div>
  );
}