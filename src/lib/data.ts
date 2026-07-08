export const navItems = [
  { label: "Dashboard", href: "/", icon: "LayoutDashboard" },
  { label: "Leads", href: "/leads", icon: "Target" },
  { label: "Projects", href: "/projects", icon: "FolderKanban" },
  { label: "Tasks", href: "/tasks", icon: "ListChecks" },
  { label: "HRM", href: "/hrm", icon: "Users" },
  { label: "Tickets", href: "/tickets", icon: "Ticket" },
  { label: "Clients", href: "/clients", icon: "Building2" },
  { label: "Invoices", href: "/invoices", icon: "FileText" },
  { label: "Reports", href: "/reports", icon: "BarChart3" },
  { label: "Settings", href: "/settings", icon: "Settings" },
] as const;

export const statCards = [
  { label: "Total Revenue", value: "₹2,45,000", change: "+20.1%" },
  { label: "Total Projects", value: "24", change: "+15.3%" },
  { label: "Total Clients", value: "320", change: "+18.7%" },
  { label: "Employees", value: "45", change: "+12.5%" },
];

export const salesOverview = [
  { month: "Jan", value: 12000 },
  { month: "Feb", value: 18000 },
  { month: "Mar", value: 14000 },
  { month: "Apr", value: 22000 },
  { month: "May", value: 19000 },
  { month: "Jun", value: 27000 },
  { month: "Jul", value: 24000 },
];

export const projectProgress = [
  { name: "Completed", value: 75, color: "#0ea88a" },
  { name: "In Progress", value: 15, color: "#2563eb" },
  { name: "On Hold", value: 5, color: "#f59e0b" },
  { name: "Not Started", value: 5, color: "#ef4444" },
];

export const myTasks = [
  { label: "To Do", count: 12, color: "bg-slate-100 text-slate-700" },
  { label: "In Progress", count: 8, color: "bg-blue-50 text-blue-700" },
  { label: "Review", count: 5, color: "bg-amber-50 text-amber-700" },
  { label: "Done", count: 18, color: "bg-brand-50 text-brand-600" },
];

export const upcomingEvents = [
  { label: "Team Meeting", when: "Today, 10:00 AM" },
  { label: "Project Deadline", when: "Tomorrow" },
  { label: "Client Call", when: "May 25, 2024" },
];

export const taskList = [
  { title: "Design Homepage", status: "In Progress" },
  { title: "Client Proposal", status: "Review" },
  { title: "Bug Fixes", status: "To Do" },
];
