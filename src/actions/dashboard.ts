"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createGoal(formData: FormData) {
const title = String(formData.get("title") || "").trim();
const category = String(formData.get("category") || "personal");
const targetValue = Number(formData.get("targetValue") || 0);

if (!title) return;

await prisma.goal.create({
data: {
title,
category,
targetValue: targetValue > 0 ? targetValue : null,
},
});

revalidatePath("/dashboard");
}

export async function addGoalProgress(formData: FormData) {
const id = String(formData.get("id") || "");
const amount = Number(formData.get("amount") || 1);

if (!id) return;

const goal = await prisma.goal.findUnique({ where: { id } });
if (!goal) return;

await prisma.goal.update({
where: { id },
data: { currentValue: goal.currentValue + Math.max(1, amount) },
});

revalidatePath("/dashboard");
}

export async function createTask(formData: FormData) {
const title = String(formData.get("title") || "").trim();
const area = String(formData.get("area") || "life");
const priority = String(formData.get("priority") || "medium");

if (!title) return;

await prisma.task.create({
data: { title, area, priority },
});

revalidatePath("/dashboard");
}

export async function completeTask(formData: FormData) {
const id = String(formData.get("id") || "");
if (!id) return;

await prisma.task.update({
where: { id },
data: { completed: true },
});

revalidatePath("/dashboard");
}
