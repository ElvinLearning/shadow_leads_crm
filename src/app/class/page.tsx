import DashboardShell from "@/components/dashboard/shell";
import { econClassItems, urgencyLabel } from "@/lib/course";
import { format } from "date-fns";

export default function ClassPage() {
  const upcoming = econClassItems
    .filter((i) => i.status === "todo")
    .sort((a, b) => +new Date(a.due) - +new Date(b.due));

  const completed = econClassItems
    .filter((i) => i.status === "done")
    .sort((a, b) => +new Date(b.due) - +new Date(a.due));

  const dueThisWeek = upcoming.filter((i) => {
    const d = new Date(i.due);
    const now = new Date();
    const diff = Math.ceil((+d - +now) / (1000 * 60 * 60 * 24));
    return diff >= 0 && diff <= 7;
  });

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-xl font-semibold">Economics Class Tracker</h1>
          <p className="mt-1 text-sm text-zinc-300">
            Deadlines + urgency queue for your final class so nothing gets missed.
          </p>
        </div>

        <section className="grid gap-4 sm:grid-cols-3">
          <Stat label="Open Assignments" value={upcoming.length} />
          <Stat label="Due This Week" value={dueThisWeek.length} />
          <Stat label="Completed Logged" value={completed.length} />
        </section>

        <section className="glass p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Class Tools</h2>
              <p className="text-sm text-zinc-300">Paraphrase coach, citation helper, and rubric checker.</p>
            </div>
            <a href="/class/tools" className="btn btn-primary">Open Tools</a>
          </div>
        </section>

        <section className="glass p-5">
          <h2 className="mb-3 text-lg font-semibold">Priority Queue</h2>
          <div className="space-y-2">
            {upcoming.slice(0, 6).map((item) => {
              const urg = urgencyLabel(item);
              return (
                <div key={item.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium text-zinc-100">{item.title}</p>
                    <span className={`rounded-full px-2 py-0.5 text-xs ${badgeClass(urg)}`}>{urg}</span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    Due {format(new Date(item.due), "EEE, MMM d · h:mm a")} · {item.category}
                    {typeof item.points === "number" ? ` · ${item.points} pts` : ""}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <div className="glass p-5">
            <h2 className="mb-3 text-lg font-semibold">Upcoming Assignments</h2>
            <div className="space-y-2">
              {upcoming.map((item) => (
                <div key={item.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <p className="text-sm font-medium text-zinc-100">{item.title}</p>
                  <p className="text-xs text-zinc-400">
                    {format(new Date(item.due), "MMM d, yyyy · h:mm a")} · {item.category}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="mb-3 text-lg font-semibold">Completed / Graded</h2>
            <div className="space-y-2">
              {completed.map((item) => (
                <div key={item.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <p className="text-sm font-medium text-zinc-100">{item.title}</p>
                  <p className="text-xs text-zinc-400">
                    {item.grade || "Completed"} · Due {format(new Date(item.due), "MMM d")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="glass p-5">
      <p className="stat-title">{label}</p>
      <p className="stat-value mt-2">{value}</p>
    </div>
  );
}

function badgeClass(urgency: string) {
  if (urgency === "overdue") return "bg-red-500/20 text-red-200 border border-red-400/30";
  if (urgency === "due-now") return "bg-orange-500/20 text-orange-200 border border-orange-400/30";
  if (urgency === "due-soon") return "bg-yellow-500/20 text-yellow-200 border border-yellow-400/30";
  if (urgency === "done") return "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30";
  return "bg-zinc-700/30 text-zinc-200 border border-zinc-500/30";
}
