import DashboardShell from "@/components/dashboard/shell";
import { bulkDeleteClientLeads, bulkUpdateClientStage, createClientLead, quickCaptureBarberLeads } from "@/actions/tracker";
import { prisma } from "@/lib/prisma";

const stages = ["lead", "contacted", "proposal", "won", "lost"] as const;
const sortOptions = ["updated_desc", "updated_asc", "business_asc", "business_desc", "value_desc", "value_asc"] as const;

type StageFilter = "all" | (typeof stages)[number];
type SortFilter = (typeof sortOptions)[number];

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

function isValidPhone(phone?: string | null) {
  if (!phone) return false;
  const digits = String(phone).replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function normalizePhoneHref(phone?: string | null) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return `+${digits}`;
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

function smsBody(name: string, business: string) {
  return `Hey ${name || "there"}, this is Cozy Digital. Quick idea for ${business} to reduce missed appointments with a simple reminder + confirmation flow. Want a free 3-point audit? Reply YES and I’ll send it. (Reply STOP to opt out)`;
}

function smsLink(phone: string, body: string) {
  return `sms:${normalizePhoneHref(phone)}?body=${encodeURIComponent(body)}`;
}

function stageHref(stage: StageFilter, sort: SortFilter, q: string) {
  const params = new URLSearchParams();
  params.set("stage", stage);
  params.set("sort", sort);
  if (q) params.set("q", q);
  return `/barber-leads?${params.toString()}`;
}

export default async function BarberLeadsPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = (await searchParams) || {};
  const stageParam = String(params.stage || "all") as StageFilter;
  const sortParam = String(params.sort || "updated_desc") as SortFilter;
  const q = String(params.q || "").trim().toLowerCase();

  const stage = (["all", ...stages] as const).includes(stageParam) ? stageParam : "all";
  const sort = sortOptions.includes(sortParam) ? sortParam : "updated_desc";

  const allLeads = await prisma.clientLead.findMany({ orderBy: { updatedAt: "desc" } });

  const barberLeads = allLeads.filter((l) => {
    const b = (l.business || "").toLowerCase();
    const n = (l.notes || "").toLowerCase();
    return b.includes("barber") || n.includes("[barber]") || n.includes("barbershop");
  });

  const filtered = barberLeads.filter((l) => {
    if (stage !== "all" && l.stage !== stage) return false;
    if (!q) return true;
    const hay = `${l.business} ${l.name} ${l.contactEmail || ""} ${l.contactPhone || ""} ${l.website || ""} ${l.notes || ""}`.toLowerCase();
    return hay.includes(q);
  });

  const leads = [...filtered].sort((a, b) => {
    switch (sort) {
      case "updated_asc":
        return new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
      case "business_asc":
        return a.business.localeCompare(b.business);
      case "business_desc":
        return b.business.localeCompare(a.business);
      case "value_desc":
        return (b.value || 0) - (a.value || 0);
      case "value_asc":
        return (a.value || 0) - (b.value || 0);
      case "updated_desc":
      default:
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    }
  });

  const value = leads.reduce((sum, l) => sum + (l.value ?? 0), 0);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-xl font-semibold">Barbershop Leads Spreadsheet</h1>
          <p className="mt-1 text-sm text-zinc-300">Table view with tabs, sorting, search, stage control, email compose, and delete.</p>
        </div>

        <section className="grid gap-4 sm:grid-cols-3">
          <Stat title="Visible Leads" value={String(leads.length)} />
          <Stat title="Visible Pipeline Value" value={`$${value.toLocaleString()}`} />
          <Stat title="Won" value={String(leads.filter((l) => l.stage === "won").length)} />
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4">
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

            <form action={quickCaptureBarberLeads} className="glass space-y-3 p-5">
              <h2 className="text-lg font-semibold">Quick Capture (Paste Multiple)</h2>
              <p className="text-xs text-zinc-400">One lead per line. Format: business | name | email | website | phone (supports comma or tab too).</p>
              <textarea className="input" name="raw" rows={8} placeholder="Fade District | Mike | mike@fadedistrict.com | https://fadedistrict.com | (312) 555-0112" required />
              <button className="btn" type="submit">Import Leads</button>
            </form>
          </div>

          <div className="glass p-5 lg:col-span-2 overflow-x-auto">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Leads Table</h2>
              <form method="get" className="flex flex-wrap gap-2">
                <input type="hidden" name="stage" value={stage} />
                <input name="q" defaultValue={q} className="input" placeholder="Search business/email/notes" />
                <select name="sort" defaultValue={sort} className="input">
                  <option value="updated_desc">Newest update</option>
                  <option value="updated_asc">Oldest update</option>
                  <option value="business_asc">Business A-Z</option>
                  <option value="business_desc">Business Z-A</option>
                  <option value="value_desc">Value high-low</option>
                  <option value="value_asc">Value low-high</option>
                </select>
                <button className="btn" type="submit">Apply</button>
              </form>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <a href={stageHref("all", sort, q)} className={`btn ${stage === "all" ? "btn-primary" : ""}`}>All</a>
              {stages.map((s) => (
                <a key={s} href={stageHref(s, sort, q)} className={`btn ${stage === s ? "btn-primary" : ""}`}>{s}</a>
              ))}
              <a className="btn" href={`/api/barber-leads/export?stage=${encodeURIComponent(stage)}&q=${encodeURIComponent(q)}`}>Export CSV</a>
            </div>

            <form className="mt-3 space-y-3">
              <div className="flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-black/20 p-2">
                <select className="input" name="bulkStage" defaultValue="contacted">
                  {stages.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <button className="btn" type="submit" formAction={bulkUpdateClientStage}>Set stage for selected</button>
                <button className="btn" type="submit" formAction={bulkDeleteClientLeads}>Delete selected</button>
                <span className="text-xs text-zinc-500">Tip: check rows below, then run a bulk action.</span>
              </div>

              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full min-w-[1100px] table-fixed text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-zinc-900/70 text-left text-zinc-300">
                      <th className="w-12 p-2">Pick</th>
                      <th className="w-56 p-2">Business</th>
                      <th className="w-40 p-2">Contact</th>
                      <th className="w-56 p-2">Email</th>
                      <th className="w-40 p-2">Phone</th>
                      <th className="w-56 p-2">Website</th>
                      <th className="w-28 p-2">Stage</th>
                      <th className="w-24 p-2">Value</th>
                      <th className="w-44 p-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.length === 0 ? (
                      <tr>
                        <td className="p-3 text-zinc-500" colSpan={9}>No leads in this filter yet.</td>
                      </tr>
                    ) : (
                      leads.map((lead) => {
                        const subject = outreachSubject(lead.business);
                        const body = outreachBody(lead.name, lead.business);
                        const canEmail = isValidEmail(lead.contactEmail);
                        const canPhone = isValidPhone(lead.contactPhone);

                        return (
                          <tr key={lead.id} className="border-b border-white/5 align-top">
                            <td className="p-2">
                              <input type="checkbox" name="ids" value={lead.id} />
                            </td>
                            <td className="p-2">
                              <p className="truncate font-medium text-zinc-100" title={lead.business}>{lead.business}</p>
                              <p className="text-xs text-zinc-500">Updated {new Date(lead.updatedAt).toLocaleString()}</p>
                            </td>
                            <td className="truncate p-2 text-zinc-300" title={lead.name}>{lead.name}</td>
                            <td className="p-2">
                              {canEmail ? (
                                <span className="block truncate text-zinc-200" title={lead.contactEmail || ""}>{lead.contactEmail}</span>
                              ) : (
                                <span className="text-yellow-300">Invalid / missing</span>
                              )}
                            </td>
                            <td className="truncate p-2 text-zinc-300" title={lead.contactPhone || ""}>{lead.contactPhone || "—"}</td>
                            <td className="p-2">
                              {lead.website ? (
                                <a className="block truncate text-blue-300 underline" href={lead.website} target="_blank" rel="noreferrer" title={lead.website}>
                                  {lead.website}
                                </a>
                              ) : (
                                <span className="text-zinc-500">—</span>
                              )}
                            </td>
                            <td className="p-2 text-zinc-300">{lead.stage}</td>
                            <td className="p-2 text-zinc-300">{lead.value ? `$${lead.value}` : "—"}</td>
                            <td className="p-2">
                              <div className="flex flex-col gap-2">
                                {canEmail ? (
                              <a href={gmailComposeLink(lead.contactEmail || "", subject, body)} target="_blank" className="btn text-center" rel="noreferrer">
                                Open in Gmail
                              </a>
                            ) : (
                              <span className="text-[11px] text-yellow-300">Needs valid email</span>
                            )}

                            {canPhone ? (
                              <>
                                <a href={`tel:${normalizePhoneHref(lead.contactPhone)}`} className="btn text-center">Call</a>
                                <a href={smsLink(lead.contactPhone || "", smsBody(lead.name, lead.business))} className="btn text-center">Text</a>
                              </>
                            ) : (
                              <span className="text-[11px] text-zinc-500">No valid phone</span>
                            )}

                            <span className="text-[11px] text-zinc-500">Use checkbox + Delete selected</span>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </form>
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
