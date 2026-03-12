import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import { agentTeam } from "@/lib/agents";

export default async function CoachPage() {
  const [jobs, study, leads, reviews] = await Promise.all([
    prisma.jobApplication.count(),
    prisma.studySession.count(),
    prisma.clientLead.count(),
    prisma.weeklyReview.count(),
  ]);

  const nextActions = [
    "Apply to 5 targeted analyst/data roles this week",
    "Log 4 study sessions (cyber or CS)",
    "Contact 5 local businesses for website package offer",
    "Write weekly review every Sunday night",
  ];

  return (
    <DashboardShell>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="glass p-5 lg:col-span-2">
          <h1 className="text-xl font-semibold">Coach Console</h1>
          <p className="mt-2 text-sm text-zinc-300">
            This is your execution layer: fewer goals, higher consistency.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Metric label="Jobs Tracked" value={jobs} />
            <Metric label="Study Sessions" value={study} />
            <Metric label="Client Leads" value={leads} />
            <Metric label="Weekly Reviews" value={reviews} />
          </div>
        </div>

        <div className="glass p-5">
          <h2 className="text-lg font-semibold">This Week Focus</h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-200">
            {nextActions.map((item) => (
              <li key={item} className="rounded-xl border border-white/10 bg-black/20 p-3">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="glass p-5 lg:col-span-3">
          <h2 className="text-lg font-semibold">Delegation Status</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-3 lg:grid-cols-5">
            {agentTeam.map((agent) => (
              <div key={agent.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                <p className="text-sm font-medium text-zinc-100">{agent.codename}</p>
                <p className="text-xs text-zinc-400">{agent.name}</p>
                <p className="mt-2 text-[11px] text-zinc-400">{agent.cadence}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-3">
      <p className="text-xs uppercase tracking-wide text-zinc-400">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}
