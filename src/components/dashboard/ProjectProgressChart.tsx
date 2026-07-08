"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { projectProgress } from "@/lib/data";

export function ProjectProgressChart() {
  const completed = projectProgress[0].value;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="mb-4 font-semibold text-slate-900">Project Progress</h3>
      <div className="flex items-center gap-6">
        <div className="relative h-36 w-36 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={projectProgress}
                dataKey="value"
                innerRadius={45}
                outerRadius={65}
                paddingAngle={2}
                startAngle={90}
                endAngle={-270}
              >
                {projectProgress.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="none" />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xl font-bold text-slate-900">
            {completed}%
          </div>
        </div>

        <ul className="space-y-2 text-sm">
          {projectProgress.map((entry) => (
            <li key={entry.name} className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-slate-500">{entry.name}</span>
              <span className="ml-auto font-medium text-slate-800">{entry.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
