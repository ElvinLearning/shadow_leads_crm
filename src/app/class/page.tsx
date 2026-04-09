import DashboardShell from "@/components/dashboard/shell";
import { econClassItems, urgencyLabel } from "@/lib/course";
import { format } from "date-fns";
import { prisma } from "@/lib/prisma";
import { markCourseItemDone, markCourseItemTodo } from "@/actions/class";

export default async function ClassPage() {
  const progress = prisma.courseItemProgress?.findMany ? await prisma.courseItemProgress.findMany() : [];
  const progressMap = new Map(progress.map((p) => [p.courseItemId, p.status]));

  const resolved = econClassItems.map((item) => ({
    ...item,
    status: (progressMap.get(item.id) as "todo" | "done" | undefined) ?? item.status,
  }));

  const upcoming = resolved
    .filter((i) => i.status === "todo")
    .sort((a, b) => +new Date(a.due) - +new Date(b.due));

  const completed = resolved
    .filter((i) => i.status === "done")
    .sort((a, b) => +new Date(b.due) - +new Date(a.due));

  const dueThisWeek = upcoming.filter((i) => {
    const d = new Date(i.due);
    const now = new Date();
    const diff = Math.ceil((+d - +now) / (1000 * 60 * 60 * 24));
    return diff >= 0 && diff <= 7;
  });

  const currentEarned = 492.03;
  const currentPossible = 901.01;
  const currentPct = (currentEarned / currentPossible) * 100;
  const targetA = currentPossible * 0.9;
  const pointsNeededForA = Math.max(0, targetA - currentEarned);
  const requiredRemaining = upcoming.reduce((sum, i) => sum + (i.points || 0), 0);
  const avgNeededOnRemaining = requiredRemaining > 0 ? (pointsNeededForA / requiredRemaining) * 100 : 0;

  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="relative overflow-hidden rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-800/20 via-zinc-900 to-indigo-900/20 p-6">
          <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #22d3ee 0, transparent 40%), radial-gradient(circle at 80% 30%, #818cf8 0, transparent 35%)" }} />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/80">Class OS</p>
            <h1 className="mt-2 text-2xl font-semibold">Art 114 Command Tracker</h1>
            <p className="mt-1 text-sm text-zinc-200">Clean deadline control, quiz prep lanes, and A-grade monitoring in one place.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="/class/tools#slide-id" className="btn btn-primary">Slide ID Quiz Zone</a>
              <a href="/class/tools#assignment-types" className="btn">Assignment Tools</a>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          <Stat label="Open Assignments" value={upcoming.length} tone="cyan" />
          <Stat label="Due This Week" value={dueThisWeek.length} tone="amber" />
          <Stat label="Completed Logged" value={completed.length} tone="emerald" />
        </section>

        <section className="grid gap-4 lg:grid-cols-4">
          <GradeCard title="Current Grade" value={`${currentPct.toFixed(2)}%`} sub={`${currentEarned.toFixed(2)} / ${currentPossible.toFixed(2)} points`} tone="indigo" />
          <GradeCard title="Points Needed for A" value={pointsNeededForA.toFixed(2)} sub={`Target is 90% = ${targetA.toFixed(2)} points`} tone="amber" />
          <GradeCard title="Required Pts Left" value={String(requiredRemaining)} sub="From tracked remaining required items" tone="cyan" />
          <GradeCard title="Avg Needed on Remaining" value={`${avgNeededOnRemaining.toFixed(1)}%`} sub={avgNeededOnRemaining <= 100 ? "A still possible if you execute hard" : "A not reachable from required items alone"} tone="emerald" />
        </section>

        <section className="glass p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Class Tools Hub</h2>
              <p className="text-sm text-zinc-300">Dedicated lanes for Slide ID quizzes + assignment-specific support.</p>
            </div>
            <a href="/class/tools" className="btn btn-primary">Open Tools</a>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="flex min-h-[220px] flex-col rounded-xl border border-cyan-300/20 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-wide text-cyan-300">Quiz Zone</p>
              <h3 className="mt-1 font-semibold">Slide ID Quizzes</h3>
              <p className="mt-1 text-sm text-zinc-300">Use this section before each quiz: visual feature checklist, compare/contrast cues, and fast recall prompts.</p>
              <a className="btn mt-auto inline-flex w-full justify-center" href="/class/tools#slide-id">Open Slide ID Tools</a>
            </div>
            <div className="flex min-h-[220px] flex-col rounded-xl border border-amber-300/20 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-wide text-amber-300">Assignment Zone</p>
              <h3 className="mt-1 font-semibold">Analysis / Reading / Video Helpers</h3>
              <p className="mt-1 text-sm text-zinc-300">Templates and checklists tailored to each assignment type so you can execute faster.</p>
              <a className="btn mt-auto inline-flex w-full justify-center" href="/class/tools#assignment-types">Open Assignment-Type Tools</a>
            </div>
          </div>
        </section>

        <section className="glass p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Priority Queue</h2>
            <span className="rounded-full border border-yellow-300/20 bg-yellow-500/10 px-2 py-0.5 text-xs text-yellow-200">Next 6 items</span>
          </div>
          <div className="space-y-2">
            {upcoming.slice(0, 6).map((item) => {
              const urg = urgencyLabel(item);
              return (
                <div key={item.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium text-zinc-100">{item.title}</p>
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full px-2 py-0.5 text-xs ${badgeClass(urg)}`}>{urg}</span>
                      <form action={markCourseItemDone}>
                        <input type="hidden" name="courseItemId" value={item.id} />
                        <button className="btn" type="submit">Mark done</button>
                      </form>
                    </div>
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
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-zinc-100">{item.title}</p>
                      <p className="text-xs text-zinc-400">{format(new Date(item.due), "MMM d, yyyy · h:mm a")} · {item.category}</p>
                    </div>
                    <form action={markCourseItemDone}>
                      <input type="hidden" name="courseItemId" value={item.id} />
                      <button className="btn" type="submit">Done</button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="mb-3 text-lg font-semibold">Completed / Graded</h2>
            <div className="space-y-2">
              {completed.map((item) => (
                <div key={item.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-zinc-100 line-through decoration-zinc-500">{item.title}</p>
                      <p className="text-xs text-zinc-400">{item.grade || "Completed"} · Due {format(new Date(item.due), "MMM d")}</p>
                    </div>
                    <form action={markCourseItemTodo}>
                      <input type="hidden" name="courseItemId" value={item.id} />
                      <button className="btn" type="submit">Undo</button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function Stat({ label, value, tone }: { label: string; value: number; tone: "cyan" | "amber" | "emerald" }) {
  const toneClass = tone === "cyan" ? "border-cyan-300/20" : tone === "amber" ? "border-amber-300/20" : "border-emerald-300/20";
  return (
    <div className={`rounded-2xl border ${toneClass} bg-black/20 p-5`}>
      <p className="stat-title">{label}</p>
      <p className="stat-value mt-2">{value}</p>
    </div>
  );
}

function GradeCard({ title, value, sub, tone }: { title: string; value: string; sub: string; tone: "indigo" | "amber" | "cyan" | "emerald" }) {
  const toneClass =
    tone === "indigo"
      ? "border-indigo-300/20"
      : tone === "amber"
      ? "border-amber-300/20"
      : tone === "cyan"
      ? "border-cyan-300/20"
      : "border-emerald-300/20";

  return (
    <div className={`rounded-2xl border ${toneClass} bg-black/20 p-5`}>
      <p className="stat-title">{title}</p>
      <p className="stat-value mt-2">{value}</p>
      <p className="mt-2 text-xs text-zinc-400">{sub}</p>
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
