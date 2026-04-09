import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { updateClientDetails, updateClientStage } from "@/actions/tracker";

const stages = ["lead", "contacted", "proposal", "won", "lost"] as const;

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
  const client = await prisma.clientLead.findUnique({ where: { id } });
  if (!client) return notFound();

  const outreachDraft = await prisma.draftItem.findFirst({
    where: { kind: "client_outreach", sourceId: id },
    orderBy: { updatedAt: "desc" },
  });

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
            <a href="/cozy-leads" className="btn">← Back to Cozy Leads</a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1800px] gap-6 px-6 py-8 lg:grid-cols-3">
        <section className="rounded-2xl border border-white/10 bg-black/20 p-5 lg:col-span-2">
          {saved === "1" ? (
            <div className="mb-3 rounded-lg border border-emerald-300/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">Details saved.</div>
          ) : saved === "0" ? (
            <div className="mb-3 rounded-lg border border-red-300/20 bg-red-500/10 px-3 py-2 text-sm text-red-200">Save failed. Try again.</div>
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
              <input className="input" name="value" type="number" defaultValue={client.value ?? undefined} placeholder="Potential value" />
            </div>
            <textarea className="input" name="notes" rows={5} defaultValue={client.notes ?? ""} placeholder="Client notes / timeline" />
            <button className="btn btn-primary" type="submit">Save details</button>
          </form>

          {outreachDraft ? (
            <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-4">
              <h2 className="text-sm font-semibold text-zinc-200">Latest Outreach Draft</h2>
              <pre className="mt-2 whitespace-pre-wrap text-xs text-zinc-300">{outreachDraft.content}</pre>
            </div>
          ) : null}
        </section>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">Process</h2>
            <form action={updateClientStage} className="space-y-2">
              <input type="hidden" name="id" value={client.id} />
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
            <p>Updated {formatDistanceToNow(new Date(client.updatedAt), { addSuffix: true })}</p>
            <p className="mt-2 text-zinc-400">Source: {client.source}</p>
          </section>
        </aside>
      </section>
    </main>
  );
}
