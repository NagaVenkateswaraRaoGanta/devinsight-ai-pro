export function DashboardHeader() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div>
        <h1 className="text-3xl font-bold sm:text-4xl">
          DevInsight Dashboard
        </h1>

        <p className="mt-2 text-slate-400">
          AI Repository Intelligence Workspace
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 px-5 py-3">
        <p className="text-sm text-slate-400">
          Active Workspace
        </p>

        <h2 className="mt-1 font-semibold text-violet-400">
          Production Environment
        </h2>
      </div>
    </div>
  );
}
