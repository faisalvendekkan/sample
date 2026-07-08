# Digitalizer — CRM · HRM · Project Management Dashboard

An all-in-one business management dashboard scaffold, inspired by the Digitalizer product design: CRM, HRM and project management in a single app.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Recharts.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Structure

- `src/app/(dashboard)/layout.tsx` — shared sidebar + topbar shell for all dashboard routes
- `src/app/(dashboard)/page.tsx` — main dashboard (stat cards, sales chart, project progress donut, tasks, upcoming events)
- `src/app/(dashboard)/{leads,projects,tasks,hrm,tickets,clients,invoices,reports,settings}/page.tsx` — module pages
- `src/components/layout/` — `Sidebar` and `Topbar`
- `src/components/dashboard/` — dashboard widgets (`StatCard`, `SalesOverviewChart`, `ProjectProgressChart`, `MyTasksWidget`, `UpcomingEvents`, `PlaceholderPage`)
- `src/lib/data.ts` — mock data for nav items and widgets

## Next steps

This scaffold covers the dashboard shell and UI only, with mock data. To turn it into a real product:

- Add a database (e.g. PostgreSQL via Prisma) and replace `src/lib/data.ts` with real queries
- Add authentication and role-based access control
- Build out the Leads/Projects/Tasks/HRM/Tickets/Clients/Invoices modules (currently placeholders)
- Add Kanban and Gantt views for Projects/Tasks
- Integrate e-signature, payments, and real-time notifications (Slack/Pusher/OneSignal)
