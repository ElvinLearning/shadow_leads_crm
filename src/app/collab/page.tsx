import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import { createWeeklyReview } from "@/actions/tracker";

const meetingCadence = [
  "Daily 10-min sync: leads added, outreach sent, replies",
  "Mon/Wed/Fri 20-min pipeline review",
  "Weekly 30-min strategy retro (wins, blockers, next focus)",
];

const operatingChecklist = [
  "Top 3 priorities are clear for today",
  "New leads added and qualified",
  "Contacted leads updated by stage",
  "Follow-ups scheduled",
  "Website/offer updates logged",
  "Day-end recap posted",
];

export default async function CollabPage() {
  const [leadCount, contactedCount, wonCount, pendingApprovals, meetingNotes] = await Promise.all([
    prisma.clientLead.count({ where: { stage: "lead" } }),
    prisma.clientLead.count({ where: { stage: "contacted" } }),
    prisma.clientLead.count({ where: { stage: "won" } }),
    prisma.draftItem.count({ where: { status: "pending" } }),
    prisma.weeklyReview.findMany({ orderBy: { createdAt: "desc" }, take: 12 }),
  ]);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="glass p-6">
          <h1 className="text-2xl font-semibold">Partner Collab Hub</h1>
          <p className="mt-2 text-sm text-zinc-300">Shared operating page for updates, notes, progress checks, and meeting rhythm.</p>
        </section>

        <section className="grid gap-4 sm:grid-cols-4">
          <Stat title="Leads" value={String(leadCount)} sub="Fresh pipeline" />
          <Stat title="Contacted" value={String(contactedCount)} sub="Outreach in motion" />
          <Stat title="Won" value={String(wonCount)} sub="Clients closed" />
          <Stat title="Pending Approvals" value={String(pendingApprovals)} sub="Needs decision" />
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="glass p-6">
            <h2 className="text-lg font-semibold">Operating Cadence</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-200">
              {meetingCadence.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-zinc-400">Daily Run Checklist</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-200">
              {operatingChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <form action={createWeeklyReview} className="glass space-y-3 p-6">
            <h2 className="text-lg font-semibold">Log Meeting / Update</h2>
            <input className="input" type="date" name="weekOf" />
            <textarea className="input" name="wins" rows={3} placeholder="Wins / updates" required />
            <textarea className="input" name="blockers" rows={3} placeholder="Blockers / risks" />
            <textarea className="input" name="nextFocus" rows={3} placeholder="Next actions + owner" required />
            <button className="btn btn-primary" type="submit">Save Update</button>
            <p className="text-xs text-zinc-500">Tip: End each note with owner + due date (ex: "Kayson - Wed").</p>
          </form>
        </section>

        <section className="glass p-6">
          <h2 className="text-lg font-semibold">Recent Partner Notes</h2>
          <div className="mt-3 space-y-3">
            {meetingNotes.length === 0 ? (
              <p className="text-sm text-zinc-400">No notes yet. Add your first meeting log above.</p>
            ) : (
              meetingNotes.map((note) => (
                <div key={note.id} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-wide text-zinc-500">{new Date(note.createdAt).toLocaleString()}</p>
                  <p className="mt-2 text-sm text-zinc-100"><span className="font-semibold">Wins:</span> {note.wins}</p>
                  <p className="mt-2 text-sm text-zinc-300"><span className="font-semibold">Blockers:</span> {note.blockers}</p>
                  <p className="mt-2 text-sm text-zinc-200"><span className="font-semibold">Next:</span> {note.nextFocus}</p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function Stat({ title, value, sub }: { title: string; value: string; sub: string }) {
  return (
    <div className="glass p-5">
      <p className="stat-title">{title}</p>
      <p className="stat-value mt-2">{value}</p>
      <p className="mt-2 text-xs text-zinc-400">{sub}</p>
    </div>
  );
}
