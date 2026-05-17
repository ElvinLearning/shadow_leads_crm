import DashboardShell from "@/components/dashboard/shell";
import { agentTeam } from "@/lib/agents";
import { prisma } from "@/lib/prisma";

export default async function AgentsPage() {
  const missionRuns = await prisma.missionRun.findMany({
    orderBy: { startedAt: "desc" },
    take: 10,
  });

  const agentStatuses = missionRuns.reduce(
    (acc, run) => {
      const key = run.agentId;
      if (!acc[key]) acc[key] = { lastRun: run, totalRuns: 0, success: 0, errors: 0 };
      acc[key].totalRuns++;
      if (run.status === "success") acc[key].success++;
      else acc[key].errors++;
      acc[key].lastRun = run.startedAt > acc[key].lastRun.startedAt ? run : acc[key].lastRun;
      return acc;
    },
    {} as Record<string, { lastRun: (typeof missionRuns)[number]; totalRuns: number; success: number; errors: number }>
  );

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <section className="glass p-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-amber-300/70">Ops</p>
              <h1 className="mt-1 text-2xl font-semibold text-white">Agents & Credits</h1>
              <p className="mt-1 text-sm text-zinc-400">Agent team status, last execution health, and credit burn proxy.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-100">
                {agentTeam.filter((a) => a.status === "active").length} active agents
              </span>
              <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-100">
                {agentTeam.length} total
              </span>
            </div>
          </div>

          {/* KPI strip */}
          <div className="mt-5 grid grid-cols-3 gap-3">
            <Kpi label="Total Runs" value={missionRuns.length} tonal="amber" />
            <Kpi label="Success Rate" value={missionRuns.length > 0
              ? `${Math.round((missionRuns.filter((r) => r.status === "success").length / missionRuns.length) * 100)}%`
              : "—"}
              tonal="emerald" />
            <Kpi label="Agents Active" value={agentTeam.filter((a) => a.status === "active").length} tonal="purple" />
          </div>
        </section>

        {/* Agent Cards */}
        <section className="grid gap-4 lg:grid-cols-2">
          {agentTeam.map((agent) => {
            const stats = agentStatuses[agent.id];
            return (
              <div key={agent.id} className="glass p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold text-white">{agent.name}</h2>
                    <p className="text-[0.65rem] uppercase tracking-wide text-zinc-500">Codename: {agent.codename}</p>
                  </div>
                  <StatusBadge status={agent.status} runs={stats?.totalRuns} errors={stats?.errors} />
                </div>

                <p className="text-sm text-zinc-300">{agent.mission}</p>
                <p className="mt-2 text-xs text-zinc-400">Cadence: {agent.cadence}</p>

                {/* Outputs */}
                <div className="mt-3">
                  <p className="text-xs uppercase tracking-wide text-zinc-500">Outputs</p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-sm text-zinc-200">
                    {agent.outputs.map((out) => <li key={out}>{out}</li>)}
                  </ul>
                </div>

                {/* Last run info */}
                {stats ? (
                  <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg border border-white/8 bg-black/20 p-2.5 text-center">
                    <div>
                      <p className="text-[0.6rem] uppercase tracking-wide text-zinc-500">Runs</p>
                      <p className="text-sm font-semibold text-zinc-100">{stats.totalRuns}</p>
                    </div>
                    <div>
                      <p className="text-[0.6rem] uppercase tracking-wide text-zinc-500">Success</p>
                      <p className="text-sm font-semibold text-emerald-300">{stats.success}</p>
                    </div>
                    <div>
                      <p className="text-[0.6rem] uppercase tracking-wide text-zinc-500">Errors</p>
                      <p className={`text-sm font-semibold ${stats.errors > 0 ? "text-red-300" : "text-emerald-300"}`}>{stats.errors}</p>
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-zinc-500">No runs recorded yet.</p>
                )}

                {/* Hand-off */}
                <div className="mt-3 flex items-center gap-2 text-xs text-zinc-400">
                  <span>Handoff →</span>
                  {agent.handoffTo.length > 0
                    ? agent.handoffTo.map((h) => (
                        <span key={h} className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5">{h}</span>
                      ))
                    : <span>N/A</span>}
                </div>
              </div>
            );
          })}
        </section>

        {/* Recent Mission Runs */}
        <section className="glass p-5">
          <h2 className="text-base font-semibold">Recent Mission Runs</h2>
          <p className="mt-1 text-sm text-zinc-400">Last 10 executions across all agents.</p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-zinc-400">
                <tr>
                  <th className="pb-2 pr-4">Agent</th>
                  <th className="pb-2 pr-4">Mission</th>
                  <th className="pb-2 pr-4">Result</th>
                  <th className="pb-2 pr-4">Duration</th>
                  <th className="pb-2 pr-4">When</th>
                </tr>
              </thead>
              <tbody>
                {missionRuns.length === 0 ? (
                  <tr><td colSpan={5} className="py-6 text-center text-zinc-500">No mission runs recorded.</td></tr>
                ) : (
                  missionRuns.map((run) => {
                    const agent = agentTeam.find((a) => a.id === run.agentId);
                    const durSec = run.finishedAt ? Math.round((run.finishedAt.getTime() - run.startedAt.getTime()) / 1000) : null;
                    return (
                      <tr key={run.id} className="border-t border-white/8">
                        <td className="py-3 pr-4">
                          <p className="font-medium text-zinc-100">{agent?.name ?? run.agentId}</p>
                        </td>
                        <td className="py-3 pr-4 text-zinc-300 max-w-[200px] truncate">{run.mission}</td>
                        <td className="py-3 pr-4">
                          <span className={`rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wide ${
                            run.status === "success"
                              ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-200"
                              : "border-red-400/30 bg-red-500/15 text-red-200"
                          }`}>{run.status}</span>
                        </td>
                        <td className="py-3 pr-4 text-zinc-300">{durSec != null ? `${durSec}s` : "—"}</td>
                        <td className="py-3 pr-4 text-zinc-400">
                          {run.startedAt.toLocaleDateString()} {run.startedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Credit Burn Proxy bar */}
        <CreditBurnProxy totalRuns={missionRuns.length} />
      </div>
    </DashboardShell>
  );
}

function Kpi({ label, value, tonal }: { label: string; value: string | number; tonal: "amber" | "emerald" | "purple" }) {
  const colors = { amber: "text-amber-300", emerald: "text-emerald-300", purple: "text-purple-300" };
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-3 text-center">
      <p className={`text-2xl font-bold ${colors[tonal]}`}>{value}</p>
      <p className="text-[0.65rem] uppercase tracking-wide text-zinc-500">{label}</p>
    </div>
  );
}

function StatusBadge({ status, runs, errors }: { status: string; runs?: number; errors?: number }) {
  const activeColor = "border-emerald-400/30 bg-emerald-500/15 text-emerald-200";
  const standbyColor = "border-zinc-500/30 bg-zinc-500/10 text-zinc-300";
  const errColor = errors && errors > 0 ? "border-amber-400/30 bg-amber-500/10 text-amber-100" : activeColor;
  const cls = status === "active" ? errColor : standbyColor;
  const label = runs != null ? `${runs} runs` : status;
  return <span className={`rounded-full border px-2 py-0.5 text-xs font-medium ${cls}`}>{label}</span>;
}

function CreditBurnProxy({ totalRuns }: { totalRuns: number }) {
  // Proxy for credit burn: total mission runs * ~500 tokens avg per call
  // This is a placeholder until real provider billing is wired up
  const proxyTokens = totalRuns * 500;
  const proxyUsd = (proxyTokens / 1_000_000 * 3).toFixed(2); // rough Sonnet rate
  return (
    <section className="glass p-5">
      <h2 className="text-base font-semibold">Credit Burn Proxy</h2>
      <p className="mt-1 text-sm text-zinc-400">Estimated credit consumption based on mission run count. Replace with real billing data later.</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <ProxyStat label="Mission Runs" value={String(totalRuns)} />
        <ProxyStat label="Est. Tokens" value={proxyTokens > 1000 ? `${(proxyTokens / 1000).toFixed(0)}k` : String(proxyTokens)} />
        <ProxyStat label="Est. Cost (USD)" value={`$${proxyUsd}`} />
        <ProxyStat label="Avg/Run" value={`${proxyTokens / Math.max(1, totalRuns)} tok`} />
      </div>
    </section>
  );
}

function ProxyStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-3 text-center">
      <p className="text-[0.65rem] uppercase tracking-wide text-zinc-500">{label}</p>
      <p className="mt-1.5 text-lg font-semibold text-zinc-100">{value}</p>
    </div>
  );
}
