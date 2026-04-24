"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

function clean(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
}

function normalizeBulletLines(text: string, limit: number) {
  return text
    .split(/\n|\r|•|-/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, limit)
    .map((l) => `- ${l}`)
    .join("\n");
}

function inferTargetSummary(text: string) {
  const lower = text.toLowerCase();
  if (/analyst|analytics|reporting|dashboard|sql|power bi|tableau/.test(lower)) {
    return "Data-driven analyst with experience using SQL, Python, Excel, and BI tools to analyze business performance, build dashboards, improve workflows, and turn operational data into actionable recommendations.";
  }
  if (/operations|workflow|staffing|inventory|shift|process/.test(lower)) {
    return "Operations-focused professional with experience improving workflows, analyzing performance data, supporting staffing and reporting decisions, and communicating clear recommendations across teams.";
  }
  return "Analytical professional with experience translating business and operational data into clear recommendations, stronger reporting, and better day-to-day decision-making.";
}

function buildTailoredResume({
  company,
  role,
  description,
  responsibilities,
  requirements,
  baseResume,
}: {
  company: string;
  role: string;
  description: string;
  responsibilities: string;
  requirements: string;
  baseResume: string;
}) {
  const reqLines = normalizeBulletLines(requirements, 8);
  const respLines = normalizeBulletLines(responsibilities, 6);
  const summary = inferTargetSummary(`${role} ${description} ${responsibilities} ${requirements}`);

  return `TAILORED RESUME DRAFT\nTarget: ${role} at ${company}\n\nPROFESSIONAL SUMMARY\n${summary}\n\nKEY ALIGNMENT TO THIS ROLE\n${reqLines || "- Pull the top 5 to 8 requirements from the posting and mirror the real ones you actually match."}\n\nEXPERIENCE BULLETS TO EMPHASIZE\n- Walgreens Shift Lead / Manager: analyzed high-volume sales and transaction data to support inventory, staffing, and operational decisions in a fast-paced retail environment.\n- Mackae Tech Business Technical Consultant: built Power BI and Excel dashboards, tracked KPI and user trends, reduced reporting time, and translated business requirements into reporting solutions.\n- Sibel Health Junior Software Engineer: wrote SQL queries, used Python for data validation and preprocessing, analyzed device-generated datasets, and communicated findings across teams.\n\nRESPONSIBILITIES FROM THE POSTING\n${respLines || "- Add the most important day-to-day responsibilities from the posting here before submitting."}\n\nJOB DESCRIPTION SNAPSHOT\n${description.slice(0, 1400)}\n\nBASE RESUME SOURCE\n${baseResume.slice(0, 4500)}\n\nEDITOR NOTE\nTighten this draft before applying. Keep only verified experience, mirror the role language honestly, and prioritize the most relevant bullets first.`;
}

export async function generateTailoredResume(formData: FormData) {
  const jobId = clean(formData.get("jobId"));
  const baseResume = clean(formData.get("baseResume"));
  if (!jobId || !baseResume) return;

  const job = await prisma.jobApplication.findUnique({ where: { id: jobId } });
  if (!job) return;

  if (prisma.resumeProfile?.upsert) {
    await prisma.resumeProfile.upsert({
      where: { name: "default" },
      create: { name: "default", content: baseResume },
      update: { content: baseResume },
    });
  }

  const content = buildTailoredResume({
    company: job.company,
    role: job.role,
    description: job.description || "",
    responsibilities: job.responsibilities || "",
    requirements: job.requirements || "",
    baseResume,
  });

  await prisma.draftItem.upsert({
    where: { kind_sourceId: { kind: "job_resume", sourceId: jobId } },
    create: {
      kind: "job_resume",
      sourceId: jobId,
      title: `${job.role} · ${job.company} tailored resume`,
      content,
      status: "pending",
    },
    update: {
      title: `${job.role} · ${job.company} tailored resume`,
      content,
      status: "pending",
    },
  });

  revalidatePath(`/jobs/${jobId}`);
  revalidatePath("/jobs");
  revalidatePath("/approvals");
  revalidatePath("/dashboard");
}
