import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import {
  createCollabTask,
  deleteCustomCollabTask,
  markCollabTodoDone,
  markCollabTodoTodo,
  markCustomCollabTaskDone,
  markCustomCollabTaskTodo,
} from "@/actions/collab";
import CollabUpdateForm from "@/components/collab-update-form";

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

const collabTodos = [
  { id: "collab:top3", title: "Set top 3 priorities for today" },
  { id: "collab:add-leads", title: "Add and qualify new leads" },
  { id: "collab:outreach", title: "Send outreach / follow-ups" },
  { id: "collab:update-stages", title: "Update lead stages" },
  { id: "collab:site-check", title: "Check site + offer links" },
  { id: "collab:day-recap", title: "Post day-end recap" },
];

const dayByDayPlan = [
  { day: "Mon", focus: "Pipeline Fill", tasks: ["Add 20 leads", "Qualify email vs phone-only", "Assign owner on outreach"] },
  { day: "Tue", focus: "Outreach Push", tasks: ["Send first-touch outreach", "Text phone-only leads", "Log contacted stage"] },
  { day: "Wed", focus: "Follow-ups", tasks: ["Run follow-up wave #1", "Update response notes", "Clean invalid leads"] },
  { day: "Thu", focus: "Offers + Site", tasks: ["Update offer copy", "Refresh trust proof", "Test CTA links"] },
  { day: "Fri", focus: "Closing", tasks: ["Handle hot replies", "Book calls", "Move proposal/won/lost"] },
  { day: "Sat", focus: "Review", tasks: ["Weekly metrics review", "Identify bottlenecks", "Plan next week"] },
  { day: "Sun", focus: "Light Ops", tasks: ["Inbox cleanup", "Template tuning", "Rest + reset"] },
];

