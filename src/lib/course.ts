import { differenceInCalendarDays } from "date-fns";

export type CourseItem = {
  id: string;
  category: "analysis" | "reading" | "quiz" | "video";
  title: string;
  due: string; // ISO date at local end of day
  points?: number;
  status: "done" | "todo";
  grade?: string;
  notes?: string;
};

export const econClassItems: CourseItem[] = [
  // Immediate deadlines
  {
    id: "quiz-m5-slide-id",
    category: "quiz",
    title: "Quiz: Module 5 Mesoamerica Slide ID",
    due: "2026-04-09T23:59:00-05:00",
    points: 20,
    status: "todo",
  },

  // Module 6 wrap-up
  {
    id: "video-m6-mississippian-cosmos",
    category: "video",
    title: "Video: America before Columbus (Mississippian cosmos)",
    due: "2026-04-12T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "video-m6-mesa-verde",
    category: "video",
    title: "Video: Mesa Verde & Ancestral Puebloan heritage",
    due: "2026-04-12T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "quiz-m4-multi-peru",
    category: "quiz",
    title: "Quiz: Module 4 Multi Select (Peru)",
    due: "2026-04-13T23:59:00-05:00",
    points: 20,
    status: "todo",
  },
  {
    id: "quiz-m6-multi",
    category: "quiz",
    title: "Quiz: Module 6 North America Multi-Select",
    due: "2026-04-13T23:59:00-05:00",
    points: 20,
    status: "todo",
  },

  // Module 7
  {
    id: "quiz-m7-slide-id",
    category: "quiz",
    title: "Quiz: Module 7 Oceania Slide ID",
    due: "2026-04-15T23:59:00-05:00",
    points: 20,
    status: "todo",
  },
  {
    id: "analysis-m7-oceania",
    category: "analysis",
    title: "Analysis: Module 7 Oceania",
    due: "2026-04-18T23:59:00-05:00",
    points: 30,
    status: "todo",
  },
  {
    id: "video-m7-slit-gong",
    category: "video",
    title: "Video: Module 7 Slit Gong (Atingting kon)",
    due: "2026-04-19T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "video-m7-hawaiian-featherworks",
    category: "video",
    title: "Video: Module 7 Hawaiian featherworks",
    due: "2026-04-19T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "quiz-m7-multi",
    category: "quiz",
    title: "Quiz: Module 7 Oceania Multi Select",
    due: "2026-04-21T23:59:00-05:00",
    points: 20,
    status: "todo",
  },
  {
    id: "reading-oceania",
    category: "reading",
    title: "Reading: Oceania / Pacific Islands",
    due: "2026-04-22T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "reading-asia-1",
    category: "reading",
    title: "Reading: Asia #1",
    due: "2026-04-22T23:59:00-05:00",
    points: 3,
    status: "todo",
  },

  // Module 8
  {
    id: "quiz-m8-slide-id",
    category: "quiz",
    title: "Quiz: Module 8 India Slide ID",
    due: "2026-04-23T23:59:00-05:00",
    points: 20,
    status: "todo",
  },
  {
    id: "analysis-m8-india",
    category: "analysis",
    title: "Analysis: Module 8 India",
    due: "2026-04-26T23:59:00-05:00",
    points: 30,
    status: "todo",
  },
  {
    id: "video-m8-hindu-temples",
    category: "video",
    title: "Video: Module 8 Hindu temples",
    due: "2026-04-27T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "video-m8-stupa",
    category: "video",
    title: "Video: Module 8 The stupa",
    due: "2026-04-27T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "quiz-m8-multi",
    category: "quiz",
    title: "Quiz: Module 8 India Multi-Select",
    due: "2026-04-29T23:59:00-05:00",
    points: 20,
    status: "todo",
  },
  {
    id: "reading-asia-2",
    category: "reading",
    title: "Reading: Asia #2",
    due: "2026-05-01T23:59:00-05:00",
    points: 3,
    status: "todo",
  },

  // Module 9
  {
    id: "quiz-m9-slide-id",
    category: "quiz",
    title: "Quiz: Module 9 Buddhist/Hindu Influence Slide ID",
    due: "2026-05-02T23:59:00-05:00",
    points: 20,
    status: "todo",
  },
  {
    id: "analysis-m9-buddhist-hindu",
    category: "analysis",
    title: "Analysis: Module 9 Buddhist and Hindu Influences",
    due: "2026-05-03T23:59:00-05:00",
    points: 30,
    status: "todo",
  },
  {
    id: "video-m9-shadow-theater",
    category: "video",
    title: "Video: Module 9 Balinese shadow theater",
    due: "2026-05-04T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "video-m9-dance-costume-symbolism",
    category: "video",
    title: "Video: Module 9 Symbolism in Balinese dance costumes",
    due: "2026-05-04T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "quiz-m9-multi",
    category: "quiz",
    title: "Quiz: Module 9 Buddhist/Hindu Influence Multi-Select",
    due: "2026-05-07T23:59:00-05:00",
    points: 20,
    status: "todo",
  },
  {
    id: "reading-asia-3",
    category: "reading",
    title: "Reading: Asia #3",
    due: "2026-05-08T23:59:00-05:00",
    points: 3,
    status: "todo",
  },

  // Module 10
  {
    id: "quiz-m10-slide-id",
    category: "quiz",
    title: "Quiz: Module 10 China/Japan Slide ID",
    due: "2026-05-09T23:59:00-05:00",
    points: 20,
    status: "todo",
  },
  {
    id: "analysis-m10-china-japan",
    category: "analysis",
    title: "Analysis: Module 10 China and Japan",
    due: "2026-05-10T23:59:00-05:00",
    points: 30,
    status: "todo",
  },
  {
    id: "video-m10-longmen-grottoes",
    category: "video",
    title: "Video: Module 10 Longmen Grottoes",
    due: "2026-05-11T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "video-m10-wutaishan",
    category: "video",
    title: "Video: Module 10 Buddhist Temples at Wutaishan",
    due: "2026-05-11T23:59:00-05:00",
    points: 3,
    status: "todo",
  },
  {
    id: "quiz-m10-multi",
    category: "quiz",
    title: "Quiz: Module 10 China/Japan Multi-Select",
    due: "2026-05-15T23:59:00-05:00",
    points: 20,
    status: "todo",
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
