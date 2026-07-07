import { useAuth } from "../context/AuthContext";

export function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">Abilix CRM</h1>
          <p className="text-xs text-slate-500">Welcome back, {user?.name}</p>
        </div>
        <button
          onClick={() => logout()}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100"
        >
          Log out
        </button>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-base font-semibold text-slate-900">Phase 1 complete</h2>
          <p className="mt-2 text-sm text-slate-600">
            You are securely logged in as <span className="font-medium">{user?.roleName}</span>. Lead
            management, the CRM pipeline, AI automation, and the rest of the platform will appear here as
            each phase is built.
          </p>
        </div>
      </main>
    </div>
  );
}
