import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { updateClientDetails, updateClientStage } from "@/actions/tracker";
import Link from "next/link";

const stages = ["lead", "contacted", "proposal", "won", "lost"] as const;

function inferNiche(notes?: string | null, source?: string | null) {
  const t = `${notes || ""} ${source || ""}`.toLowerCase();
  if (t.includes("lash")) return "lash tech";
  if (t.includes("clean")) return "cleaning";
  if (t.includes("barber")) return "barber";
  if (t.includes("detail")) return "mobile detailing";
  if (t.includes("food")) return "food truck";
  return "trade";
}

function outreachTemplates(client: { name: string; business: string; notes?: string | null; source?: string | null }) {
  const name = String(client.name || "there").replace(/^@/, "").trim() || "there";
  const business = String(client.business || "your business").trim() || "your business";
  const niche = inferNiche(client.notes, client.source);

  return [
    `Hey ${name}! I was looking through ${niche} businesses and came across your page — love what you're doing with ${business}.\n\nI actually put together some free caption templates / content ideas / social media tips specifically for ${niche} owners and thought you might find them useful.\n\nWould it be okay if I sent them over? No pitch, just something I think could actually help you. 🙌`,
    `Hey ${name}! Quick question — are you handling all your own social media on top of running ${business}?\n\nI ask because I work with a lot of ${niche} owners and the number one thing they tell me is they never have time to post consistently, even when they know they should be.\n\nI put together something that might save you a few hours a week — would you want me to send it over?`,
    `Hey ${name}! I help ${niche} businesses get more consistent on social media without it taking over their life — usually through done-for-you content or templates they can just fill in and post.\n\nI came across your page and honestly think you have a great thing going — just wanted to see if getting more eyes on it is something you're thinking about right now?\n\nEither way, happy to send over something useful for free if you'd like.`,
  ];
}

function gmailComposeUrl(to: string, subject: string, body: string) {
  const p = new URLSearchParams({ view: "cm", fs: "1", to, su: subject, body });
  return `https://mail.google.com/mail/?${p.toString()}`;
}

function isValidLeadEmail(email?: string | null) {
  if (!email) return false;
  const e = String(email).trim().toLowerCase();
  return /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(e) && !e.includes("..");
}

