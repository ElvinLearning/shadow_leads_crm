"use server";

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
