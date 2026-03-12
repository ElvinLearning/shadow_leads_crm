import DashboardShell from "@/components/dashboard/shell";
import InteractiveCalendar from "@/components/calendar/interactive-calendar";
import { prisma } from "@/lib/prisma";

export default async function CalendarPage() {
  const progress = prisma.courseItemProgress?.findMany
    ? await prisma.courseItemProgress.findMany({ where: { status: "done" } })
    : [];
  const completedCourseItemIds = progress.map((p) => p.courseItemId);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-xl font-semibold">Calendar</h1>
          <p className="text-sm text-zinc-400">
            Switch between day/week/month views. Includes work routine + class due dates.
          </p>
        </div>
        <InteractiveCalendar completedCourseItemIds={completedCourseItemIds} />
      </div>
    </DashboardShell>
  );
}
