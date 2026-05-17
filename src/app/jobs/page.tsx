import Link from "next/link";
import DashboardShell from "@/components/dashboard/shell";
import { updateJobStage } from "@/actions/tracker";
import { prisma } from "@/lib/prisma";
import { calculateJobWinScore } from "@/lib/job-score";
import AddJobForm from "@/components/jobs/add-job-form";

const stages = ["discovered", "applied", "interview", "offer", "rejected"] as const;

export default async function JobsPage() {
  const [jobs, draftRows] = await Promise.all([
    prisma.jobApplication.findMany({ orderBy: { discoveredAt: "desc" } }),
    prisma.draftItem.findMany({ where: { kind: "job_resume" }, select: { sourceId: true } }),
  ]);

  const draftSet = new Set(draftRows.map((d) => d.sourceId));

  const jobsWithScore = jobs.map((job) => {
    const hasTailored = draftSet.has(job.id);
    const win = calculateJobWinScore(job, hasTailored);
    return { ...job, hasTailored, win };
  });

  const rankedApplied = jobsWithScore
    .filter((j) => ["applied", "interview", "offer"].includes(j.stage))
    .sort((a, b) => b.win.score - a.win.score)
    .slice(0, 8);

  return (
    <DashboardShell>
      <div className="grid gap-6 lg:grid-cols-3">
        <AddJobForm />

        <div className="space-y-6 lg:col-span-2">
          <div className="glass p-5">
            <h2 className="mb-3 text-lg font-semibold">Jobs Applied (Ranked by Win Score)</h2>
            <div className="space-y-2">
              {rankedApplied.length === 0 ? (
                <p className="text-sm text-zinc-400">No applied/interview jobs yet.</p>
              ) : (
                rankedApplied.map((job) => (
                  <div key={job.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-zinc-100">{job.role} · {job.company}</p>
                        <p className="text-xs text-zinc-400">{job.stage} · {job.location || "location tbd"}</p>
                        <p className="text-xs text-zinc-500">
                          {job.contactName ? `contact: ${job.contactName}` : "no contact yet"}
                          {job.followUpAt ? ` · follow-up ${new Date(job.followUpAt).toLocaleDateString()}` : ""}
                        </p>
                      </div>
                      <span className={`rounded-full px-2 py-0.5 text-xs ${job.win.band === "high" ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30" : job.win.band === "medium" ? "bg-yellow-500/20 text-yellow-200 border border-yellow-400/30" : "bg-zinc-700/30 text-zinc-200 border border-zinc-500/30"}`}>
                        {job.win.score}%
                      </span>
                    </div>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">
                      <form action={updateJobStage}>
                        <input type="hidden" name="id" value={job.id} />
                        <input type="hidden" name="stage" value="applied" />
                        <button className="btn w-full" type="submit">Applied</button>
                      </form>
                      <form action={updateJobStage}>
                        <input type="hidden" name="id" value={job.id} />
                        <input type="hidden" name="stage" value="interview" />
                        <button className="btn w-full" type="submit">Interview</button>
                      </form>
                      <Link href={`/jobs/${job.id}`} className="btn w-full text-center">Open</Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="mb-3 text-lg font-semibold">Pipeline</h2>
            <div className="mb-3 flex flex-wrap gap-2 text-xs text-zinc-300">
              {stages.map((stage) => (
                <span key={stage} className="rounded-full border border-white/10 bg-black/20 px-3 py-1">
                  {stage}: {jobsWithScore.filter((j) => j.stage === stage).length}
                </span>
              ))}
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {jobsWithScore.length === 0 && <p className="text-sm text-zinc-400">No applications yet.</p>}
              {jobsWithScore.map((job) => (
                <div key={job.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-zinc-100">{job.company}</p>
                      <p className="text-sm text-zinc-300">{job.role}</p>
                    </div>
                    <Link href={`/jobs/${job.id}`} className="btn">Open</Link>
                  </div>
                  <p className="text-xs text-zinc-400">{job.location || "Remote/Unspecified"}</p>
                  <p className="text-xs text-zinc-500">Win score: {job.win.score}% · {job.win.band}</p>
                  <form action={updateJobStage} className="mt-3 flex items-center gap-2">
                    <input type="hidden" name="id" value={job.id} />
                    <select className="input" name="stage" defaultValue={job.stage}>
                      {stages.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <button className="btn" type="submit">Update</button>
                  </form>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
