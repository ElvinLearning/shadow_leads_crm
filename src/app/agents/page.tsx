import DashboardShell from "@/components/dashboard/shell";
import { agentTeam } from "@/lib/agents";

export default function AgentsPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-xl font-semibold">Agent HQ</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Your delegated team for jobs, clients, planning, and shipping features.
          </p>
        </div>

        <section className="grid gap-4 lg:grid-cols-2">
          {agentTeam.map((agent) => (
            <div key={agent.id} className="glass p-5">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-lg font-semibold">{agent.name}</h2>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-200">
                  {agent.status}
                </span>
              </div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">Codename: {agent.codename}</p>
              <p className="mt-2 text-sm text-zinc-300">{agent.mission}</p>
              <p className="mt-2 text-xs text-zinc-400">Cadence: {agent.cadence}</p>

              <div className="mt-3">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Outputs</p>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-sm text-zinc-200">
                  {agent.outputs.map((out) => (
                    <li key={out}>{out}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-3 text-xs text-zinc-400">
                Handoff → {agent.handoffTo.length ? agent.handoffTo.join(", ") : "none"}
              </div>
            </div>
          ))}
        </section>
      </div>
    </DashboardShell>
  );
}
