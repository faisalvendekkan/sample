import { CalendarDays } from "lucide-react";
import { upcomingEvents } from "@/lib/data";

export function UpcomingEvents() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="mb-4 font-semibold text-slate-900">Upcoming Events</h3>
      <ul className="space-y-3">
        {upcomingEvents.map((event) => (
          <li key={event.label} className="flex items-center gap-3 text-sm">
            <CalendarDays className="h-4 w-4 text-slate-400" />
            <span className="text-slate-700">{event.label}</span>
            <span className="ml-auto text-brand-600">{event.when}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
