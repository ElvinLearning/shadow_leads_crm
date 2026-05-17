import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import { runBossCycle, runLeadRefreshOnly } from "@/actions/boss";
import { formatDistanceToNow } from "date-fns";

export default async function BossPage() {
  const [pendingApprovals, discoveredJobs, leads, latestRuns] = await Promise.all([
    prisma.draftItem.count({ where: { status: "pending" } }),
    prisma.jobApplication.count({ where: { stage: "discovered" } }),
    prisma.clientLead.count({ where: { stage: "lead" } }),
    prisma.missionRun.findMany({ where: { agentId: "boss-mode" }, orderBy: { createdAt: "desc" }, take: 8 }),
  ]);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-2xl font-semibold">Boss Mode</h1>
          <p className="mt-1 text-sm text-zinc-300">One command to run operations while you stay focused on decisions.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <form action={runBossCycle}>
              <button className="btn btn-primary" type="submit">GO · Run Full Cycle</button>
            </form>
            <form action={runLeadRefreshOnly} className="flex items-center gap-2">
              <input name="confirm" className="input" placeholder="RUN LEADS" />
              <button className="btn" type="submit">Run Lead Scraper</button>
            </form>
          </div>
        </div>

        <section className="grid gap-4 sm:grid-cols-3">
          <Card title="Pending Approvals" value={String(pendingApprovals)} sub="Review in Approvals" />
          <Card title="Discovered Jobs" value={String(discoveredJobs)} sub="Triage in Jobs" />
          <Card title="Lead Pool" value={String(leads)} sub="Manage in Clients" />
        </section>

        <section className="glass p-5">
          <h2 className="mb-3 text-lg font-semibold">Executive Brief (Recent GO Runs)</h2>
          <div className="space-y-2">
            {latestRuns.length === 0 ? (
              <p className="text-sm text-zinc-400">No GO runs yet. Hit the button above.</p>
            ) : (
              latestRuns.map((run) => (
                <div key={run.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <p className="text-sm text-zinc-100">{run.summary}</p>
                  <p className="text-xs text-zinc-400">{formatDistanceToNow(new Date(run.createdAt), { addSuffix: true })}</p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function Card({ title, value, sub }: { title: string; value: string; sub: string }) {
  return (
    <div className="glass p-5">
      <p className="stat-title">{title}</p>
      <p className="stat-value mt-2">{value}</p>
      <p className="mt-2 text-xs text-zinc-400">{sub}</p>
    </div>
  );
}
