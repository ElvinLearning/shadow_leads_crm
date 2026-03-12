import { addDays, endOfWeek, format, startOfWeek } from "date-fns";

export type CalendarCategory = "work" | "job" | "skills" | "client" | "life" | "class";

export type RecurringBlock = {
  id: string;
  title: string;
  category: CalendarCategory;
  days: number[]; // 0 Sun ... 6 Sat
  start: string; // "HH:mm"
  end: string; // "HH:mm"
};

export type CalendarEvent = {
  id: string;
  title: string;
  category: CalendarCategory;
  start: string;
  end?: string;
  allDay?: boolean;
};

export const recurringBlocks: RecurringBlock[] = [
  {
    id: "work",
    title: "Walgreens Shift",
    category: "work",
    days: [1, 2, 3, 4, 5],
    start: "06:30",
    end: "15:00",
  },
  {
    id: "job-hunt",
    title: "Job Pipeline Block",
    category: "job",
    days: [1, 2, 3, 4, 5],
    start: "16:30",
    end: "18:00",
  },
  {
    id: "skill-study",
    title: "Skill Study (CS/Cyber)",
    category: "skills",
    days: [1, 2, 3, 4, 5],
    start: "18:30",
    end: "19:30",
  },
  {
    id: "side-hustle",
    title: "Website Side Hustle",
    category: "client",
    days: [6],
    start: "10:00",
    end: "13:00",
  },
  {
    id: "weekly-review",
    title: "Weekly Review + Planning",
    category: "life",
    days: [0],
    start: "18:00",
    end: "20:00",
  },
];

export function weekDays(now = new Date()) {
  const start = startOfWeek(now, { weekStartsOn: 1 });
  const end = endOfWeek(now, { weekStartsOn: 1 });
  const days: Date[] = [];
  for (let d = start; d <= end; d = addDays(d, 1)) days.push(d);
  return { start, end, days };
}

export function blocksForDate(date: Date) {
  const day = date.getDay();
  return recurringBlocks.filter((b) => b.days.includes(day)).sort((a, b) => a.start.localeCompare(b.start));
}

export function recurringEventsForDate(date: Date): CalendarEvent[] {
  return blocksForDate(date).map((b) => ({
    id: b.id,
    title: b.title,
    category: b.category,
    start: b.start,
    end: b.end,
  }));
}

export function categoryClass(category: CalendarCategory) {
  switch (category) {
    case "work":
      return "bg-blue-500/20 border-blue-400/40 text-blue-200";
    case "job":
      return "bg-emerald-500/20 border-emerald-400/40 text-emerald-200";
    case "skills":
      return "bg-violet-500/20 border-violet-400/40 text-violet-200";
    case "client":
      return "bg-amber-500/20 border-amber-400/40 text-amber-200";
    case "class":
      return "bg-rose-500/20 border-rose-400/40 text-rose-200";
    default:
      return "bg-zinc-700/30 border-zinc-500/40 text-zinc-200";
  }
}

export function formatDay(date: Date) {
  return {
    short: format(date, "EEE"),
    label: format(date, "MMM d"),
    iso: format(date, "yyyy-MM-dd"),
  };
}
