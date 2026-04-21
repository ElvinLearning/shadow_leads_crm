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

  try {
    await prisma.marketingTaskProgress.upsert({
      where: { taskId },
      create: { taskId, status: "done", completedAt: new Date(), resolution },
      update: { status: "done", completedAt: new Date(), resolution },
    });
  } catch (error) {
    const msg = String(error);
    if (msg.includes("Unknown argument resolution")) {
      await prisma.marketingTaskProgress.upsert({
        where: { taskId },
        create: { taskId, status: "done", completedAt: new Date() },
        update: { status: "done", completedAt: new Date() },
      });
    } else {
      throw error;
    }
  }

  revalidatePath("/marketing");
  revalidatePath("/digital-products");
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
  revalidatePath("/digital-products");
  revalidatePath("/dashboard");
}

export async function saveMarketingTaskNote(formData: FormData) {
  const taskId = clean(formData.get("taskId"));
  const note = clean(formData.get("note")) || null;
  const resolution = clean(formData.get("resolution")) || null;
  if (!taskId) return;

  try {
    await prisma.marketingTaskProgress.upsert({
      where: { taskId },
      create: { taskId, status: "todo", note, resolution },
      update: { note, resolution },
    });
  } catch (error) {
    const msg = String(error);
    if (msg.includes("Unknown argument note") || msg.includes("Unknown argument resolution")) {
      await prisma.marketingTaskProgress.upsert({
        where: { taskId },
        create: { taskId, status: "todo" },
        update: {},
      });
    } else {
      throw error;
    }
  }

  revalidatePath("/marketing");
  revalidatePath("/digital-products");
}

export async function toggleDigitalProductsSection(formData: FormData) {
  const sectionId = clean(formData.get("sectionId"));
  const hidden = clean(formData.get("hidden")) === "1";
  if (!sectionId) return;

  try {
    await prisma.marketingTaskProgress.upsert({
      where: { taskId: sectionId },
      create: { taskId: sectionId, status: hidden ? "done" : "todo", note: hidden ? "hidden" : null },
      update: { status: hidden ? "done" : "todo", note: hidden ? "hidden" : null },
    });
  } catch (error) {
    const msg = String(error);
    if (msg.includes("Unknown argument note")) {
      await prisma.marketingTaskProgress.upsert({
        where: { taskId: sectionId },
        create: { taskId: sectionId, status: hidden ? "done" : "todo" },
        update: { status: hidden ? "done" : "todo" },
      });
    } else {
      throw error;
    }
  }

  revalidatePath("/digital-products");
}
