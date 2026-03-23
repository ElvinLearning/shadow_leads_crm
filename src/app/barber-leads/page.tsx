import DashboardShell from "@/components/dashboard/shell";
import { createClientLead, updateClientStage } from "@/actions/tracker";
import { prisma } from "@/lib/prisma";

const stages = ["lead", "contacted", "proposal", "won", "lost"] as const;


function isValidEmail(email?: string | null) {
  if (!email) return false;
  const e = String(email).trim().toLowerCase();
  if (e.length < 6 || e.length > 254) return false;
  if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(e)) return false;
  if (e.includes("..")) return false;

  const [local, domain] = e.split("@");
  if (!local || !domain) return false;
  if (local.startsWith(".") || local.endsWith(".")) return false;
  if (domain.startsWith("-") || domain.endsWith("-")) return false;

  const blockedDomains = new Set(["example.com", "test.com", "email.com", "domain.com"]);
  if (blockedDomains.has(domain)) return false;

  const labels = domain.split(".");
  if (labels.some((l) => !l || l.startsWith("-") || l.endsWith("-"))) return false;

  return true;
}

function outreachSubject(business: string) {
  return `Quick idea to reduce no-shows at ${business}`;
}

function outreachBody(name: string, business: string) {
  return `Hi ${name || "there"},

I took a quick look at ${business} and saw an opportunity to recover missed appointments.

I help barbershops reduce no-shows with a lightweight reminder + confirmation flow (no platform switch required).

If useful, I can send a free 3-point booking-flow audit for ${business}.

Best regards,
Cozy Digital
hello@cozydigital.org

P.S. If this isn't relevant, reply "pass" and I won't follow up again.`;
}

function gmailComposeLink(email: string, subject: string, body: string) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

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
                      {stageLeads.map((lead) => {
                        const subject = outreachSubject(lead.business);
                        const body = outreachBody(lead.name, lead.business);
                        const canEmail = isValidEmail(lead.contactEmail);
                        return (
                          <div key={lead.id} className="rounded-lg border border-white/10 bg-zinc-950/50 p-2">
                            <p className="text-sm font-medium text-zinc-100">{lead.business}</p>
                            <p className="text-xs text-zinc-400">{lead.name}</p>
                            <p className="text-xs text-zinc-500">{lead.value ? `$${lead.value}` : "No value"}</p>

                            <div className="mt-2 space-y-1">
                              {canEmail ? (
                                <>
                                  <a href={gmailComposeLink(lead.contactEmail || "", subject, body)} target="_blank" className="btn inline-block w-full text-center" rel="noreferrer">
                                    Open in Gmail
                                  </a>
                                </>
                              ) : (
                                <p className="text-[11px] text-yellow-300">Add contact email to send outreach.</p>
                              )}
                            </div>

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
                        );
                      })}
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
