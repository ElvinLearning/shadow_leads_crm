import { bulkDeleteClientLeads, bulkUpdateClientStage, createClientLead, markInstagramDmSent, quickCaptureBarberLeads, quickImportFromPageDump, quickImportInstagramLeads } from "@/actions/tracker";
import { prisma } from "@/lib/prisma";

const stages = ["lead", "contacted", "proposal", "won", "lost"] as const;
const sortOptions = ["updated_desc", "updated_asc", "business_asc", "business_desc", "value_desc", "value_asc"] as const;

type StageFilter = "all" | (typeof stages)[number];
type SortFilter = (typeof sortOptions)[number];
type SourceFilter = "all" | "instagram" | "osm" | "yelp" | "manual" | "other";

function isValidEmail(email?: string | null) {
  if (!email) return false;
  const e = String(email).trim().toLowerCase();
  return /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(e) && !e.includes("..") && !["example.com", "test.com", "domain.com"].includes(e.split("@")[1] || "");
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

function stageHref(stage: StageFilter, sort: SortFilter, q: string, source: SourceFilter) {
  const params = new URLSearchParams();
  params.set("stage", stage);
  params.set("sort", sort);
  params.set("source", source);
  if (q) params.set("q", q);
  return `/cozy-leads?${params.toString()}`;
}

function normalizeSource(v?: string | null): SourceFilter {
  const s = String(v || "").toLowerCase();
  if (!s) return "other";
  if (s.includes("instagram") || s.includes("ig")) return "instagram";
  if (s.includes("osm") || s.includes("openstreetmap") || s.includes("maps")) return "osm";
  if (s.includes("yelp")) return "yelp";
  if (s.includes("manual")) return "manual";
  return "other";
}

function readinessLabel(email?: string | null, phone?: string | null, source?: string | null) {
  const hasEmail = isValidEmail(email);
  const hasPhone = isValidPhone(phone);
  const isIg = normalizeSource(source) === "instagram";
  if (hasEmail) return "email-ready";
  if (hasPhone) return "phone-only";
  if (isIg) return "ig-only";
  return "needs-enrichment";
}

function outreachSubject(business: string) {
  return `Quick idea to reduce no-shows at ${business}`;
}

function outreachBody(name: string, business: string) {
  return `Hi ${name || "there"},\n\nI took a quick look at ${business} and saw an opportunity to recover missed appointments.\n\nI help appointment businesses reduce no-shows with a lightweight reminder + confirmation flow (no platform switch required).\n\nIf useful, I can send a free 3-point booking-flow audit for ${business}.\n\nBest regards,\nCozy Digital\nhello@cozydigital.org`;
}

function gmailComposeLink(email: string, subject: string, body: string) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function smsLink(phone: string, body: string) {
  return `sms:${normalizePhoneHref(phone)}?body=${encodeURIComponent(body)}`;
}

export default async function CozyLeadsPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = (await searchParams) || {};
  const stageParam = String(params.stage || "all") as StageFilter;
  const sortParam = String(params.sort || "updated_desc") as SortFilter;
  const sourceParam = String(params.source || "all") as SourceFilter;
  const q = String(params.q || "").trim().toLowerCase();

  const stage = (["all", ...stages] as const).includes(stageParam) ? stageParam : "all";
  const sort = sortOptions.includes(sortParam) ? sortParam : "updated_desc";
  const source = (["all", "instagram", "osm", "yelp", "manual", "other"] as const).includes(sourceParam)
    ? sourceParam
    : "all";

  const allLeads = await prisma.clientLead.findMany({ orderBy: { updatedAt: "desc" } });

  const filtered = allLeads.filter((l) => {
    if (stage !== "all" && l.stage !== stage) return false;
    if (source !== "all" && normalizeSource(l.source) !== source) return false;
    if (!q) return true;
    const hay = `${l.business} ${l.name} ${l.contactEmail || ""} ${l.contactPhone || ""} ${l.website || ""} ${l.notes || ""} ${l.source || ""}`.toLowerCase();
    return hay.includes(q);
  });

  const leads = [...filtered].sort((a, b) => {
    switch (sort) {
      case "updated_asc": return new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
      case "business_asc": return a.business.localeCompare(b.business);
      case "business_desc": return b.business.localeCompare(a.business);
      case "value_desc": return (b.value || 0) - (a.value || 0);
      case "value_asc": return (a.value || 0) - (b.value || 0);
      default: return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    }
  });

  const totalValue = leads.reduce((sum, l) => sum + (l.value || 0), 0);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="border-b border-amber-300/20 bg-gradient-to-br from-amber-900/30 via-zinc-900 to-zinc-950">
        <div className="mx-auto max-w-[1800px] px-6 py-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital Command Center</p>
              <h1 className="mt-2 text-2xl font-semibold">Leads Spreadsheet</h1>
              <p className="mt-1 text-sm text-zinc-300">Clean, modern pipeline for you and Quincy. Search, sort, stage control, outreach, bulk actions, export.</p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-pink-300/20 bg-pink-500/10 px-3 py-1 text-xs text-pink-200">
                <span>Instagram Lead Engine</span>
              </div>
            </div>
            <div className="flex gap-2">
              <a href="/cozy-boss" className="btn">Back to Cozy Boss</a>
              <a href={`/api/cozy-leads/export?stage=${encodeURIComponent(stage)}&q=${encodeURIComponent(q)}`} className="btn btn-primary">Export CSV</a>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-4">
            <Stat title="Visible Leads" value={String(leads.length)} />
            <Stat title="Pipeline Value" value={`$${totalValue.toLocaleString()}`} />
            <Stat title="Email-ready" value={String(leads.filter((l) => isValidEmail(l.contactEmail)).length)} />
            <Stat title="Phone-ready" value={String(leads.filter((l) => isValidPhone(l.contactPhone)).length)} />
            <Stat title="Instagram" value={String(leads.filter((l) => normalizeSource(l.source) === "instagram").length)} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1800px] gap-6 px-6 py-8 lg:grid-cols-3">
        <div className="space-y-4">
          <form action={createClientLead} className="rounded-2xl border border-white/10 bg-black/30 p-5">
            <h2 className="text-lg font-semibold">Add Lead</h2>
            <div className="mt-3 grid gap-2">
              <input className="input" name="name" placeholder="Owner / Manager" required />
              <input className="input" name="business" placeholder="Business name" required />
              <input className="input" name="contactEmail" placeholder="Email" />
              <input className="input" name="contactPhone" placeholder="Phone" />
              <input className="input" name="website" placeholder="Website" />
              <input className="input" name="instagramHandle" placeholder="Instagram handle (e.g. fadesbyjay)" />
              <input className="input" name="source" placeholder="Where found (OSM, Yelp, IG, Manual)" />
              <input className="input" name="value" type="number" min={0} placeholder="Potential value ($)" />
              <select className="input" name="stage" defaultValue="lead">{stages.map((s) => <option key={s} value={s}>{s}</option>)}</select>
              <textarea className="input" name="notes" rows={3} placeholder="Notes" />
              <button className="btn btn-primary" type="submit">Add Lead</button>
            </div>
          </form>

          <form action={quickCaptureBarberLeads} className="rounded-2xl border border-white/10 bg-black/30 p-5">
            <h2 className="text-lg font-semibold">Quick Import</h2>
            <p className="mt-1 text-xs text-zinc-400">One per line: business | name | email | website | phone</p>
            <textarea className="input mt-3" name="raw" rows={8} placeholder="Prime Fade | Jason | primefade@gmail.com | https://primefade.com | (312) 555-0102" required />
            <button className="btn mt-3" type="submit">Import Leads</button>
          </form>

          <form action={quickImportInstagramLeads} className="rounded-2xl border border-pink-300/20 bg-black/30 p-5">
            <h2 className="text-lg font-semibold">Instagram Quick Import</h2>
            <p className="mt-1 text-xs text-zinc-400">One per line: @handle OR instagram URL. Optional: <span className="text-zinc-300">@handle | Business Name | quick note</span></p>
            <textarea className="input mt-3" name="rawIg" rows={7} placeholder="@fadesbyj