export default async function CozyLeadDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const sp = (await searchParams) || {};
  const saved = String(sp.saved || "");
  const stageSaved = String(sp.stageSaved || "");
  const client = await prisma.clientLead.findUnique({ where: { id } });
  if (!client) return notFound();

  const leadOrder = await prisma.clientLead.findMany({
    orderBy: { updatedAt: "desc" },
    select: { id: true, contactEmail: true, stage: true, igDmSentAt: true },
  });
  const currentIndex = leadOrder.findIndex((l) => l.id === client.id);
  const nextEmailLead = leadOrder.find((l, idx) =>
    idx > currentIndex &&
    l.id !== client.id &&
    l.stage === "lead" &&
    !l.igDmSentAt &&
    isValidLeadEmail(l.contactEmail)
  ) || leadOrder.find((l) =>
    l.id !== client.id &&
    l.stage === "lead" &&
    !l.igDmSentAt &&
    isValidLeadEmail(l.contactEmail)
  );
  const nextLead = nextEmailLead || (currentIndex >= 0 ? leadOrder[currentIndex + 1] : undefined);
  const prevLead = currentIndex > 0 ? leadOrder[currentIndex - 1] : undefined;

  const templates = outreachTemplates(client);
  const canEmail = Boolean(client.contactEmail && client.contactEmail.includes("@"));

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="border-b border-amber-300/20 bg-gradient-to-br from-amber-900/30 via-zinc-900 to-zinc-950">
        <div className="mx-auto max-w-[1800px] px-6 py-8">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital Command Center</p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold">Edit Lead Listing</h1>
              <p className="text-sm text-zinc-300">{client.business} · {client.name}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {prevLead ? <Link href={`/cozy-leads/${prevLead.id}`} className="btn">← Prev Lead</Link> : null}
              {nextLead ? <Link href={`/cozy-leads/${nextLead.id}`} className="btn btn-primary">Next Email Lead →</Link> : null}
              <Link href="/cozy-leads" className="btn">Back to Cozy Leads</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1800px] gap-6 px-6 py-8 lg:grid-cols-3">
        <section className="rounded-2xl border border-white/10 bg-black/20 p-5 lg:col-span-2">
          {saved === "1" ? (
            <div className="mb-3 rounded-lg border border-emerald-300/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">Details saved.</div>
          ) : saved === "0" ? (
            <div className="mb-3 rounded-lg border border-red-300/20 bg-red-500/10 px-3 py-2 text-sm text-red-200">Save failed. Try again.</div>
          ) : stageSaved === "1" ? (
            <div className="mb-3 rounded-lg border border-cyan-300/20 bg-cyan-500/10 px-3 py-2 text-sm text-cyan-200">Stage updated.</div>
          ) : null}

          <form action={updateClientDetails} className="space-y-3" data-no-draft-scope="true">
            <input type="hidden" name="id" value={client.id} />
            <input type="hidden" name="returnTo" value={`/cozy-leads/${client.id}`} />
            <div className="grid gap-3 sm:grid-cols-2">
              <input className="input" name="business" defaultValue={client.business} placeholder="Business" />
              <input className="input" name="name" defaultValue={client.name} placeholder="Contact name" />
              <input className="input" name="contactEmail" defaultValue={client.contactEmail ?? ""} placeholder="Email" />
              <input className="input" name="contactPhone" defaultValue={client.contactPhone ?? ""} placeholder="Phone" />
              <input className="input" name="website" defaultValue={client.website ?? ""} placeholder="Website" />
              <input className="input" name="instagramHandle" defaultValue={client.instagramHandle ?? ""} placeholder="Instagram handle (e.g. fadesbyjay)" />
              <select className="input" name="priority" defaultValue={client.priority ?? "medium"}>
                <option value="high">high priority</option>
                <option value="medium">medium priority</option>
                <option value="low">low priority</option>
              </select>
              <input className="input" name="value" type="number" defaultValue={client.value ?? 0} placeholder="Potential value" />
            </div>
            <textarea className="input" name="notes" rows={5} defaultValue={client.notes ?? ""} placeholder="Client notes / timeline" />
            <button className="btn btn-primary" type="submit">Save details</button>
          </form>

          <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-4">
            <h2 className="text-sm font-semibold text-zinc-200">Outreach Templates</h2>
            <p className="mt-1 text-xs text-zinc-400">Personalized for this lead. Use Send Email to open Gmail from cozydigital.out@gmail.com.</p>
            <div className="mt-3 space-y-3">
              {templates.map((msg, idx) => (
                <div key={idx} className="rounded-lg border border-white/10 bg-zinc-900/50 p-3">
                  <p className="mb-2 text-xs uppercase tracking-wide text-zinc-400">Template {idx + 1}</p>
                  <pre className="whitespace-pre-wrap text-xs text-zinc-200">{msg}</pre>
                  <div className="mt-2 flex gap-2">
                    {canEmail ? (
                      <a className="btn text-xs" target="_blank" rel="noreferrer" href={gmailComposeUrl(client.contactEmail || "", `Quick idea for ${client.business}`, `${msg}\n\nBest regards,\nCozy Digital\ncozydigital.out@gmail.com`)}>Send Email</a>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">Process</h2>
            <form action={updateClientStage} className="space-y-2">
              <input type="hidden" name="id" value={client.id} />
              <input type="hidden" name="returnTo" value={`/cozy-leads/${client.id}`} />
              <select className="input" name="stage" defaultValue={client.stage}>
                {stages.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button className="btn w-full" type="submit">Update stage</button>
            </form>
          </section>

          <section className="rounded-2xl border border-white/10 bg-black/20 p-5 text-sm text-zinc-300">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">Timeline</h2>
            <p>Discovered {formatDistanceToNow(new Date(client.discoveredAt), { addSuffix: true })}</p>
            {client.igDmSentAt ? <p>Contacted {formatDistanceToNow(new Date(client.igDmSentAt), { addSuffix: true })}</p> : null}
            <p>Updated {formatDistanceToNow(new Date(client.updatedAt), { addSuffix: true })}</p>
            <p className="mt-2 text-zinc-400">Source: {client.source}</p>
          </section>
        </aside>
      </section>
    </main>
  );
}
