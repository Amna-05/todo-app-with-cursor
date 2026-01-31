export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
      <section className="w-full max-w-xl rounded-2xl bg-white p-10 text-center shadow-lg">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          FocusFlow
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          A simple space to capture tasks, sort by priority, and always know
          what&apos;s next.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3 text-sm sm:flex-row sm:justify-center">
          <a
            href="/signup"
            className="inline-flex w-full items-center justify-center rounded-full bg-slate-900 px-6 py-2 font-medium text-white shadow-sm hover:bg-slate-800 sm:w-auto"
          >
            Get started
          </a>
          <a
            href="/login"
            className="inline-flex w-full items-center justify-center rounded-full border border-slate-200 px-6 py-2 font-medium text-slate-700 hover:bg-slate-50 sm:w-auto"
          >
            I already have an account
          </a>
        </div>
      </section>
    </main>
  );
}
