import type { ReactNode } from "react";
import "../globals.css";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-center text-xl font-semibold tracking-tight text-slate-900">
          FocusFlow
        </h1>
        <p className="mb-6 text-center text-sm text-slate-500">
          Stay on top of what matters next.
        </p>
        {children}
      </div>
    </div>
  );
}


