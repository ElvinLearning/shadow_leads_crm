import { runBossCycle, runLeadRefreshOnly } from "@/actions/boss";
import { prisma } from "@/lib/prisma";

export default async function CozyBossPage() {
  const [leads, contacted, won, latestRuns] = await Promise.all([
    prisma.clientLead.count({ where: { stage: "lead" } }),
    prisma.clientLead.count({ where: { stage: "contacted" } }),
    prisma.clientLead.count({ where: { stage: "won" } }),
    prisma.missionRun.findMany({ where: { agentId: "boss-mode" }, orderBy: { createdAt: "desc" }, take: 6 }),
  ]);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative overflow-hidden border-b border-amber-300/20 bg-gradient-to-br from-amber-900/30 via-zinc-900 to-zinc-950">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #f59e0b 0, transparent 40%), radial-gradient(circle at 80% 30%, #fb7185 0, transparent 35%)" }} />
        <div className="relative mx-auto max-w-6xl px-6 py-12 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital</p>
          <h1 className="mt-3 text-3xl font-semibold">Cozy Digital Command Center</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-200">Business-only control room for lead generation, pipeline status, and partner execution.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <form action={runLeadRefreshOnly}>
              <button className="btn btn-primary" type="submit">Find New Leads</button>
            </form>
            <form action={runBossCycle}>
              <button className="btn" type="submit">Run Full Business Cycle</button>
            </form>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <a className="btn" href="/cozy-leads">Lead Spreadsheet</a>
            <a className="btn" href="/cozy-boss/bookings">Bookings</a>
            <a className="btn" href="/collab">Partner Collab</a>
            <a className="btn" href="/cozy">Public Site</a>
            <a className="btn" href="/barber-offer">Service Details</a>
            <a className="btn" href="/cozy-booking">Booking Page</a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 py-8 sm:grid-cols-3">
        <Card title="Leads" value={String(leads)} />
        <Card title="Contacted" value={String(contacted)} />
        <Card title="Won" value={String(won)} />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-lg font-semibold">Recent Automation Runs</h2>
          <div className="mt-3 space-y-2">
            {latestRuns.length === 0 ? (
              <p className="text-sm text-zinc-400">No runs yet. Use the actions above.</p>
            ) : (
              latestRuns.map((run) => (
                <div key={run.id} className="rounded-xl border border-white/10 bg-zinc-950/60 p-3">
                  <p className="text-sm text-zinc-100">{run.summary}</p>
                  <p className="text-xs text-zinc-500">{new Date(run.createdAt).toLocaleString()}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-amber-300/20 bg-black/20 p-5 text-center">
      <p className="text-xs uppercase tracking-wide text-zinc-400">{title}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
    </div>
  );
}
