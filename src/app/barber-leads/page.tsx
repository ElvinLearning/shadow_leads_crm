import DashboardShell from "@/components/dashboard/shell";
import { createClientLead, updateClientStage } from "@/actions/tracker";
import { prisma } from "@/lib/prisma";

const stages = ["lead", "contacted", "proposal", "won", "lost"] as const;

export default async function BarberLeadsPage() {
  const allLeads = await prisma.clientLead.findMany({ orderBy: { updatedAt: "desc" } });

  const leads = allLeads.filter((l) => {
    const b = (l.business || "").toLowerCase();
    const n = (l.notes || "").toLowerCase();
    return b.includes("barber") || n.includes("[barber]") || n.includes("barbershop");
  });

  const value = leads.reduce((sum, l) => sum + (l.value ?? 0), 0);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-xl font-semibold">Barbershop Leads</h1>
          <p className="mt-1 text-sm text-zinc-300">Add barber prospects, track stage movement, and manage outreach progress.</p>
        </div>

        <section className="grid gap-4 sm:grid-cols-3">
          <Stat title="Total Leads" value={String(leads.length)} />
          <Stat title="Pipeline Value" value={`$${value.toLocaleString()}`} />
          <Stat title="Won" value={String(leads.filter((l) => l.stage === "won").length)} />
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <form action={createClientLead} className="glass space-y-3 p-5">
            <h2 className="text-lg font-semibold">Add Barbershop Lead</h2>
            <input className="input" name="name" placeholder="Owner / Manager name" required />
            <input className="input" name="business" placeholder="Barbershop name" required />
            <input className="input" name="contactEmail" placeholder="Email" />
            <input className="input" name="contactPhone" placeholder="Phone" />
            <input className="input" name="website" placeholder="Website" />
            <input className="input" name="value" type="number" min={0} placeholder="Potential value ($)" />
            <select className="input" name="stage" defaultValue="lead">
              {stages.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <textarea className="input" name="notes" rows={3} defaultValue="[barber] " placeholder="Notes" />
            <button className="btn btn-primary" type="submit">Add Lead</button>
          </form>

          <div className="glass p-5 lg:col-span-2">
            <h2 className="mb-3 text-lg font-semibold">Pipeline Board</h2>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {stages.map((stage) => {
                const stageLeads = leads.filter((l) => l.stage === stage);
                return (
                  <div key={stage} className="rounded-xl border border-white/10 bg-black/20 p-3">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-300">{stage} ({stageLeads.length})</p>
                    <div className="space-y-2">
                      {stageLeads.length === 0 ? <p className="text-xs text-zinc-500">No leads</p> : null}
                      {stageLeads.map((lead) => (
                        <div key={lead.id} className="rounded-lg border border-white/10 bg-zinc-950/50 p-2">
                          <p className="text-sm font-medium text-zinc-100">{lead.business}</p>
                          <p className="text-xs text-zinc-400">{lead.name}</p>
                          <p className="text-xs text-zinc-500">{lead.value ? `$${lead.value}` : "No value"}</p>
                          <form action={updateClientStage} className="mt-2 flex gap-2">
                            <input type="hidden" name="id" value={lead.id} />
                            <select className="input" name="stage" defaultValue={lead.stage}>
                              {stages.map((s) => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                            <button className="btn" type="submit">Move</button>
                          </form>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function Stat({ title, value }: { title: string; value: string }) {
  return (
    <div className="glass p-5">
      <p className="stat-title">{title}</p>
      <p className="stat-value mt-2">{value}</p>
    </div>
  );
}
