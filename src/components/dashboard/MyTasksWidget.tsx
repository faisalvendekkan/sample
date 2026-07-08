import { myTasks } from "@/lib/data";

export function MyTasksWidget() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="mb-4 font-semibold text-slate-900">My Tasks</h3>
      <div className="grid grid-cols-4 gap-2">
        {myTasks.map((task) => (
          <div key={task.label} className={`rounded-lg p-3 text-center ${task.color}`}>
            <p className="text-lg font-bold">{task.count}</p>
            <p className="mt-1 text-[11px] font-medium">{task.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
