import Link from "next/link";
import DashboardShell from "@/components/dashboard/shell";
import { createClientLead, updateClientStage } from "@/actions/tracker";
import { prisma } from "@/lib/prisma";

const stages = ["lead", "contacted", "proposal", "won", "lost"] as const;

export default async function ClientsPage() {
  const leads = await prisma.clientLead.findMany({ orderBy: { discoveredAt: "desc" } });
  const pipelineValue = leads.reduce((sum, l) => sum + (l.value ?? 0), 0);

  return (
    <DashboardShell>
      <div className="grid gap-6 lg:grid-cols-3">
        <form action={createClientLead} className="glass space-y-3 p-5">
          <h1 className="text-lg font-semibold">Add Client Lead</h1>
          <input className="input" name="name" placeholder="Contact name" required />
          <input className="input" name="business" placeholder="Business" required />
          <input className="input" name="contactEmail" placeholder="Contact email" />
          <input className="input" name="contactPhone" placeholder="Contact phone" />
          <input className="input" name="website" placeholder="Website" />
          <input className="input" name="value" type="number" min={0} placeholder="Potential value ($)" />
          <select className="input" name="stage" defaultValue="lead">
            {stages.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <textarea className="input" name="notes" rows={3} placeholder="Notes" />
          <button className="btn btn-primary" type="submit">Add Lead</button>
        </form>

        <div className="glass p-5 lg:col-span-2">
          <h2 className="text-lg font-semibold">Sales Pipeline</h2>
          <p className="mt-1 text-sm text-zinc-400">Tracked value: ${pipelineValue.toLocaleString()}</p>
          <div className="mb-3 mt-3 flex flex-wrap gap-2 text-xs text-zinc-300">
            {stages.map((stage) => (
              <span key={stage} className="rounded-full border border-white/10 bg-black/20 px-3 py-1">
                {stage}: {leads.filter((l) => l.stage === stage).length}
              </span>
            ))}
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {leads.length === 0 ? (
              <p className="text-sm text-zinc-400">No leads yet.</p>
            ) : (
              leads.map((lead) => (
                <div key={lead.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-zinc-100">{lead.business}</p>
                      <p className="text-sm text-zinc-300">{lead.name}</p>
                    </div>
                    <Link href={`/clients/${lead.id}`} className="btn">
                      Open
                    </Link>
                  </div>
                  <p className="text-xs text-zinc-400">{lead.value ? `$${lead.value}` : "No value yet"}</p>
                  <p className="text-xs text-zinc-500">{lead.source} {typeof lead.matchScore === "number" ? `· match ${lead.matchScore}/100` : ""}</p>
                  <form action={updateClientStage} className="mt-3 flex items-center gap-2">
                    <input type="hidden" name="id" value={lead.id} />
                    <select className="input" name="stage" defaultValue={lead.stage}>
                      {stages.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <button className="btn" type="submit">Update</button>
                  </form>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
