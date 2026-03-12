"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

function clean(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
}

export async function updateDraftStatus(formData: FormData) {
  const id = clean(formData.get("id"));
  const status = clean(formData.get("status"));
  if (!id || !status) return;

  await prisma.draftItem.update({ where: { id }, data: { status } });
  revalidatePath("/approvals");
  revalidatePath("/dashboard");
}
