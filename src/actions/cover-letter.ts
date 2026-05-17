"use server";

import { prisma } from "../lib/prisma";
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

function inferPitch(role: string, company: string, description: string, requirements: string) {
  const lower = `${role} ${company} ${description} ${requirements}`.toLowerCase();
  if (/analyst|analytics|reporting|dashboard|sql|power bi|tableau/.test(lower)) {
    return "I’m reaching out because this role lines up well with my background in analysis, reporting, SQL, Python, and dashboard work. I’ve focused on turning operational data into clear decisions and helping teams move faster with better visibility.";
  }
  if (/operations|workflow|staffing|inventory|process|manager|lead/.test(lower)) {
    return "I’m reaching out because this role aligns with my background in operations, process improvement, staffing decisions, and performance reporting. I’m strongest when I can make work easier, clearer, and more measurable for the team.";
  }
  return "I’m reaching out because the role appears to line up with my experience turning business problems into clear, practical work that improves operations and decision-making.";
}

function buildCoverLetter({
  company,
  role,
  description,
  responsibilities,
  requirements,
}: {
  company: string;
  role: string;
  description: string;
  responsibilities: string;
  requirements: string;
}) {
  const reqLines = normalizeBulletLines(requirements, 5);
  const respLines = normalizeBulletLines(responsibilities, 4);
  const pitch = inferPitch(role, company, description, requirements);

  return `COVER LETTER DRAFT\nTarget: ${role} at ${company}\n\nDear Hiring Manager,\n\n${pitch}\n\nA few ways I would add value in this role:\n${reqLines || "- Mirror the top 3 to 5 requirements in your final draft."}\n\nRelevant strengths from my background:\n- Data analysis, reporting, and dashboard development using SQL, Python, Excel, and BI tools\n- Translating business needs into practical workflows and actionable recommendations\n- Communicating clearly with cross-functional teams and stakeholders\n- Improving operational process quality, visibility, and follow-through\n\nResponsibilities I’m prepared to own:\n${respLines || "- Add the most important responsibilities from the posting here."}\n\nWhy this stands out to me:\n${description.slice(0, 1100)}\n\nI’d welcome the chance to discuss how my background could help your team get stronger reporting, smoother workflows, and better execution. Thank you for your time and consideration.\n\nBest regards,\nKace\n\nEDITOR NOTE\nKeep only claims you can back up. Tighten the proof points before sending.`;
}

export async function generateCoverLetterDraft(formData: FormData) {
  const jobId = clean(formData.get("jobId"));
  if (!jobId) return;

  const job = await prisma.jobApplication.findUnique({ where: { id: jobId } });
  if (!job) return;

  const content = buildCoverLetter({
    company: job.company,
    role: job.role,
    description: job.description || "",
    responsibilities: job.responsibilities || "",
    requirements: job.requirements || "",
  });

  await prisma.draftItem.upsert({
    where: { kind_sourceId: { kind: "job_cover_letter", sourceId: jobId } },
    create: {
      kind: "job_cover_letter",
      sourceId: jobId,
      title: `${job.role} · ${job.company} cover letter`,
      content,
      status: "pending",
    },
    update: {
      title: `${job.role} · ${job.company} cover letter`,
      content,
      status: "pending",
    },
  });

  revalidatePath(`/jobs/${jobId}`);
  revalidatePath("/jobs");
  revalidatePath("/command-center/jobs");
  revalidatePath("/approvals");
  revalidatePath("/dashboard");
}