export default async function CollabPage() {
  const collabTaskDelegate = (prisma as typeof prisma & { collabTask?: { findMany: (args: { orderBy: { createdAt: "desc" }; take: number }) => Promise<unknown[]> } }).collabTask;

  const [leadCount, contactedCount, wonCount, pendingApprovals, meetingNotes, todoProgress, customTasks] = await Promise.all([
    prisma.clientLead.count({ where: { stage: "lead" } }),
    prisma.clientLead.count({ where: { stage: "contacted" } }),
    prisma.clientLead.count({ where: { stage: "won" } }),
    prisma.draftItem.count({ where: { status: "pending" } }),
    prisma.weeklyReview.findMany({ orderBy: { createdAt: "desc" }, take: 12 }),
    prisma.marketingTaskProgress.findMany({
      where: { taskId: { in: collabTodos.map((t) => t.id) } },
    }),
    collabTaskDelegate?.findMany ? collabTaskDelegate.findMany({ orderBy: { createdAt: "desc" }, take: 50 }) : Promise.resolve([]),
  ]);

  const todoMap = new Map(todoProgress.map((p) => [p.taskId, p.status]));

  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="rounded-2xl border border-white/10 bg-black/20 p-4 text-xs text-zinc-400">Partner Collab is read-only for business rhythm, updates, and shared planning. It does not surface other command-center operations.</section>
        <section className="relative overflow-hidden rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-800/25 via-zinc-900 to-indigo-900/20 p-6">
          <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #22d3ee 0, transparent 40%), radial-gradient(circle at 80% 30%, #818cf8 0, transparent 35%)" }} />
          <div className="relative">
            <h1 className="text-2xl font-semibold">Partner Collab Hub</h1>
            <p className="mt-2 text-sm text-zinc-200">Shared workspace for updates, timelines, meetings, and execution rhythm.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="/cozy" className="btn">Public Site</a>
              <a href="/barber-offer" className="btn">Service Details</a>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-4">
          <Stat title="Leads" value={String(leadCount)} sub="Fresh pipeline" tone="cyan" />
          <Stat title="Contacted" value={String(contactedCount)} sub="Outreach in motion" tone="indigo" />
          <Stat title="Won" value={String(wonCount)} sub="Clients closed" tone="emerald" />
          <Stat title="Pending Approvals" value={String(pendingApprovals)} sub="Needs decision" tone="amber" />
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-6">
            <h2 className="text-lg font-semibold">Operating Cadence</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-200">
              {meetingCadence.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-zinc-400">Team To-Do List</h3>
            <div className="mt-3 space-y-2">
              {collabTodos.map((todo) => {
                const status = (todoMap.get(todo.id) as "todo" | "done" | undefined) ?? "todo";
                return (
                  <div key={todo.id} className="flex items-center justify-between rounded-lg border border-white/10 bg-zinc-950/60 p-2">
                    <p className={`text-sm ${status === "done" ? "line-through text-zinc-500" : "text-zinc-100"}`}>{todo.title}</p>
                    {status === "done" ? (
                      <form action={markCollabTodoTodo}>
                        <input type="hidden" name="taskId" value={todo.id} />
                        <button className="btn" type="submit">Undo</button>
                      </form>
                    ) : (
                      <form action={markCollabTodoDone}>
                        <input type="hidden" name="taskId" value={todo.id} />
                        <button className="btn btn-primary" type="submit">Done</button>
                      </form>
                    )}
                  </div>
                );
              })}
            </div>

            <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-zinc-400">Daily Run Checklist</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-200">
              {operatingChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-zinc-400">Custom Tasks</h3>
            <form action={createCollabTask} className="mt-2 flex gap-2">
              <input className="input" name="title" placeholder="Create a task for today..." required />
              <button className="btn btn-primary" type="submit">Add</button>
            </form>

            <div className="mt-3 space-y-2">
              {customTasks.length === 0 ? (
                <p className="text-xs text-zinc-500">No custom tasks yet.</p>
              ) : (
                customTasks.map((task: { id: string; title: string; status: string }) => (
                  <div key={task.id} className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-zinc-950/60 p-2">
                    <p className={`text-sm ${task.status === "done" ? "line-through text-zinc-500" : "text-zinc-100"}`}>{task.title}</p>
                    <div className="flex gap-2">
                      {task.status === "done" ? (
                        <form action={markCustomCollabTaskTodo}>
                          <input type="hidden" name="id" value={task.id} />
                          <button className="btn" type="submit">Undo</button>
                        </form>
                      ) : (
                        <form action={markCustomCollabTaskDone}>
                          <input type="hidden" name="id" value={task.id} />
                          <button className="btn btn-primary" type="submit">Done</button>
                        </form>
                      )}
                      <form action={deleteCustomCollabTask}>
                        <input type="hidden" name="id" value={task.id} />
                        <button className="btn" type="submit">Delete</button>
                      </form>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <CollabUpdateForm />
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-lg font-semibold">Clear Day-by-Day Timeline</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {dayByDayPlan.map((item) => (
              <div key={item.day} className="rounded-xl border border-cyan-300/20 bg-zinc-950/60 p-4">
                <p className="text-xs uppercase tracking-wide text-cyan-300">{item.day}</p>
                <p className="mt-1 font-semibold text-zinc-100">{item.focus}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-zinc-300">
                  {item.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Recent Partner Notes</h2>
            <span className="rounded-full border border-cyan-300/20 bg-cyan-500/10 px-2 py-0.5 text-[11px] text-cyan-200">
              Last {meetingNotes.length} updates
            </span>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {meetingNotes.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/15 bg-zinc-950/40 p-6 text-center">
                <p className="text-sm text-zinc-300">No notes yet.</p>
                <p className="mt-1 text-xs text-zinc-500">Use “Today’s Update (Meeting Notes)” to create your first shared note.</p>
              </div>
            ) : (
              meetingNotes.map((note) => (
                <article key={note.id} className="rounded-xl border border-white/10 bg-gradient-to-br from-zinc-950/80 to-zinc-900/60 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-indigo-300/20 bg-indigo-500/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-indigo-200">
                      Update
                    </span>
                    <p className="text-[11px] text-zinc-500">{new Date(note.createdAt).toLocaleString()}</p>
                  </div>

                  <div className="mt-3 space-y-2 text-sm">
                    <p className="text-zinc-100"><span className="font-semibold text-emerald-300">Wins:</span> {note.wins || "—"}</p>
                    <p className="text-zinc-300"><span className="font-semibold text-amber-300">Blockers:</span> {note.blockers || "—"}</p>
                    <p className="text-zinc-200"><span className="font-semibold text-cyan-300">Next:</span> {note.nextFocus || "—"}</p>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function Stat({ title, value, sub, tone }: { title: string; value: string; sub: string; tone: "cyan" | "indigo" | "emerald" | "amber" }) {
  const toneClass =
    tone === "cyan"
      ? "border-cyan-300/20"
      : tone === "indigo"
      ? "border-indigo-300/20"
      : tone === "emerald"
      ? "border-emerald-300/20"
      : "border-amber-300/20";

  return (
    <div className={`rounded-2xl border ${toneClass} bg-black/20 p-5`}>
      <p className="stat-title">{title}</p>
      <p className="stat-value mt-2">{value}</p>
      <p className="mt-2 text-xs text-zinc-400">{sub}</p>
    </div>
  );
}
