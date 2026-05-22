import Link from "next/link";
import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import { calculateJobWinScore } from "@/lib/job-score";
import { defaultResumeBase } from "@/lib/resume-profile";
import { generateTailoredResume } from "@/actions/resume";
import { generateCoverLetterDraft } from "@/actions/cover-letter";
import { updateJobStage } from "@/actions/tracker";
import AddJobForm from "@/components/jobs/add-job-form";

const stages = ["discovered", "applied", "interview", "offer", "rejected"] as const;

const applicationChecklist = [
  "Confirm the job link and company details are real",
  "Check whether you already have a tailored resume draft",
  "Generate a cover letter draft if the role is worth pursuing",
  "Verify compensation, location, and remote/hybrid fit",
  "Submit the application and save the stage update",
  "Add follow-up notes, contact info, and interview prep",
];

function pctBadge(score: number, band: string) {
  const classes =
    band === "high"
      ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30"
      : band === "medium"
        ? "bg-yellow-500/20 text-yellow-200 border border-yellow-400/30"
        : "bg-zinc-700/30 text-zinc-200 border border-zinc-500/30";
  return <span className={`rounded-full px-2 py-0.5 text-xs ${classes}`}>{score}%</span>;
}

export default async function CommandCenterJobsPage() {
  const [jobs, resumeDrafts, coverLetterDrafts, resumeProfile] = await Promise.all([
    prisma.jobApplication.findMany({ orderBy: { discoveredAt: "desc" } }),
    prisma.draftItem.findMany({ where: { kind: "job_resume" }, orderBy: { updatedAt: "desc" } }),
    prisma.draftItem.findMany({ where: { kind: "job_cover_letter" }, orderBy: { updatedAt: "desc" } }),
    prisma.resumeProfile.findFirst({ where: { name: "default" } }),
  ]);

  const resumeProfileText = resumeProfile?.content || defaultResumeBase;
  const draftSet = new Set(resumeDrafts.map((d) => d.sourceId));
  const coverLetterSet = new Set(coverLetterDrafts.map((d) => d.sourceId));

  const jobsWithScore = jobs.map((job) => {
    const hasTailoredResume = draftSet.has(job.id);
    const hasCoverLetter = coverLetterSet.has(job.id);
    const win = calculateJobWinScore(job, hasTailoredResume);
    return { ...job, hasTailoredResume, hasCoverLetter, win };
  });

  const topPicks = jobsWithScore.filter((j) => j.stage !== "rejected").sort((a, b) => b.win.score - a.win.score).slice(0, 8);
  const activeJobs = jobsWithScore.filter((j) => j.stage !== "rejected");
  const followUpJobs = [...activeJobs]
    .filter((j) => j.followUpAt)
    .sort((a, b) => +new Date(a.followUpAt ?? 0) - +new Date(b.followUpAt ?? 0));

  const stageCounts = stages.reduce<Record<string, number>>((acc, stage) => {
    acc[stage] = jobsWithScore.filter((j) => j.stage === stage).length;
    return acc;
  }, {});

  const resumeReadyCount = jobsWithScore.filter((j) => j.hasTailoredResume).length;
  const coverLetterReadyCount = jobsWithScore.filter((j) => j.hasCoverLetter).length;

  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="glass p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <Link href="/command-center" className="text-sm text-zinc-400 hover:text-zinc-200">
                ← Command Center
              </Link>
              <h1 className="mt-2 text-2xl font-semibold">Jobs Workspace</h1>
              <p className="mt-1 text-sm text-zinc-400">
                Everything you need to apply, track, tailor, and prep without bouncing between tabs.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="#add-job" className="btn">Add job</Link>
              <Link href="/approvals" className="btn btn-primary">Review drafts</Link>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
            {stages.map((stage) => (
              <div key={stage} className="rounded-xl border border-white/10 bg-black/20 p-3 text-center">
                <p className="text-2xl font-bold text-zinc-100">{stageCounts[stage] || 0}</p>
                <p className="text-[0.65rem] uppercase tracking-wide text-zinc-500">{stage}</p>
              </div>
            ))}
            <div className="rounded-xl border border-white/10 bg-black/20 p-3 text-center">
              <p className="text-2xl font-bold text-emerald-300">{resumeReadyCount}</p>
              <p className="text-[0.65rem] uppercase tracking-wide text-zinc-500">resume ready</p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(380px,420px)] 2xl:grid-cols-[minmax(0,1fr)_minmax(430px,480px)]">
          <div className="min-w-0 space-y-4">
            <div className="glass p-5">
              <h2 className="text-base font-semibold">Top Picks</h2>
              <p className="mt-1 text-xs text-zinc-400">Best shots ranked by score. These are the jobs to spend energy on first.</p>
              <div className="mt-4 space-y-3">
                {topPicks.length === 0 ? (
                  <p className="text-sm text-zinc-400">No jobs yet.</p>
                ) : (
                  topPicks.map((job) => (
                    <div key={job.id} className="rounded-xl border border-white/10 bg-black/20 p-4">
                      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="min-w-0 font-medium text-zinc-100">{job.role}</p>
                            {pctBadge(job.win.score, job.win.band)}
                          </div>
                          <p className="text-sm text-zinc-400">{job.company}{job.location ? ` · ${job.location}` : ""}</p>
                          <p className="mt-1 text-xs text-zinc-500">
                            {job.stage}
                            {job.link ? " · link saved" : " · no link"}
                            {job.hasTailoredResume ? " · resume ready" : " · resume needed"}
                            {job.hasCoverLetter ? " · cover letter ready" : " · cover letter needed"}
                          </p>
                          <p className="text-xs text-zinc-500">
                            {job.contactName ? `contact: ${job.contactName}` : "no contact yet"}
                            {job.followUpAt ? ` · follow-up ${new Date(job.followUpAt).toLocaleDateString()}` : ""}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                          <form action={updateJobStage} className="flex flex-wrap items-center gap-2 lg:justify-end">
                            <input type="hidden" name="id" value={job.id} />
                            <select className="input" name="stage" defaultValue={job.stage}>
                              {stages.map((s) => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                            <button className="btn" type="submit">Update</button>
                          </form>
                          <Link href={`/jobs/${job.id}`} className="btn btn-primary">Open</Link>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <form action={generateTailoredResume} className="flex items-center gap-2">
                          <input type="hidden" name="jobId" value={job.id} />
                          <textarea hidden name="baseResume" defaultValue={resumeProfileText} readOnly />
                          <button className="btn" type="submit">Generate resume</button>
                        </form>
                        <form action={generateCoverLetterDraft}>
                          <input type="hidden" name="jobId" value={job.id} />
                          <button className="btn" type="submit">Generate cover letter</button>
                        </form>
                        {job.link ? (
                          <a href={job.link} target="_blank" rel="noreferrer" className="btn">
                            Open posting
                          </a>
                        ) : null}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="glass p-5">
                <h2 className="text-base font-semibold">Application Checklist</h2>
                <p className="mt-1 text-xs text-zinc-400">A clean process for every application so nothing gets skipped.</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-300">
                  {applicationChecklist.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>

              <div className="glass p-5">
                <h2 className="text-base font-semibold">Draft Queue</h2>
                <div className="mt-3 space-y-3">
                  <p className="text-xs text-zinc-400">Resume drafts ready: {resumeDrafts.length}</p>
                  <p className="text-xs text-zinc-400">Cover letter drafts ready: {coverLetterReadyCount}</p>
                  <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                    <p className="text-xs uppercase tracking-wide text-zinc-500">Base resume profile</p>
                    <p className="mt-1 text-sm text-zinc-200">{resumeProfile ? resumeProfile.name : "default"}</p>
                    <p className="mt-1 text-xs text-zinc-500">Stored resume text used for tailoring and generated drafts.</p>
                  </div>
                  <Link href="/approvals" className="btn btn-primary w-full text-center">Open approvals</Link>
                </div>
              </div>
            </div>

            <div className="glass p-5">
              <h2 className="text-base font-semibold">Contact / Company Tracker</h2>
              <p className="mt-1 text-xs text-zinc-400">Use this to see where every application stands and who you still need to follow up with.</p>
              <div className="mt-4 grid gap-2">
                {activeJobs.length === 0 ? (
                  <p className="text-sm text-zinc-400">No active jobs to track.</p>
                ) : (
                  activeJobs.slice(0, 12).map((job) => (
                    <div key={job.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                        <div className="min-w-0">
                          <p className="font-medium text-zinc-100">{job.company}</p>
                          <p className="text-sm text-zinc-300">{job.role}</p>
                          <p className="text-xs text-zinc-500">
                            {job.stage}
                            {job.location ? ` · ${job.location}` : ""}
                            {job.salary ? ` · ${job.salary}` : ""}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                          {job.hasTailoredResume ? <span className="text-xs text-emerald-300">resume ready</span> : <span className="text-xs text-amber-300">resume needed</span>}
                          {job.hasCoverLetter ? <span className="text-xs text-emerald-300">cover letter ready</span> : <span className="text-xs text-amber-300">cover letter needed</span>}
                          <Link href={`/jobs/${job.id}`} className="btn btn-sm">Open</Link>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="glass p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Follow-up Queue</h3>
              <div className="mt-3 space-y-2">
                {followUpJobs.length === 0 ? (
                  <p className="text-sm text-zinc-400">No follow-ups scheduled.</p>
                ) : (
                  followUpJobs.slice(0, 8).map((job) => (
                    <div key={job.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                      <p className="text-sm text-zinc-100">{job.company} · {job.role}</p>
                      <p className="text-xs text-zinc-400">
                        {job.contactName ? job.contactName : "No contact"}
                        {job.followUpAt ? ` · ${new Date(job.followUpAt).toLocaleDateString()}` : ""}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <aside className="space-y-4">
            <div id="add-job">
              <AddJobForm />
            </div>

            <div className="glass p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Resume / Cover Letter Hub</h3>
              <div className="mt-3 space-y-3 text-sm text-zinc-300">
                <p>Resume drafts: <span className="text-zinc-100">{resumeDrafts.length}</span></p>
                <p>Cover letters: <span className="text-zinc-100">{coverLetterDrafts.length}</span></p>
                <p>Ready-to-send packages: <span className="text-zinc-100">{jobsWithScore.filter((j) => j.hasTailoredResume && j.hasCoverLetter).length}</span></p>
              </div>
              <div className="mt-4 space-y-2">
                <Link href="#add-job" className="btn w-full">Add another job</Link>
                <Link href="/approvals" className="btn w-full">Approve drafts</Link>
              </div>
            </div>

            <div className="glass p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Interview Prep</h3>
              <div className="mt-3 space-y-2 text-sm text-zinc-300">
                <p>• Review the job description and responsibilities before every interview.</p>
                <p>• Pull 2–3 stories from your resume that match the role.</p>
                <p>• Write down the company name, point of contact, and next step.</p>
                <p>• Practice your intro, project examples, and salary range answer.</p>
              </div>
            </div>

            <div className="glass p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Need Resume Help?</h3>
              <p className="mt-2 text-sm text-zinc-300">Use the base resume below whenever you generate tailored versions.</p>
              <pre className="mt-3 max-h-72 overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/20 p-3 text-[11px] leading-5 text-zinc-200">
                {resumeProfileText.slice(0, 2600)}
              </pre>
            </div>

            <div className="glass p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Recent Drafts</h3>
              <div className="mt-3 space-y-2">
                {[...resumeDrafts.slice(0, 3), ...coverLetterDrafts.slice(0, 3)].slice(0, 5).map((draft) => (
                  <div key={draft.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                    <p className="text-xs uppercase tracking-wide text-zinc-500">{draft.kind.replace("_", " ")}</p>
                    <p className="mt-1 text-sm text-zinc-100">{draft.title}</p>
                    <p className="mt-1 text-xs text-zinc-500">{draft.status}</p>
                  </div>
                ))}
                {resumeDrafts.length === 0 && coverLetterDrafts.length === 0 ? (
                  <p className="text-sm text-zinc-400">No drafts yet. Generate one from a job card above.</p>
                ) : null}
              </div>
            </div>
          </aside>
        </section>
      </div>
    </DashboardShell>
  );
}
