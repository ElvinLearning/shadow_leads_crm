"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

function clean(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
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
}

export async function markCourseItemTodo(formData: FormData) {
  const courseItemId = clean(formData.get("courseItemId"));
  if (!courseItemId) return;

  await prisma.courseItemProgress.upsert({
    where: { courseItemId },
    create: { courseItemId, status: "todo", completedAt: null },
    update: { status: "todo", completedAt: null },
  });

  revalidatePath("/class");
  revalidatePath("/calendar");
  revalidatePath("/dashboard");
}
