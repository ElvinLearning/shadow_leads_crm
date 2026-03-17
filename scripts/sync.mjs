import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const JOB_QUERY = "data analyst cyber security junior software python sql";

function scoreJob(job) {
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

async function syncJobsFromRemotive() {
  const url = `https://remotive.com/api/remote-jobs?search=${encodeURIComponent(JOB_QUERY)}`;
  const res = await fetch(url, { headers: { "user-agent": "life-os-sync/1.0" } });

  if (!res.ok) {
    throw new Error(`Job fetch failed (${res.status})`);
  }

  const json = await res.json();
  const jobs = Array.isArray(json?.jobs) ? json.jobs.slice(0, 100) : [];

  let inserted = 0;
  for (const job of jobs) {
    const postingUrl = String(job.url || "").trim();
    if (!postingUrl.startsWith("http")) continue;

    const externalId = String(job.id);
    const exists = await prisma.jobApplication.findFirst({
      where: { source: "remotive", externalId },
      select: { id: true },
    });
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

  return { fetched: jobs.length, inserted };
}

async function run() {
  const startedAt = new Date();

  try {
    const jobs = await syncJobsFromRemotive();
    console.log("✅ Sync complete");
    console.table({
      jobs_fetched: jobs.fetched,
      jobs_inserted: jobs.inserted,
      leads_fetched: 0,
      leads_inserted: 0,
      started_at: startedAt.toISOString(),
      finished_at: new Date().toISOString(),
      note: "Local mock lead seeding disabled",
    });
  } catch (error) {
    console.error("❌ Sync failed", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

run();
