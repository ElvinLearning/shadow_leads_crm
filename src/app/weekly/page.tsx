import DashboardShell from "@/components/dashboard/shell";
import { createWeeklyReview } from "@/actions/tracker";
import { prisma } from "@/lib/prisma";
import { format } from "date-fns";

export default async function WeeklyPage() {
  const reviews = await prisma.weeklyReview.findMany({ orderBy: { weekOf: "desc" }, take: 8 });

  return (
    <DashboardShell>
      <div className="grid gap-6 lg:grid-cols-3">
        <form action={createWeeklyReview} className="glass space-y-3 p-5">
          <h1 className="text-lg font-semibold">Weekly Review</h1>
          <input className="input" name="weekOf" type="date" />
          <textarea className="input" name="wins" rows={3} placeholder="Wins this week" />
          <textarea className="input" name="blockers" rows={3} placeholder="Blockers" />
          <textarea className="input" name="nextFocus" rows={3} placeholder="Next focus" />
          <button className="btn btn-primary" type="submit">Save Review</button>
        </form>

        <div className="glass p-5 lg:col-span-2">
          <h2 className="text-lg font-semibold">Weekly Timeline</h2>
          <div className="mt-4 space-y-3">
            {reviews.length === 0 ? (
              <p className="text-sm text-zinc-400">No weekly reviews yet.</p>
            ) : (
              reviews.map((r) => (
                <div key={r.id} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <p className="mb-2 text-xs uppercase tracking-wide text-zinc-400">
                    Week of {format(new Date(r.weekOf), "MMM d, yyyy")}
                  </p>
                  <p className="text-sm"><span className="text-zinc-400">Wins:</span> {r.wins || "-"}</p>
                  <p className="text-sm"><span className="text-zinc-400">Blockers:</span> {r.blockers || "-"}</p>
                  <p className="text-sm"><span className="text-zinc-400">Next Focus:</span> {r.nextFocus || "-"}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
