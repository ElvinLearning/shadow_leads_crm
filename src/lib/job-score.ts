export type JobLike = {
  stage: string;
  location: string | null;
  salary: string | null;
  link: string | null;
  description: string | null;
  responsibilities: string | null;
  matchScore: number | null;
  discoveredAt?: Date;
};

export function calculateJobWinScore(job: JobLike, hasTailoredResume: boolean) {
  let score = 35;
  const reasons: string[] = [];

  // Stage momentum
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

  // Match score from scouting
  if (typeof job.matchScore === "number") {
    const ms = Math.round((job.matchScore - 50) * 0.5);
    score += ms;
    reasons.push(`Role fit score influence: ${ms >= 0 ? `+${ms}` : ms}`);
  }

  // Data quality / application readiness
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
  if (job.location && /remote|chicago|hybrid/i.test(job.location)) {
    score += 5;
    reasons.push("Location likely workable: +5");
  }

  if (hasTailoredResume) {
    score += 12;
    reasons.push("Tailored resume ready: +12");
  } else {
    reasons.push("No tailored resume yet: 0");
  }

  // freshness (optional if date present)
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

  return { score, band, reasons };
}
