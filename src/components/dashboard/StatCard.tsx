import { TrendingUp } from "lucide-react";

export function StatCard({
  label,
  value,
  change,
}: {
  label: string;
  value: string;
  change: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
      <p className="mt-2 flex items-center gap-1 text-xs font-medium text-brand-600">
        <TrendingUp className="h-3.5 w-3.5" />
        {change}
      </p>
    </div>
  );
}
