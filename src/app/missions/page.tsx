import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";

export default async function MissionsPage() {
  const runs = await prisma.missionRun.findMany({ orderBy: { createdAt: "desc" }, take: 40 });

  const byAgent = runs.reduce<Record<string, number>>((acc, run) => {
    acc[run.agentId] = (acc[run.agentId] || 0) + 1;
    return acc;
  }, {});

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-xl font-semibold">Mission Control</h1>
          <p className="mt-1 text-sm text-zinc-300">
            Autonomous runs from your sub-agent stack. Run <code>npm run missions</code> to execute now.
          </p>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Total Runs" value={runs.length} />
          <Stat label="Successful" value={runs.filter((r) => r.status === "success").length} />
          <Stat label="Errors" value={runs.filter((r) => r.status === "error").length} />
          <Stat label="Active Agents" value={Object.keys(byAgent).length} />
        </section>

        <section className="glass p-5">
          <h2 className="mb-3 text-lg font-semibold">Recent Mission Runs</h2>
          <div className="space-y-3">
            {runs.length === 0 ? (
              <p className="text-sm text-zinc-400">No runs yet.</p>
            ) : (
              runs.map((run) => (
                <div key={run.id} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium text-zinc-100">{run.agentId} · {run.mission}</p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        run.status === "success"
                          ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30"
                          : "bg-red-500/20 text-red-200 border border-red-400/30"
                      }`}
                    >
                      {run.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-300">{run.summary}</p>
                  {run.details ? (
                    <pre className="mt-2 whitespace-pre-wrap rounded-lg border border-white/10 bg-zinc-950/70 p-3 text-xs text-zinc-400">
                      {run.details}
                    </pre>
                  ) : null}
                  <p className="mt-2 text-xs text-zinc-500">
                    {formatDistanceToNow(new Date(run.createdAt), { addSuffix: true })}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="glass p-5">
      <p className="stat-title">{label}</p>
      <p className="stat-value mt-2">{value}</p>
    </div>
  );
}
