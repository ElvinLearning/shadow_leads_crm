"use server";

import { econClassItems } from "@/lib/course";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function clean(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
}

function cleanNumber(v: FormDataEntryValue | null) {
  const n = Number(clean(v));
  return Number.isFinite(n) ? n : 0;
}


function normalizeText(input: string) {
  return input.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function parseGradesBlob(raw: string) {
  const compact = raw
    .replace(/\r/g, "")
    .replace(/\n+/g, "\n")
    .replace(/\s+/g, " ")
    .trim();

  const matches = [...compact.matchAll(/(.{5,}?)\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/g)];
  return matches
    .map((m) => {
      const full = (m[1] || "").trim();
      const title = full
        .replace(/\b\d+\s*%\s*$/i, "")
        .replace(/^introductory assignments\s*/i, "")
        .trim();
      const earned = Number(m[2]);
      const possible = Number(m[3]);
      if (!title || !Number.isFinite(earned) || !Number.isFinite(possible) || possible <= 0) return null;
      return { title, earned, possible };
    })
    .filter((v): v is { title: string; earned: number; possible: number } => Boolean(v));
}

function bestCourseItemMatch(title: string) {
  const needle = normalizeText(title);
  if (!needle) return null;

  let best: { id: string; score: number } | null = null;
  for (const item of econClassItems) {
    const hay = normalizeText(item.title);
    if (!hay) continue;
    let score = 0;
    if (hay.includes(needle) || needle.includes(hay)) score += 3;
    const needleWords = needle.split(" ").filter(Boolean);
    const hayWords = new Set(hay.split(" ").filter(Boolean));
    const overlap = needleWords.filter((w) => hayWords.has(w)).length;
    score += overlap;
    if (!best || score > best.score) best = { id: item.id, score };
  }

  if (!best || best.score < 2) return null;
  return best.id;
}

export async function markCourseItemDone(formData: FormData) {
  const courseItemId = clean(formData.get("courseItemId"));
  if (!courseItemId) return;

  await prisma.courseItemProgress.upsert({
    where: { courseItemId },
    create: { courseItemId, status: "done", completedAt: new Date() },
    update: { status: "done", completedAt: new Date() },
  });

  revalidatePath("/class");
  revalidatePath("/calendar");
  revalidatePath("/dashboard");
  redirect("/class");
}

export async function markCourseItemTodo(formData: FormData) {
  const courseItemId = clean(formData.get("courseItemId"));
  if (!courseItemId) return;

  await prisma.courseItemProgress.upsert({
    where: { courseItemId },
    create: { courseItemId, status: "todo", completedAt: null, earnedPoints: null, possiblePoints: null },
    update: { status: "todo", completedAt: null, earnedPoints: null, possiblePoints: null },
  });

  revalidatePath("/class");
  revalidatePath("/calendar");
  revalidatePath("/dashboard");
  redirect("/class");
}

export async function saveCourseItemGrade(formData: FormData) {
  const courseItemId = clean(formData.get("courseItemId"));
  const earnedPoints = cleanNumber(formData.get("earnedPoints"));
  const possiblePoints = cleanNumber(formData.get("possiblePoints"));

  if (!courseItemId) redirect("/class?gradeSaved=0");
  if (possiblePoints <= 0) redirect("/class?gradeSaved=0");
  if (earnedPoints < 0) redirect("/class?gradeSaved=0");

  await prisma.courseItemProgress.upsert({
    where: { courseItemId },
    create: {
      courseItemId,
      status: "done",
      completedAt: new Date(),
      earnedPoints,
      possiblePoints,
    },
    update: {
      status: "done",
      completedAt: new Date(),
      earnedPoints,
      possiblePoints,
    },
  });

  revalidatePath("/class");
  revalidatePath("/calendar");
  revalidatePath("/dashboard");
  redirect("/class?gradeSaved=1");
}


export async function saveBulkGradesFromPaste(formData: FormData) {
  const raw = clean(formData.get("gradesPaste"));
  if (!raw) redirect("/class?bulkSaved=0&bulkUnmatched=0");

  const parsed = parseGradesBlob(raw);
  if (!parsed.length) redirect("/class?bulkSaved=0&bulkUnmatched=0");

  let saved = 0;
  let unmatched = 0;

  for (const row of parsed) {
    const courseItemId = bestCourseItemMatch(row.title);
    if (!courseItemId) {
      unmatched += 1;
      continue;
    }

    await prisma.courseItemProgress.upsert({
      where: { courseItemId },
      create: {
        courseItemId,
        status: "done",
        completedAt: new Date(),
        earnedPoints: row.earned,
        possiblePoints: row.possible,
      },
      update: {
        status: "done",
        completedAt: new Date(),
        earnedPoints: row.earned,
        possiblePoints: row.possible,
      },
    });
    saved += 1;
  }

  revalidatePath("/class");
  revalidatePath("/calendar");
  revalidatePath("/dashboard");
  redirect(`/class?bulkSaved=${saved}&bulkUnmatched=${unmatched}`);
}
