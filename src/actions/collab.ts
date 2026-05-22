"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

function clean(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
}

type CollabTaskDelegate = {
  create?: (args: { data: { title: string; status: string } }) => Promise<unknown>;
  update?: (args: { where: { id: string }; data: { status: string } }) => Promise<unknown>;
  delete?: (args: { where: { id: string } }) => Promise<unknown>;
};

function getCollabTaskDelegate() {
  return (prisma as unknown as { collabTask?: CollabTaskDelegate }).collabTask;
}

export async function markCollabTodoDone(formData: FormData) {
  const taskId = clean(formData.get("taskId"));
  if (!taskId) return;

  await prisma.marketingTaskProgress.upsert({
    where: { taskId },
    create: { taskId, status: "done", completedAt: new Date() },
    update: { status: "done", completedAt: new Date() },
  });

  revalidatePath("/collab");
}

export async function markCollabTodoTodo(formData: FormData) {
  const taskId = clean(formData.get("taskId"));
  if (!taskId) return;

  await prisma.marketingTaskProgress.upsert({
    where: { taskId },
    create: { taskId, status: "todo", completedAt: null },
    update: { status: "todo", completedAt: null },
  });

  revalidatePath("/collab");
}

export async function createCollabTask(formData: FormData) {
  const title = clean(formData.get("title"));
  if (!title) return;

  const collabTaskDelegate = getCollabTaskDelegate();
  if (!collabTaskDelegate?.create) return;

  await collabTaskDelegate.create({
    data: { title, status: "todo" },
  });

  revalidatePath("/collab");
}

export async function markCustomCollabTaskDone(formData: FormData) {
  const id = clean(formData.get("id"));
  if (!id) return;

  const collabTaskDelegate = getCollabTaskDelegate();
  if (!collabTaskDelegate?.update) return;

  await collabTaskDelegate.update({ where: { id }, data: { status: "done" } });
  revalidatePath("/collab");
}

export async function markCustomCollabTaskTodo(formData: FormData) {
  const id = clean(formData.get("id"));
  if (!id) return;

  const collabTaskDelegate = getCollabTaskDelegate();
  if (!collabTaskDelegate?.update) return;

  await collabTaskDelegate.update({ where: { id }, data: { status: "todo" } });
  revalidatePath("/collab");
}

export async function deleteCustomCollabTask(formData: FormData) {
  const id = clean(formData.get("id"));
  if (!id) return;

  const collabTaskDelegate = getCollabTaskDelegate();
  if (!collabTaskDelegate?.delete) return;

  await collabTaskDelegate.delete({ where: { id } });
  revalidatePath("/collab");
}
