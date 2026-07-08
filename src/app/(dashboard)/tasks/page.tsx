import { CheckCircle2, Circle, Clock } from "lucide-react";
import { taskList } from "@/lib/data";

const statusStyle: Record<string, string> = {
  "To Do": "bg-slate-100 text-slate-600",
  "In Progress": "bg-blue-50 text-blue-600",
  Review: "bg-amber-50 text-amber-600",
  Done: "bg-brand-50 text-brand-600",
};

export default function TasksPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tasks</h1>
        <p className="text-sm text-slate-500">Visual tasks with Kanban & schedule with Gantt.</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <ul className="divide-y divide-slate-100">
          {taskList.map((task) => (
            <li key={task.title} className="flex items-center gap-3 py-3">
              {task.status === "Done" ? (
                <CheckCircle2 className="h-4 w-4 text-brand-500" />
              ) : task.status === "In Progress" ? (
                <Clock className="h-4 w-4 text-blue-500" />
              ) : (
                <Circle className="h-4 w-4 text-slate-300" />
              )}
              <span className="text-sm font-medium text-slate-700">{task.title}</span>
              <span
                className={`ml-auto rounded-full px-3 py-1 text-xs font-medium ${statusStyle[task.status]}`}
              >
                {task.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
