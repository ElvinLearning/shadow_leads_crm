"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const JOB_QUERY = "data analyst cyber security junior software python sql";

function scoreJob(job: any) {
  const text = `${job.title} ${job.company_name} ${job.candidate_required_location || ""}`.toLowerCase();
  let score = 50;
  if (text.includes("analyst")) score += 16;
  if (text.includes("data")) score += 12;
  if (text.includes("cyber") || text.includes("security")) score += 15;
  if (text.includes("python") || text.includes("sql")) score += 10;
  if (text.includes("junior") || text.includes("entry")) score += 8;
  if (text.includes("intern")) score -= 10;
  return Math.max(1, Math.min(99, score));
}

function resumeDraft(job: any) {
  return `Target Role: ${job.role} at ${job.company}\n\nResume Summary (sample):\nOperations-focused Economics graduate (UIUC) with hands-on shift leadership, reporting, and KPI execution experience. Strong in SQL, Python, Excel, and dashboarding with proven ability to improve process visibility and decision speed.\n\nTailored Bullet Suggestions:\n- Led daily operations in high-volume environments and coordinated workflow across teams.\n- Built performance reporting workflows (Excel/Power BI) to improve labor allocation and reduce manual reporting.\n- Supported data validation and SQL reporting for production/operations investigations.\n\nMini Cover Note:\nI'm excited about this ${job.role} opportunity because it aligns with my operations analytics background and process improvement focus.`;
}

function outreachDraft(lead: any) {
  return `Subject: Quick idea for ${lead.business}'s bookings\n\nHi ${lead.name},\n\nI help barbershops reduce no-shows and increase booked appointments with a simple system: reminders + confirmations + follow-up.\n\nIf useful, I can send a free 3-point audit for your booking flow.\n\nBest,\nToluwani`;
}

async function refreshJobs() {
  const url = `https://remotive.com/api/remote-jobs?search=${encodeURIComponent(JOB_QUERY)}`;
  const res = await fetch(url, { headers: { "user-agent": "life-os-boss/1.0" } });
  if (!res.ok) return { fetched: 0, inserted: 0, error: `fetch ${res.status}` };

  const json = await res.json();
  const jobs = Array.isArray(json?.jobs) ? json.jobs.slice(0, 80) : [];

  let inserted = 0;
  for (const job of jobs) {
    const postingUrl = String(job.url || "").trim();
    if (!postingUrl.startsWith("http")) continue;

    const externalId = String(job.id);
    const exists = await prisma.jobApplication.findFirst({ where: { source: "remotive", externalId }, select: { id: true } });
    if (exists) continue;

    await prisma.jobApplication.create({
      data: {
        company: job.company_name || "Unknown",
        role: job.title || "Untitled role",
        stage: "discovered",
        location: job.candidate_required_location || "Remote",
        salary: job.salary || null,
        link: postingUrl,
        notes: job.category ? `Category: ${job.category}` : null,
        source: "remotive",
        externalId,
        discoveredAt: job.publication_date ? new Date(job.publication_date) : new Date(),
        matchScore: scoreJob(job),
      },
    });
    inserted += 1;
  }

  return { fetched: jobs.length, inserted, error: null as string | null };
}

async function generateDrafts() {
  const jobs = await prisma.jobApplication.findMany({
    where: { stage: "discovered", link: { startsWith: "http" }, source: { notIn: ["seed", "mock", "test"] } },
    orderBy: { discoveredAt: "desc" },
    take: 20,
  });

  const leads = await prisma.clientLead.findMany({
    where: { stage: "lead", source: { notIn: ["local-prospecting", "seed", "mock", "test"] } },
    orderBy: { discoveredAt: "desc" },
    take: 20,
  });

  let created = 0;

  for (const job of jobs) {
    await prisma.draftItem.upsert({
      where: { kind_sourceId: { kind: "job_resume", sourceId: job.id } },
      create: { kind: "job_resume", sourceId: job.id, title: `${job.role} · ${job.company}`, content: resumeDraft(job), status: "pending" },
      update: { title: `${job.role} · ${job.company}`, content: resumeDraft(job), status: "pending" },
    });
    created += 1;
  }

  for (const lead of leads) {
    await prisma.draftItem.upsert({
      where: { kind_sourceId: { kind: "client_outreach", sourceId: lead.id } },
      create: { kind: "client_outreach", sourceId: lead.id, title: `${lead.business} outreach`, content: outreachDraft(lead), status: "pending" },
      update: { title: `${lead.business} outreach`, content: outreachDraft(lead), status: "pending" },
    });
    created += 1;
  }

  return { created, jobCount: jobs.length, leadCount: leads.length };
}

export async function runBossCycle() {
  const startedAt = new Date();

  const refresh = await refreshJobs();
  const drafts = await generateDrafts();

  const pendingApprovals = await prisma.draftItem.count({ where: { status: "pending" } });
  const discoveredJobs = await prisma.jobApplication.count({ where: { stage: "discovered" } });

  const summary = `GO cycle complete · +${refresh.inserted} jobs imported · ${drafts.created} drafts refreshed · ${pendingApprovals} approvals pending`;

  await prisma.missionRun.create({
    data: {
      agentId: "boss-mode",
      mission: "go-cycle",
      status: "success",
      summary,
      details: JSON.stringify({ refresh, drafts, pendingApprovals, discoveredJobs }, null, 2),
      startedAt,
      finishedAt: new Date(),
    },
  });

  revalidatePath("/boss");
  revalidatePath("/dashboard");
  revalidatePath("/missions");
  revalidatePath("/jobs");
  revalidatePath("/approvals");
}
