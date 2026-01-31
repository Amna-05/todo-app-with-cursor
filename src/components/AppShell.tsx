import type { ReactNode } from "react";
import { useAuth } from "./AuthProvider";

export function AppShell({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="flex items-baseline gap-2">
            <span className="bg-gradient-t-r from-indigo-600 to-purple-600 bg-clip-text text-lg font-semibold tracking-tight text-transparent">
              FocusFlow
            </span>
            <span className="text-xs text-slate-500">Todos & priorities</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            {user && (
              <>
                <span className="text-slate-600">Hi, {user.username}</span>
                <button
                  onClick={logout}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
    </div>
  );
}


