import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import { format, formatDistanceToNow } from "date-fns";
import { agentTeam } from "@/lib/agents";
import { econClassItems, urgencyLabel } from "@/lib/course";

type TodoPriority = "high" | "medium" | "low";

type TodayTodo = {
  title: string;
  detail: string;
  href?: string;
  priority: TodoPriority;
};

export default async function DashboardPage() {
  const [jobs, study, clients, tasks, goals, missionRuns, pendingDrafts, classProgress] = await Promise.all([
    prisma.jobApplication.findMany({ orderBy: { discoveredAt: "desc" } }),
    prisma.studySession.findMany({ orderBy: { happenedAt: "desc" } }),
    prisma.clientLead.findMany({ orderBy: { discoveredAt: "desc" } }),
    prisma.task.findMany({ where: { completed: false }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.goal.findMany({ where: { status: "active" }, orderBy: { updatedAt: "desc" }, take: 4 }),
    prisma.missionRun.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    prisma.draftItem.findMany({ where: { status: "pending" }, orderBy: { updatedAt: "desc" }, take: 5 }),
    prisma.courseItemProgress?.findMany ? prisma.courseItemProgress.findMany() : Promise.resolve([]),
  ]);

  const discoveredJobs = jobs.filter((j) => j.stage === "discovered").length;
  const interviews = jobs.filter((j) => j.stage === "interview").length;
  const offers = jobs.filter((j) => j.stage === "offer").length;
  const discoveredLeads = clients.filter((c) => c.stage === "lead" && c.source !== "manual").length;
  const studyMins = study.reduce((sum, s) => sum + s.minutes, 0);
  const clientPipeline = clients.reduce((sum, c) => sum + (c.value ?? 0), 0);

  const classProgressMap = new Map(classProgress.map((p) => [p.courseItemId, p.status]));
  const resolvedClassItems = econClassItems.map((i) => ({
    ...i,
    status: (classProgressMap.get(i.id) as "todo" | "done" | undefined) ?? i.status,
  }));

  const classDueSoon = resolvedClassItems.filter((i) => i.status === "todo" && ["due-now", "due-soon"].includes(urgencyLabel(i))).length;
  const classDueNowItems = resolvedClassItems.filter((i) => i.status === "todo" && urgencyLabel(i) === "due-now");
  const classDueSoonItems = resolvedClassItems.filter((i) => i.status === "todo" && urgencyLabel(i) === "due-soon");

  const missionsSuccess = missionRuns.filter((m) => m.status === "success").length;
  const missionsLast = missionRuns[0];

  const todayTodos: TodayTodo[] = [];

  for (const item of classDueNowItems.slice(0, 2)) {
    todayTodos.push({
      title: `Class deadline today: ${item.title}`,
      detail: `Due ${format(new Date(item.due), "h:mm a")}`,
      href: "/class",
      priority: "high",
    });
  }

  if (pendingDrafts.length > 0) {
    todayTodos.push({
      title: `Review ${pendingDrafts.length} pending draft${pendingDrafts.length > 1 ? "s" : ""}`,
      detail: "Approve/reject outreach + resume drafts",
      href: "/approvals",
      priority: classDueNowItems.length > 0 ? "medium" : "high",
    });
  }

  if (tasks.length > 0) {
    todayTodos.push({
      title: `Complete: ${tasks[0].title}`,
      detail: `${tasks[0].area} · ${tasks[0].priority} priority`,
      href: "/dashboard",
      priority: tasks[0].priority === "high" ? "high" : "medium",
    });
  }

  if (classDueSoonItems.length > 0) {
    const soon = classDueSoonItems[0];
    todayTodos.push({
      title: `Start early: ${soon.title}`,
      detail: `Due ${format(new Date(soon.due), "EEE h:mm a")}`,
      href: "/class",
      priority: "medium",
    });
  }

  if (discoveredJobs > 0 || discoveredLeads > 0) {
    todayTodos.push({
      title: `Triage inbox opportunities`,
      detail: `${discoveredJobs} jobs · ${discoveredLeads} leads waiting`,
      href: "/inbox",
      priority: "medium",
    });
  }

  if (todayTodos.length === 0) {
    todayTodos.push({
      title: "Run daily mission cycle",
      detail: "Refresh leads/jobs and generate drafts",
      href: "/missions",
      priority: "low",
    });
  }

  const recent = [
    ...jobs.slice(0, 3).map((j) => ({
      label: `${j.stage === "discovered" ? "Discovered" : "Applied"}: ${j.company} · ${j.role}`,
      when: j.discoveredAt,
    })),
    ...study.slice(0, 2).map((s) => ({
      label: `Study: ${s.track} · ${s.topic} (${s.minutes}m)`,
      when: s.happenedAt,
    })),
    ...clients.slice(0, 2).map((c) => ({
      label: `Client: ${c.business} · ${c.stage}`,
      when: c.discoveredAt,
    })),
  ]
    .sort((a, b) => +new Date(b.when) - +new Date(a.when))
    .slice(0, 7);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="glass p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">What to do today</h2>
            <p className="text-xs text-zinc-400">{format(new Date(), "EEEE, MMM d")}</p>
          </div>
          <div className="space-y-2">
            {todayTodos.slice(0, 5).map((todo, idx) => (
              <a
                key={`${todo.title}-${idx}`}
                href={todo.href || "#"}
                className="block rounded-xl border border-white/10 bg-black/20 p-3 hover:border-white/20"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-zinc-100">{todo.title}</p>
                  <PriorityBadge priority={todo.priority} />
                </div>
                <p className="mt-1 text-xs text-zinc-400">{todo.detail}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
          <StatCard title="Job Pipeline" value={jobs.length} sub={`${discoveredJobs} discovered · ${interviews} interviews · ${offers} offers`} />
          <StatCard title="Study Minutes" value={studyMins} sub="Total logged" />
          <StatCard title="Client Pipeline" value={`$${clientPipeline.toLocaleString()}`} sub={`${clients.length} tracked leads`} />
          <StatCard title="Inbox Items" value={discoveredJobs + discoveredLeads} sub={`${discoveredJobs} jobs · ${discoveredLeads} leads`} />
          <StatCard title="Class Due Soon" value={classDueSoon} sub="econ deadlines in next 3 days" />
          <StatCard title="Mission Runs" value={missionRuns.length} sub={`${missionsSuccess} successful in latest batch`} />
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="glass p-5 lg:col-span-2">
            <h2 className="mb-3 text-lg font-semibold">Momentum Feed</h2>
            <div className="space-y-2">
              {recent.length === 0 ? (
                <p className="text-sm text-zinc-400">No activity yet — run sync and log your first move today.</p>
              ) : (
                recent.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-black/20 p-3 text-sm">
                    <p className="text-zinc-100">{item.label}</p>
                    <p className="text-xs text-zinc-400">{formatDistanceToNow(new Date(item.when), { addSuffix: true })}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="mb-3 text-lg font-semibold">Active Goals</h2>
            <div className="space-y-3">
              {goals.length === 0 ? (
                <p className="text-sm text-zinc-400">No goals yet.</p>
              ) : (
                goals.map((g) => {
                  const pct = g.targetValue ? Math.min(100, Math.round((g.currentValue / g.targetValue) * 100)) : 0;
                  return (
                    <div key={g.id}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>{g.title}</span>
                        <span className="text-zinc-400">{pct}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div className="h-full rounded-full bg-emerald-500" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="glass p-5 lg:col-span-2 text-sm text-zinc-300">
            <p>
              Tip: run <code>npm run sync</code> any time to pull new jobs/leads. Then triage everything in <strong>Inbox</strong>.
            </p>
          </div>
          <div className="glass p-5">
            <p className="stat-title">Active Agents</p>
            <p className="stat-value mt-2">{agentTeam.length}</p>
            <p className="mt-2 text-xs text-zinc-400">Latest mission: {missionsLast ? missionsLast.summary : "none yet"}</p>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function StatCard({ title, value, sub }: { title: string; value: string | number; sub: string }) {
  return (
    <div className="glass p-5">
      <p className="stat-title">{title}</p>
      <p className="stat-value mt-2">{value}</p>
      <p className="mt-2 text-xs text-zinc-400">{sub}</p>
    </div>
  );
}

function PriorityBadge({ priority }: { priority: TodoPriority }) {
  if (priority === "high") {
    return <span className="rounded-full border border-red-400/30 bg-red-500/20 px-2 py-0.5 text-[10px] uppercase tracking-wide text-red-200">high</span>;
  }
  if (priority === "medium") {
    return <span className="rounded-full border border-yellow-400/30 bg-yellow-500/20 px-2 py-0.5 text-[10px] uppercase tracking-wide text-yellow-200">medium</span>;
  }
  return <span className="rounded-full border border-zinc-500/30 bg-zinc-700/20 px-2 py-0.5 text-[10px] uppercase tracking-wide text-zinc-200">low</span>;
}
