import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";
import { agentTeam } from "@/lib/agents";
import { econClassItems, urgencyLabel } from "@/lib/course";

export default async function DashboardPage() {
  const [jobs, study, clients, tasks, goals, missionRuns] = await Promise.all([
    prisma.jobApplication.findMany({ orderBy: { discoveredAt: "desc" } }),
    prisma.studySession.findMany({ orderBy: { happenedAt: "desc" } }),
    prisma.clientLead.findMany({ orderBy: { discoveredAt: "desc" } }),
    prisma.task.findMany({ where: { completed: false }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.goal.findMany({ where: { status: "active" }, orderBy: { updatedAt: "desc" }, take: 4 }),
    prisma.missionRun.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
  ]);

  const discoveredJobs = jobs.filter((j) => j.stage === "discovered").length;
  const interviews = jobs.filter((j) => j.stage === "interview").length;
  const offers = jobs.filter((j) => j.stage === "offer").length;
  const discoveredLeads = clients.filter((c) => c.stage === "lead" && c.source !== "manual").length;
  const studyMins = study.reduce((sum, s) => sum + s.minutes, 0);
  const clientPipeline = clients.reduce((sum, c) => sum + (c.value ?? 0), 0);

  const classDueSoon = econClassItems.filter((i) => i.status === "todo" && ["due-now", "due-soon"].includes(urgencyLabel(i))).length;
  const missionsSuccess = missionRuns.filter((m) => m.status === "success").length;
  const missionsLast = missionRuns[0];

  const recent = [
    ...jobs.slice(0, 3).map((j) => ({
      label: `${j.stage === "discovered" ? "Discovered" : "Applied"}: ${j.company} · ${j.role}`,
      when: j.discoveredAt,
    })),
    ...study.slice(0, 2).map((s) => ({
      label: `Study: ${s.track} · ${s.topic} (${s.minutes}m)`,
      when: s.happenedAt,
    })),
    ...clients.slice(0, 2).map((c) => ({
      label: `Client: ${c.business} · ${c.stage}`,
      when: c.discoveredAt,
    })),
  ]
    .sort((a, b) => +new Date(b.when) - +new Date(a.when))
    .slice(0, 7);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
          <StatCard title="Job Pipeline" value={jobs.length} sub={`${discoveredJobs} discovered · ${interviews} interviews · ${offers} offers`} />
          <StatCard title="Study Minutes" value={studyMins} sub="Total logged" />
          <StatCard title="Client Pipeline" value={`$${clientPipeline.toLocaleString()}`} sub={`${clients.length} tracked leads`} />
          <StatCard title="Inbox Items" value={discoveredJobs + discoveredLeads} sub={`${discoveredJobs} jobs · ${discoveredLeads} leads`} />
          <StatCard title="Class Due Soon" value={classDueSoon} sub="econ deadlines in next 3 days" />
          <StatCard title="Mission Runs" value={missionRuns.length} sub={`${missionsSuccess} successful in latest batch`} />
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="glass p-5 lg:col-span-2">
            <h2 className="mb-3 text-lg font-semibold">Momentum Feed</h2>
            <div className="space-y-2">
              {recent.length === 0 ? (
                <p className="text-sm text-zinc-400">No activity yet — run sync and log your first move today.</p>
              ) : (
                recent.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-black/20 p-3 text-sm">
                    <p className="text-zinc-100">{item.label}</p>
                    <p className="text-xs text-zinc-400">{formatDistanceToNow(new Date(item.when), { addSuffix: true })}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="mb-3 text-lg font-semibold">Active Goals</h2>
            <div className="space-y-3">
              {goals.length === 0 ? (
                <p className="text-sm text-zinc-400">No goals yet.</p>
              ) : (
                goals.map((g) => {
                  const pct = g.targetValue ? Math.min(100, Math.round((g.currentValue / g.targetValue) * 100)) : 0;
                  return (
                    <div key={g.id}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>{g.title}</span>
                        <span className="text-zinc-400">{pct}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div className="h-full rounded-full bg-emerald-500" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="glass p-5 lg:col-span-2 text-sm text-zinc-300">
            <p>
              Tip: run <code>npm run sync</code> any time to pull new jobs/leads. Then triage everything in <strong>Inbox</strong>.
            </p>
          </div>
          <div className="glass p-5">
            <p className="stat-title">Active Agents</p>
            <p className="stat-value mt-2">{agentTeam.length}</p>
            <p className="mt-2 text-xs text-zinc-400">Latest mission: {missionsLast ? missionsLast.summary : "none yet"}</p>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function StatCard({ title, value, sub }: { title: string; value: string | number; sub: string }) {
  return (
    <div className="glass p-5">
      <p className="stat-title">{title}</p>
      <p className="stat-value mt-2">{value}</p>
      <p className="mt-2 text-xs text-zinc-400">{sub}</p>
    </div>
  );
}
