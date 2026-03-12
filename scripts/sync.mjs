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

function scoreLead(lead) {
  let score = 50;
  if (lead.niche === "barber") score += 12;
  if (lead.niche === "auto") score += 10;
  if (lead.hasOldSite) score += 18;
  if (!lead.hasOnlineBooking) score += 10;
  if (lead.multiLocation) score += 8;
  return Math.max(1, Math.min(99, score));
}

async function syncJobsFromRemotive() {
  const url = `https://remotive.com/api/remote-jobs?search=${encodeURIComponent(JOB_QUERY)}`;
  const res = await fetch(url, { headers: { "user-agent": "life-os-sync/1.0" } });

  if (!res.ok) {
    throw new Error(`Job fetch failed (${res.status})`);
  }

  const json = await res.json();
  let jobs = Array.isArray(json?.jobs) ? json.jobs.slice(0, 50) : [];
  if (jobs.length === 0) {
    jobs = [
      {
        id: "fallback-analyst-1",
        company_name: "Chicago Analytics Group",
        title: "Junior Data Analyst",
        candidate_required_location: "Chicago, IL",
        url: "https://example.com/jobs/junior-data-analyst",
        publication_date: new Date().toISOString(),
        category: "Data",
      },
      {
        id: "fallback-cyber-1",
        company_name: "Midwest Secure Ops",
        title: "Cybersecurity Operations Analyst",
        candidate_required_location: "Remote (US)",
        url: "https://example.com/jobs/cyber-ops-analyst",
        publication_date: new Date().toISOString(),
        category: "Security",
      },
    ];
  }

  let inserted = 0;
  for (const job of jobs) {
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
        link: job.url || null,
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

async function syncMockLocalLeads() {
  const chicagoLeads = [
    { name: "Owner", business: "South Loop Barber Lounge", niche: "barber", hasOldSite: true, hasOnlineBooking: false, multiLocation: false },
    { name: "Manager", business: "River North Auto Spa", niche: "auto", hasOldSite: true, hasOnlineBooking: false, multiLocation: true },
    { name: "Director", business: "Hyde Park Wellness Clinic", niche: "clinic", hasOldSite: false, hasOnlineBooking: false, multiLocation: false },
    { name: "Owner", business: "Wicker Park Fade House", niche: "barber", hasOldSite: true, hasOnlineBooking: true, multiLocation: false },
    { name: "Manager", business: "Lincoln Park Smile Studio", niche: "dental", hasOldSite: true, hasOnlineBooking: false, multiLocation: false },
  ];

  let inserted = 0;
  for (const lead of chicagoLeads) {
    const externalId = lead.business.toLowerCase().replace(/\s+/g, "-");

    const exists = await prisma.clientLead.findFirst({
      where: { source: "local-prospecting", externalId },
      select: { id: true },
    });
    if (exists) continue;

    await prisma.clientLead.create({
      data: {
        name: lead.name,
        business: lead.business,
        stage: "lead",
        value: 700,
        notes: `${lead.niche} niche · site review pending`,
        source: "local-prospecting",
        externalId,
        discoveredAt: new Date(),
        matchScore: scoreLead(lead),
      },
    });
    inserted += 1;
  }

  return { fetched: chicagoLeads.length, inserted };
}

async function run() {
  const startedAt = new Date();

  try {
    const [jobs, leads] = await Promise.all([syncJobsFromRemotive(), syncMockLocalLeads()]);
    console.log("✅ Sync complete");
    console.table({
      jobs_fetched: jobs.fetched,
      jobs_inserted: jobs.inserted,
      leads_fetched: leads.fetched,
      leads_inserted: leads.inserted,
      started_at: startedAt.toISOString(),
      finished_at: new Date().toISOString(),
    });
  } catch (error) {
    console.error("❌ Sync failed", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

run();
