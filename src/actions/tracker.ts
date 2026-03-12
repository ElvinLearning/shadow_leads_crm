"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

function clean(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
}

export async function createJob(formData: FormData) {
  const company = clean(formData.get("company"));
  const role = clean(formData.get("role"));
  const stage = clean(formData.get("stage")) || "applied";
  const location = clean(formData.get("location")) || null;
  const link = clean(formData.get("link")) || null;
  const notes = clean(formData.get("notes")) || null;

  if (!company || !role) return;

  await prisma.jobApplication.create({
    data: {
      company,
      role,
      stage,
      location,
      link,
      notes,
      source: "manual",
    },
  });
  revalidatePath("/jobs");
  revalidatePath("/dashboard");
  revalidatePath("/inbox");
}

export async function updateJobStage(formData: FormData) {
  const id = clean(formData.get("id"));
  const stage = clean(formData.get("stage"));
  if (!id || !stage) return;

  await prisma.jobApplication.update({ where: { id }, data: { stage } });
  revalidatePath("/jobs");
  revalidatePath("/dashboard");
  revalidatePath("/inbox");
}

export async function createStudySession(formData: FormData) {
  const topic = clean(formData.get("topic"));
  const track = clean(formData.get("track"));
  const minutes = Number(formData.get("minutes") || 0);

  if (!topic || !track || !minutes) return;

  await prisma.studySession.create({ data: { topic, track, minutes } });
  revalidatePath("/skills");
  revalidatePath("/dashboard");
}

export async function createClientLead(formData: FormData) {
  const name = clean(formData.get("name"));
  const business = clean(formData.get("business"));
  const stage = clean(formData.get("stage")) || "lead";
  const value = Number(formData.get("value") || 0);
  const notes = clean(formData.get("notes")) || null;

  if (!name || !business) return;

  await prisma.clientLead.create({
    data: {
      name,
      business,
      stage,
      value: value > 0 ? value : null,
      notes,
      source: "manual",
    },
  });

  revalidatePath("/clients");
  revalidatePath("/dashboard");
  revalidatePath("/inbox");
}

export async function updateClientStage(formData: FormData) {
  const id = clean(formData.get("id"));
  const stage = clean(formData.get("stage"));
  if (!id || !stage) return;

  await prisma.clientLead.update({ where: { id }, data: { stage } });
  revalidatePath("/clients");
  revalidatePath("/dashboard");
  revalidatePath("/inbox");
}

export async function createWeeklyReview(formData: FormData) {
  const wins = clean(formData.get("wins"));
  const blockers = clean(formData.get("blockers"));
  const nextFocus = clean(formData.get("nextFocus"));
  const weekOf = clean(formData.get("weekOf"));

  if (!wins && !blockers && !nextFocus) return;

  await prisma.weeklyReview.create({
    data: {
      wins,
      blockers,
      nextFocus,
      weekOf: weekOf ? new Date(weekOf) : new Date(),
    },
  });

  revalidatePath("/weekly");
  revalidatePath("/coach");
  revalidatePath("/dashboard");
}
