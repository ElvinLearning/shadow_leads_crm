"use client";

import { useMemo, useState } from "react";
import {
  addDays,
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { econClassItems } from "@/lib/course";
import { categoryClass, formatTime12h, recurringEventsForDate, type CalendarEvent } from "@/lib/calendar";

type ViewMode = "day" | "week" | "month";

function classEventsForDate(date: Date, completedIds: Set<string>): CalendarEvent[] {
  return econClassItems
    .filter((item) => item.status === "todo" && !completedIds.has(item.id) && isSameDay(new Date(item.due), date))
    .map((item) => ({
      id: `class-${item.id}`,
      title: item.title,
      category: "class" as const,
      start: format(new Date(item.due), "HH:mm"),
      allDay: false,
    }));
}

function eventsForDate(date: Date, completedIds: Set<string>): CalendarEvent[] {
  return [...recurringEventsForDate(date), ...classEventsForDate(date, completedIds)].sort((a, b) => a.start.localeCompare(b.start));
}

export default function InteractiveCalendar({ completedCourseItemIds = [] }: { completedCourseItemIds?: string[] }) {
  const [view, setView] = useState<ViewMode>("week");
  const completedIds = useMemo(() => new Set(completedCourseItemIds), [completedCourseItemIds]);
  const [anchorDate, setAnchorDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const weekDays = useMemo(() => {
    const start = startOfWeek(anchorDate, { weekStartsOn: 1 });
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }, [anchorDate]);

  const monthDays = useMemo(() => {
    const monthStart = startOfMonth(anchorDate);
    const monthEnd = endOfMonth(anchorDate);
    const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });
    const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
    return eachDayOfInterval({ start: gridStart, end: gridEnd });
  }, [anchorDate]);

  const title = useMemo(() => {
    if (view === "day") return format(selectedDate, "EEEE, MMM d");
    if (view === "week") {
      const start = weekDays[0];
      const end = weekDays[6];
      return `${format(start, "MMM d")} - ${format(end, "MMM d, yyyy")}`;
    }
    return format(anchorDate, "MMMM yyyy");
  }, [view, selectedDate, weekDays, anchorDate]);

  function move(direction: "prev" | "next") {
    if (view === "month") {
      setAnchorDate((d) => (direction === "prev" ? subMonths(d, 1) : addMonths(d, 1)));
      return;
    }
    if (view === "week") {
      setAnchorDate((d) => addDays(d, direction === "prev" ? -7 : 7));
      return;
    }
    setSelectedDate((d) => addDays(d, direction === "prev" ? -1 : 1));
    setAnchorDate((d) => addDays(d, direction === "prev" ? -1 : 1));
  }

  return (
    <div className="space-y-4">
      <div className="glass flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-2">
          <button className="btn" onClick={() => move("prev")}>←</button>
          <button className="btn" onClick={() => setAnchorDate(new Date())}>Today</button>
          <button className="btn" onClick={() => move("next")}>→</button>
        </div>
        <h2 className="text-lg font-semibold">{title}</h2>
        <div className="flex items-center gap-2">
          {(["day", "week", "month"] as ViewMode[]).map((m) => (
            <button
              key={m}
              className={`btn ${view === m ? "btn-primary" : ""}`}
              onClick={() => setView(m)}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {view === "day" && <DayView date={selectedDate} completedIds={completedIds} />}
      {view === "week" && <WeekView dates={weekDays} onSelectDate={setSelectedDate} completedIds={completedIds} />}
      {view === "month" && (
        <MonthView days={monthDays} monthDate={anchorDate} selectedDate={selectedDate} onSelectDate={setSelectedDate} completedIds={completedIds} />
      )}
    </div>
  );
}

function DayView({ date, completedIds }: { date: Date; completedIds: Set<string> }) {
  const events = eventsForDate(date, completedIds);
  return (
    <div className="glass p-5">
      <h3 className="mb-3 text-lg font-semibold">{format(date, "EEEE, MMM d")}</h3>
      <div className="space-y-2">
        {events.length === 0 ? (
          <p className="text-sm text-zinc-400">No events</p>
        ) : (
          events.map((e) => (
            <div key={e.id + e.start} className={`rounded-xl border p-3 text-sm ${categoryClass(e.category)}`}>
              <p className="font-medium">{e.title}</p>
              <p className="text-xs opacity-80">{e.end ? `${formatTime12h(e.start)} - ${formatTime12h(e.end)}` : `Due ${formatTime12h(e.start)}`}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function WeekView({ dates, onSelectDate, completedIds }: { dates: Date[]; onSelectDate: (d: Date) => void; completedIds: Set<string> }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
      {dates.map((day) => {
        const events = eventsForDate(day, completedIds);
        return (
          <div key={day.toISOString()} className="glass min-h-[220px] p-4" onClick={() => onSelectDate(day)}>
            <p className="text-xs uppercase tracking-wide text-zinc-400">{format(day, "EEE")}</p>
            <p className="mb-2 font-medium">{format(day, "MMM d")}</p>
            <div className="space-y-2">
              {events.length === 0 ? (
                <p className="text-xs text-zinc-500">No events</p>
              ) : (
                events.slice(0, 4).map((e) => (
                  <div key={e.id + e.start} className={`rounded-lg border p-2 text-xs ${categoryClass(e.category)}`}>
                    <p className="font-medium">{e.title}</p>
                    <p className="opacity-80">{e.end ? `${formatTime12h(e.start)}-${formatTime12h(e.end)}` : `Due ${formatTime12h(e.start)}`}</p>
                  </div>
                ))
              )}
              {events.length > 4 && <p className="text-xs text-zinc-400">+{events.length - 4} more</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MonthView({
  days,
  monthDate,
  selectedDate,
  onSelectDate,
  completedIds,
}: {
  days: Date[];
  monthDate: Date;
  selectedDate: Date;
  onSelectDate: (d: Date) => void;
  completedIds: Set<string>;
}) {
  return (
    <div className="glass overflow-hidden p-2">
      <div className="grid grid-cols-7 border-b border-white/10 text-center text-xs uppercase tracking-wide text-zinc-500">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <div key={d} className="py-2">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((day) => {
          const events = eventsForDate(day, completedIds);
          const inMonth = isSameMonth(day, monthDate);
          const active = isSameDay(day, selectedDate);
          return (
            <button
              key={day.toISOString()}
              onClick={() => onSelectDate(day)}
              className={`min-h-[110px] border border-white/5 p-2 text-left align-top ${inMonth ? "" : "opacity-35"} ${
                active ? "bg-emerald-500/10" : ""
              }`}
            >
              <p className="text-xs text-zinc-300">{format(day, "d")}</p>
              <div className="mt-1 space-y-1">
                {events.slice(0, 2).map((e) => (
                  <div key={e.id + e.start} className={`truncate rounded px-1 py-0.5 text-[10px] ${categoryClass(e.category)}`}>
                    {e.title}
                  </div>
                ))}
                {events.length > 2 ? <p className="text-[10px] text-zinc-400">+{events.length - 2} more</p> : null}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
