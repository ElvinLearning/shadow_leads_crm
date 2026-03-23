import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function resumeDraft(job) {
  return `Target Role: ${job.role} at ${job.company}\n\nResume Summary (sample):\nOperations-focused Economics graduate (UIUC) with hands-on shift leadership, reporting, and KPI execution experience. Strong in SQL, Python, Excel, and dashboarding with proven ability to improve process visibility and decision speed.\n\nTailored Bullet Suggestions:\n- Led daily operations in a high-volume retail environment, coordinating staffing and service flow across 8+ team members per shift.\n- Built and used performance reporting workflows (Excel/Power BI) to improve labor allocation and reduce manual reporting effort.\n- Supported data validation, SQL reporting, and cross-functional issue resolution in production-facing software environments.\n\nMini Cover Note:\nI'm excited about this ${job.role} opportunity because it matches my background in operational analytics, structured reporting, and process optimization. I'd love to contribute quickly while continuing to grow in data and cybersecurity-focused analysis.`;
}

function outreachDraft(lead) {
  return `Subject: Quick idea for ${lead.business}'s website performance\n\nHi ${lead.name},\n\nI’m a local web builder in Chicago and noticed ${lead.business} may have room to improve online conversion flow. I help businesses improve:\n- mobile speed + cleaner first impression\n- clearer calls-to-action\n- lead/booking conversion\n\nIf useful, I can send a no-pressure mini audit with 3 improvements specific to your site.\n\nBest regards,\nCozy Digital\nhello@cozydigital.org\n\nOffer Angle:\n- Starter single-page redesign\n- Fast turnaround\n- Optional monthly maintenance`;
}

async function run() {
  const jobs = await prisma.jobApplication.findMany({
    where: {
      stage: "discovered",
      link: { startsWith: "http" },
      source: { notIn: ["seed", "mock", "test"] },
    },
    orderBy: { discoveredAt: "desc" },
    take: 20,
  });

  const leads = await prisma.clientLead.findMany({
    where: {
      stage: "lead",
      source: { notIn: ["local-prospecting", "seed", "mock", "test"] },
    },
    orderBy: { discoveredAt: "desc" },
    take: 20,
  });

  let created = 0;

  for (const job of jobs) {
    await prisma.draftItem.upsert({
      where: { kind_sourceId: { kind: "job_resume", sourceId: job.id } },
      create: {
        kind: "job_resume",
        sourceId: job.id,
        title: `${job.role} · ${job.company}`,
        content: resumeDraft(job),
        status: "pending",
      },
      update: {
        title: `${job.role} · ${job.company}`,
        content: resumeDraft(job),
      },
    });
    created += 1;
  }

  for (const lead of leads) {
    await prisma.draftItem.upsert({
      where: { kind_sourceId: { kind: "client_outreach", sourceId: lead.id } },
      create: {
        kind: "client_outreach",
        sourceId: lead.id,
        title: `${lead.business} outreach`,
        content: outreachDraft(lead),
        status: "pending",
      },
      update: {
        title: `${lead.business} outreach`,
        content: outreachDraft(lead),
      },
    });
    created += 1;
  }

  console.log(`✅ Draft pipeline refreshed. Updated/created ${created} drafts.`);
}

run()
  .catch((e) => {
    console.error("❌ Draft generation failed", e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
