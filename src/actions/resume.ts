"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

function clean(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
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
  const reqLines = requirements
    .split(/\n|\r/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 8)
    .map((l) => `- ${l}`)
    .join("\n");

  const respLines = responsibilities
    .split(/\n|\r/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 6)
    .map((l) => `- ${l}`)
    .join("\n");

  return `TAILORED RESUME DRAFT\nTarget: ${role} at ${company}\n\nPROFESSIONAL SUMMARY (Tailored)\nOperations and analytics-focused Economics graduate (UIUC, CS minor) with hands-on leadership in high-volume environments and strong reporting/analysis toolkit (Excel, Power BI, SQL, Python). Experienced in translating operational data into actionable recommendations, improving workflows, and maintaining compliance/quality standards.\n\nTARGETED ALIGNMENT\n${reqLines || "- Add top role requirements here after review."}\n\nRELEVANT IMPACT BULLETS\n- Led daily operations and workforce coordination for high-traffic retail shifts, balancing service quality with labor efficiency.\n- Built and maintained operational KPI dashboards (Excel/Power BI), reducing manual reporting time and improving decision speed.\n- Supported data validation and SQL-based reporting for production investigations and process stability.\n- Prepared structured reports and reconciliations, including cash-flow and variance analysis under tight deadlines.\n\nROLE RESPONSIBILITIES (from posting)\n${respLines || "- Add core responsibilities here after review."}\n\nJOB DESCRIPTION SNAPSHOT\n${description.slice(0, 1200)}\n\nBASE RESUME SOURCE (for editing context)\n${baseResume.slice(0, 4000)}\n\nNOTE\nReview and edit this draft before applying. Keep your voice and verified achievements.`;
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
