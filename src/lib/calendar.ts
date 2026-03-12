import { addDays, endOfWeek, format, isSameDay, parseISO, startOfWeek } from "date-fns";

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

export type WorkShiftOverride = {
  id: string;
  date: string; // yyyy-MM-dd
  start: string;
  end: string;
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

// Specific work schedule overrides provided by Kayson.
export const workShiftOverrides: WorkShiftOverride[] = [
  { id: "w-2026-03-12", date: "2026-03-12", start: "14:00", end: "22:00" },
  { id: "w-2026-03-13", date: "2026-03-13", start: "06:45", end: "15:00" },
  { id: "w-2026-03-17", date: "2026-03-17", start: "06:45", end: "15:00" },
  { id: "w-2026-03-18", date: "2026-03-18", start: "06:45", end: "15:00" },
  { id: "w-2026-03-19", date: "2026-03-19", start: "06:45", end: "15:00" },
  { id: "w-2026-03-20", date: "2026-03-20", start: "06:45", end: "15:00" },
  { id: "w-2026-03-22", date: "2026-03-22", start: "06:45", end: "14:30" },
  { id: "w-2026-03-24", date: "2026-03-24", start: "06:45", end: "14:00" },
  { id: "w-2026-03-25", date: "2026-03-25", start: "06:45", end: "15:00" },
  { id: "w-2026-03-26", date: "2026-03-26", start: "06:45", end: "15:00" },
  { id: "w-2026-03-27", date: "2026-03-27", start: "06:45", end: "15:00" },
  { id: "w-2026-03-29", date: "2026-03-29", start: "06:45", end: "15:00" },
  { id: "w-2026-03-30", date: "2026-03-30", start: "06:45", end: "15:00" },
  { id: "w-2026-03-31", date: "2026-03-31", start: "06:45", end: "14:00" },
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

function overrideForDate(date: Date) {
  return workShiftOverrides.find((o) => isSameDay(parseISO(`${o.date}T00:00:00`), date));
}

function toMinutes(time24: string) {
  const [h, m] = time24.split(":").map(Number);
  return h * 60 + m;
}

function toTime24(totalMinutes: number) {
  const clamped = Math.max(0, Math.min(23 * 60 + 59, totalMinutes));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function overlaps(aStart: number, aEnd: number, bStart: number, bEnd: number) {
  return aStart < bEnd && bStart < aEnd;
}

export function recurringEventsForDate(date: Date): CalendarEvent[] {
  const todaysBlocks = blocksForDate(date);
  const override = overrideForDate(date);

  const workBlock = override
    ? { id: override.id, title: "Walgreens Shift", category: "work" as const, start: override.start, end: override.end }
    : todaysBlocks.find((b) => b.id === "work");

  const nonWorkBlocks = todaysBlocks.filter((b) => b.id !== "work");

  const workStart = workBlock?.start ? toMinutes(workBlock.start) : null;
  const workEnd = workBlock?.end ? toMinutes(workBlock.end) : null;

  const adjusted = nonWorkBlocks
    .map((b) => ({
      id: b.id,
      title: b.title,
      category: b.category,
      start: b.start,
      end: b.end,
    }))
    .sort((a, b) => a.start.localeCompare(b.start))
    .map((event, idx, arr) => {
      let startMin = toMinutes(event.start);
      let endMin = toMinutes(event.end || event.start);
      const duration = Math.max(15, endMin - startMin);

      if (workStart !== null && workEnd !== null && overlaps(startMin, endMin, workStart, workEnd)) {
        // move event after shift when it conflicts with work
        startMin = workEnd;
        endMin = startMin + duration;
      }

      // avoid collisions between shifted personal blocks on same day
      if (idx > 0) {
        const prev = arr[idx - 1];
        const prevEnd = toMinutes(prev.end || prev.start);
        if (startMin < prevEnd) {
          startMin = prevEnd;
          endMin = startMin + duration;
        }
      }

      const normalized = {
        ...event,
        start: toTime24(startMin),
        end: toTime24(endMin),
      };
      arr[idx] = normalized;
      return normalized;
    });

  const allEvents: CalendarEvent[] = [];

  if (workBlock) {
    allEvents.push({
      id: workBlock.id,
      title: workBlock.title,
      category: "work",
      start: workBlock.start,
      end: workBlock.end,
    });
  }

  allEvents.push(...adjusted);

  return allEvents.sort((a, b) => a.start.localeCompare(b.start));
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

export function formatTime12h(time24: string) {
  const [rawHour, rawMinute] = time24.split(":");
  const hourNum = Number(rawHour);
  const minute = rawMinute ?? "00";
  if (Number.isNaN(hourNum)) return time24;

  const ampm = hourNum >= 12 ? "PM" : "AM";
  const hour12 = hourNum % 12 || 12;
  return `${hour12}:${minute} ${ampm}`;
}
