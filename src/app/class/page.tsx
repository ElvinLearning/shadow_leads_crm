import DashboardShell from "@/components/dashboard/shell";
import { econClassItems, urgencyLabel } from "@/lib/course";
import { format } from "date-fns";
import { prisma } from "@/lib/prisma";
import { markCourseItemDone, markCourseItemTodo, saveBulkGradesFromPaste, saveCourseItemGrade } from "@/actions/class";

export default async function ClassPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = (await searchParams) || {};
  const gradeSaved = String(sp.gradeSaved || "");
  const bulkSaved = Number(sp.bulkSaved || "");
  const bulkUnmatched = Number(sp.bulkUnmatched || "");
  const progress = prisma.courseItemProgress?.findMany ? await prisma.courseItemProgress.findMany() : [];
  const progressById = new Map(progress.map((p) => [p.courseItemId, p]));

  const resolved = econClassItems.map((item) => {
    const saved = progressById.get(item.id);
    return {
      ...item,
      status: (saved?.status as "todo" | "done" | undefined) ?? item.status,
      earnedPoints: typeof saved?.earnedPoints === "number" ? saved.earnedPoints : null,
      possiblePoints: typeof saved?.possiblePoints === "number" ? saved.possiblePoints : item.points ?? null,
    };
  });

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

  const gradedItems = resolved.filter(
    (i) => typeof i.earnedPoints === "number" && typeof i.possiblePoints === "number" && i.possiblePoints > 0,
  );
  const currentEarned = gradedItems.reduce((sum, i) => sum + (i.earnedPoints || 0), 0);
  const currentPossible = gradedItems.reduce((sum, i) => sum + (i.possiblePoints || 0), 0);
  const currentPct = currentPossible > 0 ? (currentEarned / currentPossible) * 100 : 0;

  const requiredItems = resolved.filter((i) => typeof i.points === "number" && i.points > 0);
  const totalTrackedPossible = requiredItems.reduce((sum, i) => sum + (i.points || 0), 0);
  const remainingTrackedPointsRaw = requiredItems
    .filter((i) => !(typeof i.earnedPoints === "number" && typeof i.possiblePoints === "number" && i.possiblePoints > 0))
    .reduce((sum, i) => sum + (i.points || 0), 0);
  const remainingTrackedPoints = Math.max(0, remainingTrackedPointsRaw);

  // Guardrails: if imported grades have possible points larger than default tracked totals,
  // use the larger base so the calculator never shows impossible negative math.
  const calculatorTotalPossible = Math.max(totalTrackedPossible, currentPossible);
  const targetA = calculatorTotalPossible * 0.9;
  const pointsNeededForA = Math.max(0, targetA - currentEarned);
  const avgNeededOnRemaining = remainingTrackedPoints > 0 ? (pointsNeededForA / remainingTrackedPoints) * 100 : 0;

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

        {gradeSaved === "1" ? (
          <div className="rounded-xl border border-emerald-300/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">Grade saved.</div>
        ) : gradeSaved === "0" ? (
          <div className="rounded-xl border border-red-300/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">Grade save failed. Enter earned and possible points.</div>
        ) : null}

        {Number.isFinite(bulkSaved) && Number.isFinite(bulkUnmatched) && (bulkSaved > 0 || bulkUnmatched > 0) ? (
          <div className="rounded-xl border border-cyan-300/20 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-100">
            Bulk import complete: <b>{bulkSaved}</b> saved, <b>{bulkUnmatched}</b> unmatched.
          </div>
        ) : null}

        <section className="glass p-5">
          <h2 className="text-lg font-semibold">Paste Grades (Bulk Update)</h2>
          <p className="mt-1 text-sm text-zinc-300">Paste your grades page text (like Canvas) and import all matched assignments at once.</p>
          <form action={saveBulkGradesFromPaste} className="mt-3 space-y-3">
            <textarea
              name="gradesPaste"
              className="input min-h-36 w-full px-3 py-2 text-sm"
              placeholder={`Introductory Assignments

100 %
Part 1: Citing quotes correctly. Text 3 / 3
Part 2: Citing quotes correctly. Website 3 / 3`}
            />
            <button className="btn btn-primary" type="submit">Import pasted grades</button>
          </form>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          <Stat label="Open Assignments" value={upcoming.length} tone="cyan" />
          <Stat label="Due This Week" value={dueThisWeek.length} tone="amber" />
          <Stat label="Completed Logged" value={completed.length} tone="emerald" />
        </section>

        <section className="grid gap-4 lg:grid-cols-5">
          <GradeCard title="Current Grade" value={`${currentPct.toFixed(2)}%`} sub={`${currentEarned.toFixed(2)} / ${currentPossible.toFixed(2)} points`} tone="indigo" />
          <GradeCard title="Logged Graded Pts" value={currentEarned.toFixed(2)} sub={`Across ${gradedItems.length} saved grades`} tone="rose" />
          <GradeCard title="Points Needed for A" value={pointsNeededForA.toFixed(2)} sub={`Based on total possible ${calculatorTotalPossible.toFixed(2)} pts`} tone="amber" />
          <GradeCard title="Required Pts Left" value={remainingTrackedPoints.toFixed(2)} sub="Remaining tracked points" tone="cyan" />
          <GradeCard title="Avg Needed on Remaining" value={`${avgNeededOnRemaining.toFixed(1)}%`} sub={avgNeededOnRemaining <= 100 ? "A still mathematically alive" : "A not reachable from remaining tracked points"} tone="emerald" />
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
                  <GradeEntryForm item={item} compact />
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
                  <GradeEntryForm item={item} />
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
                      <p className="text-xs text-zinc-400">{gradeSummary(item)} · Due {format(new Date(item.due), "MMM d")}</p>
                    </div>
                    <form action={markCourseItemTodo}>
                      <input type="hidden" name="courseItemId" value={item.id} />
                      <button className="btn" type="submit">Undo</button>
                    </form>
                  </div>
                  <GradeEntryForm item={item} />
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

