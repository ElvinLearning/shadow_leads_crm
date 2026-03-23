import DashboardShell from "@/components/dashboard/shell";
import { barberMvpTasks, barberOffer, barberOutreachScript, barberPositioning, moneyPlan14Days } from "@/lib/marketing";
import { prisma } from "@/lib/prisma";
import { markMarketingTaskDone, markMarketingTaskTodo } from "@/actions/marketing";

export default async function MarketingPage() {
  const progress = await prisma.marketingTaskProgress.findMany();
  const map = new Map(progress.map((p) => [p.taskId, p.status]));

  const planTasks = moneyPlan14Days.map((t) => ({
    ...t,
    status: (map.get(t.id) as "todo" | "done" | undefined) ?? "todo",
  }));

  const mvpTasks = barberMvpTasks.map((t) => ({
    ...t,
    status: (map.get(t.id) as "todo" | "done" | undefined) ?? "todo",
  }));

  const doneCount = planTasks.filter((t) => t.status === "done").length;
  const pct = Math.round((doneCount / planTasks.length) * 100);

  const mvpDone = mvpTasks.filter((t) => t.status === "done").length;
  const mvpPct = Math.round((mvpDone / mvpTasks.length) * 100);

  const nextActions = [
    ...mvpTasks.filter((t) => t.status !== "done").slice(0, 2),
    ...planTasks.filter((t) => t.status !== "done").slice(0, 2),
  ].slice(0, 4);

  const grouped = planTasks.reduce<Record<number, typeof planTasks>>((acc, task) => {
    if (!acc[task.day]) acc[task.day] = [];
    acc[task.day].push(task);
    return acc;
  }, {});

  return (
    <DashboardShell>
      <div className="grid gap-6 lg:grid-cols-4">
        <section className="space-y-4 lg:col-span-3">
          <div className="glass p-5">
            <h1 className="text-2xl font-semibold">Marketing Command (Barbershop Niche)</h1>
            <p className="mt-2 text-sm text-zinc-300">Goal: close your first paying barbershop client and launch the no-show reducer MVP.</p>
            <p className="mt-2 text-xs text-zinc-400">North Star: more booked appointments, fewer no-shows, recurring monthly revenue.</p>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">Pipeline Path (Clear Sequence)</h2>
            <div className="mt-3 grid gap-3 md:grid-cols-4">
              {[
                ["1. Offer", "Barber lead-gen + no-show reducer package"],
                ["2. Outreach", "Contact shops with quick audit message"],
                ["3. Pilot", "Install MVP + track results for 7 days"],
                ["4. Convert", "Turn pilot into monthly retainer"],
              ].map(([title, text]) => (
                <div key={title} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <p className="text-sm font-semibold text-zinc-100">{title}</p>
                  <p className="mt-1 text-xs text-zinc-400">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">Outreach Tool Decision (Locked)</h2>
            <p className="mt-2 text-sm text-zinc-300">Use the lightest stack that gets replies fastest. Upgrade only when volume proves it.</p>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Now</p>
                <p className="mt-1 text-sm font-semibold text-zinc-100">Gmail + /barber-leads</p>
                <p className="mt-1 text-xs text-zinc-400">Use hello@cozydigital.org and send 20-30/day manually.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                <p className="text-xs uppercase tracking-wide text-zinc-500">When replies start</p>
                <p className="mt-1 text-sm font-semibold text-zinc-100">Move to Saleshandy</p>
                <p className="mt-1 text-xs text-zinc-400">At 40-120/day, add warmup, inbox rotation, and simple sequence automation.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Later scale</p>
                <p className="mt-1 text-sm font-semibold text-zinc-100">Apollo (optional)</p>
                <p className="mt-1 text-xs text-zinc-400">Only when you need heavier CRM + team workflows.</p>
              </div>
            </div>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-zinc-300">
              <li>Week 1 send cap: 20-30/day from one mailbox.</li>
              <li>Include opt-out language in every cold email ("reply pass").</li>
              <li>Primary KPI: replies and booked calls, not send volume.</li>
            </ul>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">Offer Snapshot</h2>
            <p className="mt-2 text-sm text-zinc-300">{barberPositioning}</p>
            <p className="mt-2 text-xs text-zinc-400">{barberOffer.name} · Setup {barberOffer.setup} · Monthly {barberOffer.monthly}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-zinc-300">
              {barberOffer.includes.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <div className="mt-3 rounded-xl border border-white/10 bg-zinc-950/70 p-3">
              <p className="text-[11px] uppercase tracking-wide text-zinc-500">Outreach Script</p>
              <pre className="mt-1 whitespace-pre-wrap text-xs text-zinc-300">{barberOutreachScript}</pre>
            </div>
          </div>

          <div className="glass p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Today / Next Actions</h2>
              <div className="flex gap-2">
                <a href="/barber-offer" className="btn btn-primary">Open Sales Page</a>
                <a href="/product/no-show-reducer" className="btn">Open MVP Page</a>
              </div>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-zinc-200">
              {nextActions.length ? (
                nextActions.map((task) => (
                  <li key={task.id} className="rounded-lg border border-white/10 bg-black/20 p-2">
                    {"day" in task ? `Day ${task.day} · ` : ""}
                    {task.title}
                  </li>
                ))
              ) : (
                <li className="text-zinc-400">Everything is complete — scale outreach and pricing.</li>
              )}
            </ul>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">Product Build Tracker (No-Show Reducer MVP)</h2>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
              <div className="h-full rounded-full bg-blue-500" style={{ width: `${mvpPct}%` }} />
            </div>
            <p className="mt-2 text-xs text-zinc-400">{mvpDone}/{mvpTasks.length} tasks complete · {mvpPct}%</p>

            <div className="mt-4 grid gap-3 lg:grid-cols-2">
              {["build", "launch"].map((phase) => (
                <div key={phase} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">{phase}</h3>
                  <div className="mt-2 space-y-2">
                    {mvpTasks
                      .filter((t) => t.phase === phase)
                      .map((task) => (
                        <TaskRow key={task.id} task={task} />
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">14-Day Execution Plan</h2>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-2 text-xs text-zinc-400">{doneCount}/{planTasks.length} tasks complete · {pct}%</p>

            <div className="mt-4 space-y-3">
              {Object.keys(grouped)
                .map(Number)
                .sort((a, b) => a - b)
                .map((day) => (
                  <div key={day} className="rounded-xl border border-white/10 bg-black/20 p-3">
                    <p className="mb-2 text-sm font-semibold text-zinc-100">Day {day}</p>
                    <div className="space-y-2">
                      {grouped[day].map((task) => (
                        <TaskRow key={task.id} task={task} compact />
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="glass p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Timeline</h2>
            <div className="mt-3 space-y-2">
              {Array.from({ length: 14 }, (_, i) => i + 1).map((day) => {
                const dayTasks = planTasks.filter((t) => t.day === day);
                const dayDone = dayTasks.filter((t) => t.status === "done").length;
                const complete = dayTasks.length > 0 && dayDone === dayTasks.length;
                return (
                  <div key={day} className={`rounded-lg border px-3 py-2 text-xs ${complete ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200" : "border-white/10 bg-black/20 text-zinc-300"}`}>
                    Day {day} · {dayDone}/{dayTasks.length}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}

function TaskRow({ task, compact = false }: { task: any; compact?: boolean }) {
  return (
    <div className="rounded-lg border border-white/10 bg-zinc-950/40 p-2">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className={`text-sm ${task.status === "done" ? "line-through text-zinc-500" : "text-zinc-100"}`}>{task.title}</p>
          {!compact ? <p className="text-xs text-zinc-400">{task.details}</p> : null}
        </div>
        <div className="flex items-center gap-2">
          <PriorityBadge priority={task.priority} />
          {task.status === "done" ? (
            <form action={markMarketingTaskTodo}>
              <input type="hidden" name="taskId" value={task.id} />
              <button className="btn" type="submit">Undo</button>
            </form>
          ) : (
            <form action={markMarketingTaskDone}>
              <input type="hidden" name="taskId" value={task.id} />
              <button className="btn btn-primary" type="submit">Done</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function PriorityBadge({ priority }: { priority: "high" | "medium" | "low" }) {
  if (priority === "high") return <span className="rounded-full border border-red-400/30 bg-red-500/20 px-2 py-0.5 text-[10px] uppercase text-red-200">high</span>;
  if (priority === "medium") return <span className="rounded-full border border-yellow-400/30 bg-yellow-500/20 px-2 py-0.5 text-[10px] uppercase text-yellow-200">medium</span>;
  return <span className="rounded-full border border-zinc-500/30 bg-zinc-700/20 px-2 py-0.5 text-[10px] uppercase text-zinc-200">low</span>;
}
