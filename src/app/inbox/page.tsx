import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";

export default async function InboxPage() {
  const [jobs, leads] = await Promise.all([
    prisma.jobApplication.findMany({
      where: { stage: "discovered" },
      orderBy: { discoveredAt: "desc" },
      take: 30,
    }),
    prisma.clientLead.findMany({
      where: { stage: "lead", source: { not: "manual" } },
      orderBy: { discoveredAt: "desc" },
      take: 30,
    }),
  ]);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-xl font-semibold">Discovery Inbox</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Auto-collected opportunities from sync jobs. Run <code>npm run sync</code> to refresh.
          </p>
        </div>

        <section className="grid gap-4 lg:grid-cols-2">
          <div className="glass p-5">
            <h2 className="mb-3 text-lg font-semibold">New Jobs ({jobs.length})</h2>
            <div className="space-y-2">
              {jobs.length === 0 ? (
                <p className="text-sm text-zinc-400">No discovered jobs right now.</p>
              ) : (
                jobs.map((job) => (
                  <div key={job.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                    <p className="font-medium text-zinc-100">{job.company}</p>
                    <p className="text-sm text-zinc-300">{job.role}</p>
                    <p className="text-xs text-zinc-400">{job.location || "Remote"} · {job.source}</p>
                    <p className="text-xs text-zinc-500">
                      {formatDistanceToNow(new Date(job.discoveredAt), { addSuffix: true })}
                      {typeof job.matchScore === "number" ? ` · match ${job.matchScore}/100` : ""}
                    </p>
                    {job.link ? (
                      <a href={job.link} target="_blank" className="mt-2 inline-block text-xs text-emerald-300 underline" rel="noreferrer">
                        Open posting
                      </a>
                    ) : null}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="mb-3 text-lg font-semibold">New Client Leads ({leads.length})</h2>
            <div className="space-y-2">
              {leads.length === 0 ? (
                <p className="text-sm text-zinc-400">No discovered leads right now.</p>
              ) : (
                leads.map((lead) => (
                  <div key={lead.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                    <p className="font-medium text-zinc-100">{lead.business}</p>
                    <p className="text-sm text-zinc-300">{lead.name}</p>
                    <p className="text-xs text-zinc-400">{lead.source}</p>
                    <p className="text-xs text-zinc-500">
                      {formatDistanceToNow(new Date(lead.discoveredAt), { addSuffix: true })}
                      {typeof lead.matchScore === "number" ? ` · match ${lead.matchScore}/100` : ""}
                    </p>
                    {lead.notes ? <p className="mt-2 text-xs text-zinc-400">{lead.notes}</p> : null}
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
