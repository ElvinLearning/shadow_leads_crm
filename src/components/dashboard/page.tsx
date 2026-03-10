import type {
  Goal,
  Task,
  JobApplication,
  StudySession,
  ClientLead,
} from "@prisma/client";
import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import type {
  Goal,
  Task,
  JobApplication,
  StudySession,
  ClientLead,
} from "@prisma/client";

function pct(current: number, target?: number | null) {
  if (!target || target <= 0) return 0;
  return Math.min(100, Math.round((current / target) * 100));
}

export default async function DashboardPage() {
  const [goals, tasks, jobs, study, clients] = await Promise.all([
    prisma.goal.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    prisma.task.findMany({
      where: { completed: false },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
    prisma.jobApplication.findMany(),
    prisma.studySession.findMany(),
    prisma.clientLead.findMany(),
  ]);

  const jobsByStage = {
    applied: jobs.filter((j: JobApplication) => j.stage === "applied").length,
    interview: jobs.filter((j: JobApplication) => j.stage === "interview").length,
    offer: jobs.filter((j: JobApplication) => j.stage === "offer").length,
    rejected: jobs.filter((j: JobApplication) => j.stage === "rejected").length,
  };

  const studyMins = study.reduce((a: number, b: StudySession) => a + b.minutes, 0);
  const wonClients = clients.filter((c: ClientLead) => c.stage === "won").length;

  return (
    <DashboardShell>
      <div className="grid gap-6">
        <section className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card title="Applications" value={String(jobs.length)} sub="Total tracked" />
          <Card title="Interviews" value={String(jobsByStage.interview)} sub="Pipeline momentum" />
          <Card title="Study (mins)" value={String(studyMins)} sub="All-time logged" />
          <Card title="Clients won" value={String(wonClients)} sub="Website deals closed" />
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="glass p-5">
            <h2 className="mb-4 text-lg font-semibold">Active Goals</h2>
            <div className="space-y-4">
              {goals.length === 0 && <p className="text-zinc-400">No goals yet.</p>}
              {goals.map((g: Goal) => (
                <div key={g.id}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span>{g.title}</span>
                    <span className="text-zinc-400">{pct(g.currentValue, g.targetValue)}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${pct(g.currentValue, g.targetValue)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="mb-4 text-lg font-semibold">Today Focus</h2>
            <ul className="space-y-2 text-sm">
              {tasks.length === 0 && <li className="text-zinc-400">No open tasks yet.</li>}
              {tasks.map((t: Task) => (
                <li key={t.id} className="rounded-xl border border-zinc-800 p-3">
                  <div className="font-medium">{t.title}</div>
                  <div className="text-zinc-400">
                    {t.area} · {t.priority}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function Card({
  title,
  value,
  sub,
}: {
  title: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="glass p-5">
      <p className="text-sm text-zinc-400">{title}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-zinc-500">{sub}</p>
    </div>
  );
}