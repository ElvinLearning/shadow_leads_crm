"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

function clean(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
}

export async function markMarketingTaskDone(formData: FormData) {
  const taskId = clean(formData.get("taskId"));
  const resolution = clean(formData.get("resolution")) || null;
  if (!taskId) return;

  await prisma.marketingTaskProgress.upsert({
    where: { taskId },
    create: { taskId, status: "done", completedAt: new Date(), resolution },
    update: { status: "done", completedAt: new Date(), resolution },
  });

  revalidatePath("/marketing");
  revalidatePath("/dashboard");
}

export async function markMarketingTaskTodo(formData: FormData) {
  const taskId = clean(formData.get("taskId"));
  if (!taskId) return;

  await prisma.marketingTaskProgress.upsert({
    where: { taskId },
    create: { taskId, status: "todo", completedAt: null },
    update: { status: "todo", completedAt: null },
  });

  revalidatePath("/marketing");
  revalidatePath("/dashboard");
}

export async function saveMarketingTaskNote(formData: FormData) {
  const taskId = clean(formData.get("taskId"));
  const note = clean(formData.get("note")) || null;
  const resolution = clean(formData.get("resolution")) || null;
  if (!taskId) return;

  await prisma.marketingTaskProgress.upsert({
    where: { taskId },
    create: { taskId, status: "todo", note, resolution },
    update: { note, resolution },
  });

  revalidatePath("/marketing");
}
