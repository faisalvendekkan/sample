# Abilix AI CRM & Business Automation Platform

Custom CRM and business-automation system (no n8n). One Node.js process serves the
API, the built React frontend, uploads, and background automation jobs — ready for
Hostinger Node.js hosting.

**Stack:** React + Vite + TypeScript + Tailwind (frontend) · Node.js + Express +
TypeScript (backend) · MySQL/MariaDB · JWT auth.

## Build status

This app is being built phase by phase. See `PROGRESS.md` for what's done so far.

- [x] Phase 0 — Project scaffolding
- [x] Phase 1 — Database schema + secure admin login
- [ ] Phase 2 — Dashboard + Lead Management + Kanban CRM pipeline
- [ ] Phase 3 — MySQL job queue + AI lead analysis + scoring
- [ ] Phase 4 — AI replies (email/WhatsApp) + follow-ups
- [ ] Phase 5 — Appointments + proposals + PDF generation
- [ ] Phase 6 — Customers/onboarding + projects + tasks
- [ ] Phase 7 — Notifications + activity timeline + automation rules
- [ ] Phase 8 — Reports/analytics + AI settings + company settings + audit logs UI
- [ ] Phase 9 — Hardening, mobile responsiveness, deployment docs

## Local setup

1. **Install a MySQL/MariaDB server** if you don't already have one running (v10.6+ / MySQL 8+).
2. **Copy the environment file** and fill in your database + secret values:
   ```
   cp .env.example .env
   ```
3. **Install dependencies:**
   ```
   npm install
   ```
4. **Create the database schema:**
   ```
   npm run db:init
   ```
5. **Seed baseline data** (roles, services, default settings, and the admin login):
   ```
   npm run db:seed
   ```
   This creates the admin account using `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` from your `.env`.
6. **Run in development** (two terminals):
   ```
   npm run dev            # backend API on http://localhost:4000
   npm run dev:frontend   # frontend on http://localhost:5173
   ```
   Open http://localhost:5173 and log in with your seeded admin credentials.

## Production build (same steps used on Hostinger)

```
npm install
npm run db:init
npm run db:seed
npm run build
npm start
```

`npm start` runs a single Node.js process on `PORT` (from `.env`) that serves the
API (`/api/*`) and the built frontend together — no separate frontend host or
worker process needed.

## Project layout

```
backend/    Express + TypeScript API, background jobs, DB scripts
frontend/   React + Vite + TypeScript + Tailwind UI
database/   schema.sql, seed.sql
uploads/    Generated files (proposals, avatars, etc.) — gitignored
```
