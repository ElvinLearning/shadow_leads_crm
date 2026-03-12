import { differenceInCalendarDays } from "date-fns";

export type CourseItem = {
  id: string;
  category: "intro" | "analysis" | "reading" | "feedback";
  title: string;
  due: string; // ISO date at local end of day
  points?: number;
  status: "done" | "todo";
  grade?: string;
  notes?: string;
};

export const econClassItems: CourseItem[] = [
  {
    id: "m3-nigeria-ndebele",
    category: "analysis",
    title: "Module 3: Nigeria-Ndebele",
    due: "2026-03-12T23:59:00-05:00",
    points: 30,
    status: "todo",
  },
  {
    id: "m4-peru",
    category: "analysis",
    title: "Module 4: Peru (South America)",
    due: "2026-03-26T23:59:00-05:00",
    points: 30,
    status: "todo",
  },
  {
    id: "south-america-reading",
    category: "reading",
    title: "Reading: South America",
    due: "2026-03-23T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "meso-reading",
    category: "reading",
    title: "Reading: Mesoamerica/Central America",
    due: "2026-03-30T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "m5-mesoamerica",
    category: "analysis",
    title: "Module 5: Mesoamerica (Central America)",
    due: "2026-04-02T23:59:00-05:00",
    points: 30,
    status: "todo",
  },
  {
    id: "m6-north-america",
    category: "analysis",
    title: "Module 6: North America",
    due: "2026-04-06T23:59:00-05:00",
    points: 30,
    status: "todo",
  },
  {
    id: "north-america-reading",
    category: "reading",
    title: "Reading: North America",
    due: "2026-04-07T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "m7-oceania",
    category: "analysis",
    title: "Module 7: Oceania",
    due: "2026-04-18T23:59:00-05:00",
    points: 30,
    status: "todo",
  },
  {
    id: "oceania-reading",
    category: "reading",
    title: "Reading: Oceania/Pacific Islands",
    due: "2026-04-22T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "asia-reading-1",
    category: "reading",
    title: "Reading: Asia #1",
    due: "2026-04-22T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "m8-india",
    category: "analysis",
    title: "Module 8: India",
    due: "2026-04-26T23:59:00-05:00",
    points: 30,
    status: "todo",
  },
  {
    id: "asia-reading-2",
    category: "reading",
    title: "Reading: Asia #2",
    due: "2026-05-01T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "m9-buddhist-hindu",
    category: "analysis",
    title: "Module 9: Buddhist and Hindu Influences",
    due: "2026-05-03T23:59:00-05:00",
    points: 30,
    status: "todo",
  },
  {
    id: "m10-china-japan",
    category: "analysis",
    title: "Module 10: China and Japan",
    due: "2026-05-10T23:59:00-05:00",
    points: 30,
    status: "todo",
  },

  // Completed work (for context)
  {
    id: "module2-guinea-coast",
    category: "analysis",
    title: "Module 2: Analysis Guinea Coast",
    due: "2026-03-04T23:59:00-06:00",
    points: 30,
    status: "done",
    grade: "27/30 (90%)",
  },
  {
    id: "reading-africa-2",
    category: "reading",
    title: "Reading: Africa #2",
    due: "2026-03-01T23:59:00-06:00",
    points: 3,
    status: "done",
    grade: "2/3",
  },
];

export function urgencyLabel(item: CourseItem, now = new Date()) {
  const days = differenceInCalendarDays(new Date(item.due), now);
  if (item.status === "done") return "done";
  if (days < 0) return "overdue";
  if (days <= 1) return "due-now";
  if (days <= 3) return "due-soon";
  return "upcoming";
}
