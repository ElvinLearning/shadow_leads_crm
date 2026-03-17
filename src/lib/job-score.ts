import { resumeStrengthKeywords, targetRequirementPatterns } from "@/lib/resume-profile";

export type JobLike = {
  stage: string;
  location: string | null;
  salary: string | null;
  link: string | null;
  description: string | null;
  responsibilities: string | null;
  requirements?: string | null;
  matchScore: number | null;
  discoveredAt?: Date;
};

function countMatches(text: string, patterns: string[]) {
  const lower = text.toLowerCase();
  return patterns.reduce((acc, p) => (lower.includes(p.toLowerCase()) ? acc + 1 : acc), 0);
}

export function calculateJobWinScore(job: JobLike, hasTailoredResume: boolean) {
  let score = 35;
  const reasons: string[] = [];

  const combinedText = `${job.description || ""} ${job.responsibilities || ""} ${job.requirements || ""}`.toLowerCase();

  const stageBoost: Record<string, number> = {
    discovered: 0,
    applied: 10,
    interview: 22,
    offer: 35,
    rejected: -30,
  };
  const stageDelta = stageBoost[job.stage] ?? 0;
  score += stageDelta;
  if (stageDelta > 0) reasons.push(`Stage momentum: +${stageDelta}`);

  if (typeof job.matchScore === "number") {
    const ms = Math.round((job.matchScore - 50) * 0.5);
    score += ms;
    reasons.push(`Role fit score influence: ${ms >= 0 ? `+${ms}` : ms}`);
  }

  if (job.link?.startsWith("http")) {
    score += 6;
    reasons.push("Valid application link: +6");
  }
  if (job.salary) {
    score += 5;
    reasons.push("Compensation visibility: +5");
  }
  if (job.description && job.description.length > 120) {
    score += 6;
    reasons.push("Detailed job description: +6");
  }
  if (job.responsibilities && job.responsibilities.length > 120) {
    score += 6;
    reasons.push("Clear responsibilities: +6");
  }
  if (job.requirements && job.requirements.length > 80) {
    score += 5;
    reasons.push("Requirements section captured: +5");
  }
  if (job.location && /remote|chicago|hybrid/i.test(job.location)) {
    score += 5;
    reasons.push("Location likely workable: +5");
  }

  const resumeKeywordHits = countMatches(combinedText, resumeStrengthKeywords);
  const resumeFitDelta = Math.min(14, resumeKeywordHits * 2);
  score += resumeFitDelta;
  reasons.push(`Resume-scan keyword alignment: +${resumeFitDelta}`);

  const requirementHits = countMatches(combinedText, targetRequirementPatterns);
  const reqDelta = Math.min(12, requirementHits * 2);
  score += reqDelta;
  reasons.push(`Target requirement alignment: +${reqDelta}`);

  if (hasTailoredResume) {
    score += 12;
    reasons.push("Tailored resume ready: +12");
  } else {
    reasons.push("No tailored resume yet: 0");
  }

  if (job.discoveredAt) {
    const ageDays = Math.floor((Date.now() - +new Date(job.discoveredAt)) / (1000 * 60 * 60 * 24));
    if (ageDays <= 3) {
      score += 5;
      reasons.push("Fresh posting: +5");
    } else if (ageDays > 21) {
      score -= 6;
      reasons.push("Older posting: -6");
    }
  }

  score = Math.max(1, Math.min(99, Math.round(score)));

  let band: "high" | "medium" | "low" = "low";
  if (score >= 80) band = "high";
  else if (score >= 60) band = "medium";

  return { score, band, reasons, resumeKeywordHits, requirementHits };
}
