"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Target,
  FolderKanban,
  ListChecks,
  Users,
  Ticket,
  Building2,
  FileText,
  BarChart3,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { navItems } from "@/lib/data";

const icons: Record<string, LucideIcon> = {
  LayoutDashboard,
  Target,
  FolderKanban,
  ListChecks,
  Users,
  Ticket,
  Building2,
  FileText,
  BarChart3,
  Settings,
};

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-navy-950 text-slate-300">
      <div className="flex items-center gap-2 px-6 py-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-blue-500 text-sm font-bold text-white">
          D
        </div>
        <span className="text-lg font-semibold text-white">Digitalizer</span>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const Icon = icons[item.icon];
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-brand-500 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="m-3 rounded-xl bg-white/5 p-4 text-xs text-slate-400">
        <p className="font-semibold text-white">Special Offer</p>
        <p className="mt-1">Only ₹2999/year — mobile app included.</p>
      </div>
    </aside>
  );
}
