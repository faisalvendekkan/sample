"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { salesOverview } from "@/lib/data";

export function SalesOverviewChart() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-slate-900">Sales Overview</h3>
        <select className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-500">
          <option>This Year</option>
          <option>Last Year</option>
        </select>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={salesOverview} margin={{ left: 0, right: 10 }}>
            <defs>
              <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0ea88a" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#0ea88a" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef1f6" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#94a3b8" }} />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={44}
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              tickFormatter={(v: number) => `${v / 1000}k`}
            />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#0ea88a"
              strokeWidth={2}
              fill="url(#salesFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
