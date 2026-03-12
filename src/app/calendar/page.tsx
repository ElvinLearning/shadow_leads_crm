import DashboardShell from "@/components/dashboard/shell";
import { blocksForDate, categoryClass, formatDay, weekDays } from "@/lib/calendar";

export default function CalendarPage() {
const { days } = weekDays(new Date());

return (
<DashboardShell>
<div className="space-y-6">
<div className="glass p-5">
<h1 className="text-xl font-semibold">Weekly Calendar</h1>
<p className="text-sm text-zinc-400">
Default routine: Work + job hunt + study + side hustle + weekly review
</p>
</div>

<div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
{days.map((day) => {
const f = formatDay(day);
const blocks = blocksForDate(day);

return (
<div key={f.iso} className="glass p-4 min-h-[220px]">
<div className="mb-3">
<p className="text-xs uppercase tracking-wide text-zinc-400">{f.short}</p>
<p className="font-medium">{f.label}</p>
</div>

<div className="space-y-2">
{blocks.length === 0 ? (
<p className="text-xs text-zinc-500">No fixed blocks</p>
) : (
blocks.map((b) => (
<div
key={`${f.iso}-${b.id}`}
className={`rounded-xl border p-2 text-xs ${categoryClass(b.category)}`}
>
<p className="font-medium">{b.title}</p>
<p className="opacity-80">{b.start} - {b.end}</p>
</div>
))
)}
</div>
</div>
);
})}
</div>
</div>
</DashboardShell>
);
}
