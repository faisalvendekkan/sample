import { StatCard } from "@/components/dashboard/StatCard";
import { SalesOverviewChart } from "@/components/dashboard/SalesOverviewChart";
import { ProjectProgressChart } from "@/components/dashboard/ProjectProgressChart";
import { MyTasksWidget } from "@/components/dashboard/MyTasksWidget";
import { UpcomingEvents } from "@/components/dashboard/UpcomingEvents";
import { statCards } from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">Welcome back, here&apos;s what&apos;s happening today.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesOverviewChart />
        </div>
        <ProjectProgressChart />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <MyTasksWidget />
        <UpcomingEvents />
      </div>
    </div>
  );
}