function GradeCard({ title, value, sub, tone }: { title: string; value: string; sub: string; tone: "indigo" | "amber" | "cyan" | "emerald" | "rose" }) {
  const toneClass =
    tone === "indigo"
      ? "border-indigo-300/20"
      : tone === "amber"
      ? "border-amber-300/20"
      : tone === "cyan"
      ? "border-cyan-300/20"
      : tone === "rose"
      ? "border-rose-300/20"
      : "border-emerald-300/20";

  return (
    <div className={`rounded-2xl border ${toneClass} bg-black/20 p-5`}>
      <p className="stat-title">{title}</p>
      <p className="stat-value mt-2">{value}</p>
      <p className="mt-2 text-xs text-zinc-400">{sub}</p>
    </div>
  );
}

function gradeSummary(item: { grade?: string; earnedPoints?: number | null; possiblePoints?: number | null }) {
  if (typeof item.earnedPoints === "number" && typeof item.possiblePoints === "number" && item.possiblePoints > 0) {
    return `${item.earnedPoints}/${item.possiblePoints} (${((item.earnedPoints / item.possiblePoints) * 100).toFixed(1)}%)`;
  }
  return item.grade || "Completed";
}

function GradeEntryForm({
  item,
  compact = false,
}: {
  item: { id: string; points?: number; earnedPoints?: number | null; possiblePoints?: number | null };
  compact?: boolean;
}) {
  return (
    <form action={saveCourseItemGrade} className={`mt-3 flex flex-wrap items-center gap-2 ${compact ? "" : ""}`}>
      <input type="hidden" name="courseItemId" value={item.id} />
      <input
        className="input h-9 w-24 px-2 py-1 text-sm"
        name="earnedPoints"
        type="number"
        step="0.01"
        min={0}
        defaultValue={typeof item.earnedPoints === "number" ? item.earnedPoints : undefined}
        placeholder="Earned"
      />
      <input
        className="input h-9 w-24 px-2 py-1 text-sm"
        name="possiblePoints"
        type="number"
        step="0.01"
        min={0}
        defaultValue={typeof item.possiblePoints === "number" ? item.possiblePoints : item.points ?? undefined}
        placeholder="Possible"
      />
      <button className="btn h-9 px-3 text-sm" type="submit">Save grade</button>
    </form>
  );
}

function badgeClass(urgency: string) {
  if (urgency === "overdue") return "bg-red-500/20 text-red-200 border border-red-400/30";
  if (urgency === "due-now") return "bg-orange-500/20 text-orange-200 border border-orange-400/30";
  if (urgency === "due-soon") return "bg-yellow-500/20 text-yellow-200 border border-yellow-400/30";
  if (urgency === "done") return "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30";
  return "bg-zinc-700/30 text-zinc-200 border border-zinc-500/30";
}