https://instagram.com/primecutschi
@cleanblendz | Clean Blendz Barbershop | no link in bio" required />
            <button className="btn mt-3 btn-primary" type="submit">Import IG Leads</button>
          </form>

          <form action={quickImportFromPageDump} className="rounded-2xl border border-cyan-300/20 bg-black/30 p-5">
            <h2 className="text-lg font-semibold">Page Dump Import</h2>
            <p className="mt-1 text-xs text-zinc-400">Paste DevTools/source text (HTML/JSON/text). Optional multiple dumps separated by <span className="text-zinc-300">---</span>.</p>
            <input className="input mt-3" name="sourceOverride" placeholder="Source label (e.g. instagram-explore, facebook-page)" defaultValue="instagram-explore" />
            <textarea className="input mt-3" name="rawPage" rows={8} placeholder="Paste page source or copied DOM text here..." required />
            <button className="btn mt-3" type="submit">Parse + Import Leads</button>
          </form>
        </div>

        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-black/30 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <a href={stageHref("all", sort, q, source)} className={`btn ${stage === "all" ? "btn-primary" : ""}`}>All</a>
              {stages.map((s) => <a key={s} href={stageHref(s, sort, q, source)} className={`btn ${stage === s ? "btn-primary" : ""}`}>{s}</a>)}
            </div>
            <form method="get" className="flex flex-wrap gap-2">
              <input type="hidden" name="stage" value={stage} />
              <input className="input" name="q" defaultValue={q} placeholder="Search all columns" />
              <select className="input" name="source" defaultValue={source}>
                <option value="all">All sources</option>
                <option value="instagram">Instagram</option>
                <option value="osm">OSM/Maps</option>
                <option value="yelp">Yelp</option>
                <option value="manual">Manual</option>
                <option value="other">Other</option>
              </select>
              <select className="input" name="sort" defaultValue={sort}>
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

          <div className="mt-4 space-y-3">
            <form id="bulk-leads-form" className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/40 p-2">
              <select className="input" name="bulkStage" defaultValue="contacted">{stages.map((s) => <option key={s} value={s}>{s}</option>)}</select>
              <button className="btn" type="submit" formAction={bulkUpdateClientStage}>Set stage for selected</button>
              <button className="btn" type="submit" formAction={bulkDeleteClientLeads}>Delete selected</button>
              <span className="text-xs text-zinc-500">Use checkboxes below for bulk actions</span>
            </form>

            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[1080px] text-xs md:text-sm">
                <thead className="bg-zinc-900/80 text-zinc-300">
                  <tr>
                    <th className="px-2 py-1.5 text-left">Pick</th>
                    <th className="px-2 py-1.5 text-left">Business</th>
                    <th className="px-2 py-1.5 text-left">Contact</th>
                    <th className="px-2 py-1.5 text-left">Email</th>
                    <th className="px-2 py-1.5 text-left">Phone</th>
                    <th className="px-2 py-1.5 text-left">Source</th>
                    <th className="px-2 py-1.5 text-left">Instagram</th>
                    <th className="px-2 py-1.5 text-left">Website</th>
                    <th className="px-2 py-1.5 text-left">Stage</th>
                    <th className="px-2 py-1.5 text-left">Value</th>
                    <th className="px-2 py-1.5 text-left">Readiness</th>
                    <th className="px-2 py-1.5 text-left">IG DM</th>
                    <th className="px-2 py-1.5 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.length === 0 ? (
                    <tr><td colSpan={13} className="p-4 text-zinc-500">No leads yet — add or import your first batch.</td></tr>
                  ) : (
                    leads.map((lead) => {
                      const canEmail = isValidEmail(lead.contactEmail);
                      const canPhone = isValidPhone(lead.contactPhone);
                      return (
                        <tr key={lead.id} className="border-t border-white/5 align-top">
                          <td className="p-2"><input type="checkbox" name="ids" value={lead.id} form="bulk-leads-form" /></td>
                          <td className="p-2"><p className="font-medium">{lead.business || "—"}</p><p className="text-xs text-zinc-500">{new Date(lead.updatedAt).toLocaleString()}</p></td>
                          <td className="p-2 text-zinc-300">{lead.name || "—"}</td>
                          <td className="p-2">{canEmail ? <span>{lead.contactEmail}</span> : "—"}</td>
                          <td className="p-2">{lead.contactPhone || "—"}</td>
                          <td className="p-2">{lead.source || "—"}</td>
                          <td className="p-2">{lead.instagramHandle ? <a className="text-pink-300 underline" href={`https://instagram.com/${lead.instagramHandle}`} target="_blank" rel="noreferrer">@{lead.instagramHandle}</a> : "—"}</td>
                          <td className="p-2">{lead.website ? <a className="text-blue-300 underline" href={lead.website} target="_blank" rel="noreferrer">Open</a> : "—"}</td>
                          <td className="p-2">{lead.stage || "—"}</td>
                          <td className="p-2">{lead.value ? `$${lead.value}` : "—"}</td>
                          <td className="p-2"><span className="rounded-full border border-amber-300/20 bg-amber-500/10 px-2 py-0.5 text-xs text-amber-200">{readinessLabel(lead.contactEmail, lead.contactPhone, lead.source)}</span></td>
                          <td className="p-2">
                            <form action={markInstagramDmSent} className="flex flex-col gap-1">
                              <input type="hidden" name="id" value={lead.id} />
                              <input type="hidden" name="sent" value={lead.igDmSentAt ? "0" : "1"} />
                              <button type="submit" className={`btn text-xs ${lead.igDmSentAt ? "" : "btn-primary"}`}>
                                {lead.igDmSentAt ? "Mark DM Undone" : "Mark DM Sent"}
                              </button>
                              <span className="text-[11px] text-zinc-500">
                                {lead.igDmSentAt ? `Sent ${new Date(lead.igDmSentAt).toLocaleString()}` : "Not sent"}
                              </span>
                            </form>
                          </td>
                          <td className="p-2">
                            <div className="flex flex-col gap-2">
                              <a className="btn text-center" href={`/cozy-leads/${lead.id}`}>Edit Listing</a>
                              {canEmail ? <a className="btn text-center" target="_blank" rel="noreferrer" href={gmailComposeLink(lead.contactEmail || "", outreachSubject(lead.business), outreachBody(lead.name, lead.business))}>Open in Gmail</a> : <span className="text-[11px] text-zinc-500">Needs valid email</span>}
                              {canPhone ? <><a className="btn text-center" href={`tel:${normalizePhoneHref(lead.contactPhone)}`}>Call</a><a className="btn text-center" href={smsLink(lead.contactPhone || "", `Hey ${lead.name || "there"}, this is Cozy Digital. Quick idea for ${lead.business} to reduce missed appointments. Want a free audit?`)}>Text</a></> : <span className="text-[11px] text-zinc-500">No valid phone</span>}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1800px] px-6 pb-10">
        <div className="rounded-2xl border border-amber-300/20 bg-black/30 p-5">
          <h3 className="text-lg font-semibold">Instagram Lead Miner v1 (for you + Quincy)</h3>
          <p className="mt-1 text-sm text-zinc-300">Use this checklist while combing IG profiles before adding to the spreadsheet.</p>
          <ul className="mt-3 grid gap-2 text-sm text-zinc-200 md:grid-cols-2">
            <li>• Local service business in target city</li>
            <li>• Active posting + engagement in last 30 days</li>
            <li>• No strong website or weak booking flow</li>
            <li>• No clear no-show reminder system mentioned</li>
            <li>• Add source as <strong>instagram</strong></li>
            <li>• Set notes: profile link + quick gap you noticed</li>
          </ul>
          <div className="mt-4 rounded-xl border border-white/10 bg-zinc-900/50 p-3 text-sm text-zinc-200">
            <p className="font-medium">DM starter template</p>
            <p className="mt-1 text-zinc-300">"Hey {`{name}`}, quick note — saw {`{business}`} on IG and noticed a simple way to reduce no-shows and recover missed bookings. Want a free 3-point audit?"</p>
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl border border-amber-300/20 bg-black/30 p-4">
      <p className="text-xs uppercase tracking-wide text-zinc-400">{title}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  );
}
