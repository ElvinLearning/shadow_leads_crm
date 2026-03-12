import DashboardShell from "@/components/dashboard/shell";
import { createStudySession } from "@/actions/tracker";
import { prisma } from "@/lib/prisma";

export default async function SkillsPage() {
  const sessions = await prisma.studySession.findMany({ orderBy: { happenedAt: "desc" }, take: 20 });
  const totalMinutes = sessions.reduce((sum, s) => sum + s.minutes, 0);

  return (
    <DashboardShell>
      <div className="grid gap-6 lg:grid-cols-3">
        <form action={createStudySession} className="glass space-y-3 p-5">
          <h1 className="text-lg font-semibold">Log Study Session</h1>
          <input className="input" name="topic" placeholder="Topic (ex: SQL joins)" required />
          <select className="input" name="track" defaultValue="cyber">
            {[
              ["cyber", "Cybersecurity"],
              ["cs", "Computer Science"],
              ["sql", "SQL"],
              ["python", "Python"],
            ].map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <input className="input" name="minutes" type="number" min={5} placeholder="Minutes" required />
          <button className="btn btn-primary" type="submit">Log Session</button>
        </form>

        <div className="glass p-5 lg:col-span-2">
          <h2 className="text-lg font-semibold">Study Progress</h2>
          <p className="mt-1 text-sm text-zinc-400">Last 20 sessions · {totalMinutes} minutes total</p>
          <div className="mt-4 space-y-2">
            {sessions.length === 0 ? (
              <p className="text-sm text-zinc-400">No sessions yet.</p>
            ) : (
              sessions.map((s) => (
                <div key={s.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 p-3">
                  <div>
                    <p className="text-sm font-medium text-zinc-100">{s.topic}</p>
                    <p className="text-xs uppercase tracking-wide text-zinc-400">{s.track}</p>
                  </div>
                  <p className="text-sm text-zinc-200">{s.minutes}m</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
