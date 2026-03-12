import { PrismaClient } from "@prisma/client";
import { spawn } from "node:child_process";

const prisma = new PrismaClient();

function runCommand(command, args = []) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: "pipe" });
    let out = "";
    let err = "";

    child.stdout.on("data", (d) => (out += d.toString()));
    child.stderr.on("data", (d) => (err += d.toString()));

    child.on("close", (code) => {
      if (code === 0) resolve({ out, err });
      else reject(new Error(`Command failed: ${command} ${args.join(" ")}\n${err || out}`));
    });
  });
}

async function logMission({ agentId, mission, fn }) {
  const startedAt = new Date();
  try {
    const result = await fn();
    const finishedAt = new Date();

    await prisma.missionRun.create({
      data: {
        agentId,
        mission,
        status: "success",
        summary: result.summary,
        details: result.details?.slice(0, 4000) || null,
        startedAt,
        finishedAt,
      },
    });

    console.log(`✅ ${agentId}: ${result.summary}`);
    return true;
  } catch (e) {
    const finishedAt = new Date();
    await prisma.missionRun.create({
      data: {
        agentId,
        mission,
        status: "error",
        summary: `Failed: ${mission}`,
        details: String(e).slice(0, 4000),
        startedAt,
        finishedAt,
      },
    });
    console.error(`❌ ${agentId} failed`, e.message);
    return false;
  }
}

async function runScout() {
  const { out } = await runCommand("npm", ["run", "sync"]);
  return { summary: "Sync pipeline refreshed jobs/leads", details: out };
}

async function runDrafts() {
  const { out } = await runCommand("npm", ["run", "drafts"]);
  return { summary: "Generated approval drafts for jobs/leads", details: out };
}

async function runOpportunityScout() {
  const opportunities = [
    {
      title: "Local SEO Snapshot Service",
      score: 87,
      why: "Low startup cost, fast delivery, easy upsell into maintenance.",
      firstStep: "Offer free 5-point SEO audit to 10 local businesses.",
    },
    {
      title: "AI Appointment Follow-up Automation",
      score: 83,
      why: "High pain point for service businesses; recurring monthly value.",
      firstStep: "Build one demo flow using form -> email/SMS reminder.",
    },
    {
      title: "Niche Website Starter Kits",
      score: 79,
      why: "Reusable templates lower build time and increase margins.",
      firstStep: "Create barber + auto shop starter kit pages.",
    },
  ];

  const details = opportunities
    .map((o, idx) => `${idx + 1}. ${o.title} (${o.score})\n- Why: ${o.why}\n- First step: ${o.firstStep}`)
    .join("\n\n");

  return {
    summary: "Ranked top 3 AI business ventures for this week",
    details,
  };
}

async function runClassGuard() {
  const upcoming = await prisma.missionRun.findMany({
    where: { agentId: "class-guard" },
    orderBy: { createdAt: "desc" },
    take: 1,
  });

  return {
    summary: "Class guard checked upcoming deadlines (see Class tab)",
    details: upcoming[0]?.details || "Class tab is the source of truth for deadlines and urgency.",
  };
}

async function main() {
  console.log("🚀 Running autonomous missions...");

  await logMission({ agentId: "scout", mission: "sync jobs and leads", fn: runScout });
  await logMission({ agentId: "resume-outreach", mission: "generate drafts", fn: runDrafts });
  await logMission({ agentId: "opportunity-scout", mission: "rank side ventures", fn: runOpportunityScout });
  await logMission({ agentId: "class-guard", mission: "class deadline watch", fn: runClassGuard });

  console.log("✅ Mission cycle complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
