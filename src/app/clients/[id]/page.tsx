import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { updateClientDetails, updateClientStage } from "@/actions/tracker";
import Link from "next/link";

const stages = ["lead", "contacted", "proposal", "won", "lost"] as const;

export default async function ClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const client = await prisma.clientLead.findUnique({ where: { id } });
  if (!client) return notFound();

  const outreachDraft = await prisma.draftItem.findFirst({
    where: { kind: "client_outreach", sourceId: id },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <DashboardShell>
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="glass p-5 lg:col-span-2">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h1 className="text-xl font-semibold">{client.business}</h1>
              <p className="text-zinc-300">Contact: {client.name}</p>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/cozy-leads" className="btn">← Back to Cozy Leads</Link>
              <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs">{client.stage}</span>
            </div>
          </div>

          <form action={updateClientDetails} className="space-y-3">
            <input type="hidden" name="id" value={client.id} />
            <div className="grid gap-3 sm:grid-cols-2">
              <input className="input" name="business" defaultValue={client.business} placeholder="Business" />
              <input className="input" name="name" defaultValue={client.name} placeholder="Contact name" />
              <input className="input" name="contactEmail" defaultValue={client.contactEmail ?? ""} placeholder="Email" />
              <input className="input" name="contactPhone" defaultValue={client.contactPhone ?? ""} placeholder="Phone" />
              <input className="input" name="website" defaultValue={client.website ?? ""} placeholder="Website" />
              <input className="input" name="instagramHandle" defaultValue={client.instagramHandle ?? ""} placeholder="Instagram handle (e.g. fadesbyjay)" />
              <input className="input" name="value" type="number" defaultValue={client.value ?? 0} placeholder="Potential value" />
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
          <section className="glass p-5">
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

          <section className="glass p-5 text-sm text-zinc-300">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">Timeline</h2>
            <p>Discovered {formatDistanceToNow(new Date(client.discoveredAt), { addSuffix: true })}</p>
            <p>Updated {formatDistanceToNow(new Date(client.updatedAt), { addSuffix: true })}</p>
            <p className="mt-2 text-zinc-400">Source: {client.source}</p>
            <p className="text-zinc-400">
              Instagram: {client.instagramHandle ? (
                <a className="text-pink-300 underline" href={`https://instagram.com/${client.instagramHandle}`} target="_blank" rel="noreferrer">@{client.instagramHandle}</a>
              ) : "—"}
            </p>
            {typeof client.matchScore === "number" ? <p className="text-zinc-400">Match score: {client.matchScore}/100</p> : null}
          </section>
        </aside>
      </div>
    </DashboardShell>
  );
}
