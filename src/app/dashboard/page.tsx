import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import {
CompleteTaskForm,
CreateGoalForm,
CreateTaskForm,
GoalProgressForm,
} from "@/components/dashboard/forms";

function pct(current: number, target?: number | null) {
if (!target || target <= 0) return 0;
return Math.min(100, Math.round((current / target) * 100));
}

export default async function DashboardPage() {
const [goals, tasks] = await Promise.all([
prisma.goal.findMany({ where: { status: "active" }, orderBy: { createdAt: "desc" } }),
prisma.task.findMany({ where: { completed: false }, orderBy: { createdAt: "desc" } }),
]);

return (
<DashboardShell>
<div className="grid gap-6 lg:grid-cols-3">
<div className="space-y-4">
<CreateGoalForm />
<CreateTaskForm />
</div>

<div className="glass p-5 lg:col-span-2">
<h2 className="mb-4 text-lg font-semibold">Goals</h2>
<div className="space-y-4">
{goals.length === 0 && <p className="text-zinc-400">No goals yet.</p>}
{goals.map((g) => (
<div key={g.id} className="rounded-xl border border-zinc-800 p-3">
<div className="mb-1 flex items-center justify-between">
<span className="font-medium">{g.title}</span>
<span className="text-xs text-zinc-400">
{pct(g.currentValue, g.targetValue)}%
</span>
</div>
<div className="mb-2 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
<div
className="h-full rounded-full bg-emerald-500"
style={{ width: `${pct(g.currentValue, g.targetValue)}%` }}
/>
</div>
<GoalProgressForm id={g.id} />
</div>
))}
</div>

<h2 className="mb-4 mt-8 text-lg font-semibold">Open Tasks</h2>
<div className="space-y-2">
{tasks.length === 0 && <p className="text-zinc-400">No open tasks.</p>}
{tasks.map((t) => (
<div
key={t.id}
className="flex items-center justify-between rounded-xl border border-zinc-800 p-3"
>
<div>
<div className="font-medium">{t.title}</div>
<div className="text-xs text-zinc-400">
{t.area} · {t.priority}
</div>
</div>
<CompleteTaskForm id={t.id} />
</div>
))}
</div>
</div>
</div>
</DashboardShell>
);
}
