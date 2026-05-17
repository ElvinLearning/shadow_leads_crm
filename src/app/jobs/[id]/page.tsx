import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { format, formatDistanceToNow } from "date-fns";
import { deleteJob, updateJobDetails, updateJobStage } from "@/actions/tracker";
import { generateTailoredResume } from "@/actions/resume";
import { generateCoverLetterDraft } from "@/actions/cover-letter";
import { calculateJobWinScore } from "@/lib/job-score";
import { defaultResumeBase } from "@/lib/resume-profile";
import ApplicationChecklist from "@/components/jobs/application-checklist";

const stages = ["discovered", "applied", "interview", "offer", "rejected"] as const;

function dateInputValue(date?: Date | null) {
  return date ? format(date, "yyyy-MM-dd") : "";
}

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = await prisma.jobApplication.findUnique({ where: { id } });
  if (!job) return notFound();

  const resumeProfile = prisma.resumeProfile?.findUnique
    ? await prisma.resumeProfile.findUnique({ where: { name: "default" } })
    : null;

  const resumeDraft = await prisma.draftItem.findFirst({
    where: { kind: "job_resume", sourceId: id },
    orderBy: { updatedAt: "desc" },
  });

  const win = calculateJobWinScore(job, Boolean(resumeDraft));

  return (
    <DashboardShell>
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="glass p-5 lg:col-span-2">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h1 className="text-xl font-semibold">{job.role}</h1>
              <p className="text-zinc-300">{job.company}</p>
            </div>
            <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs">{job.stage}</span>
          </div>

          <form action={updateJobDetails} className="space-y-3">
            <input type="hidden" name="id" value={job.id} />
            <div className="grid gap-3 sm:grid-cols-2">
              <input className="input" name="role" defaultValue={job.role} placeholder="Role" />
              <input className="input" name="company" defaultValue={job.company} placeholder="Company" />
              <input className="input" name="location" defaultValue={job.location ?? ""} placeholder="Location" />
              <input className="input" name="salary" defaultValue={job.salary ?? ""} placeholder="Pay / salary" />
            </div>
            <input className="input" name="link" defaultValue={job.link ?? ""} placeholder="Job URL" />
            <div className="grid gap-3 sm:grid-cols-2">
              <input className="input" name="contactName" defaultValue={job.contactName ?? ""} placeholder="Company contact / recruiter" />
              <input className="input" name="contactRole" defaultValue={job.contactRole ?? ""} placeholder="Contact title / team" />
              <input className="input" name="contactEmail" defaultValue={job.contactEmail ?? ""} placeholder="Contact email" />
              <input className="input" name="contactPhone" defaultValue={job.contactPhone ?? ""} placeholder="Contact phone" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-xs uppercase tracking-wide text-zinc-500">
                <span>Application date</span>
                <input className="input" type="date" name="appliedAt" defaultValue={dateInputValue(job.appliedAt)} />
              </label>
              <label className="space-y-1 text-xs uppercase tracking-wide text-zinc-500">
                <span>Follow-up date</span>
                <input className="input" type="date" name="followUpAt" defaultValue={dateInputValue(job.followUpAt)} />
              </label>
            </div>
            <textarea className="input" name="description" rows={5} defaultValue={job.description ?? ""} placeholder="Description" />
            <textarea className="input" name="responsibilities" rows={5} defaultValue={job.responsibilities ?? ""} placeholder="Responsibilities" />
            <textarea className="input" name="requirements" rows={4} defaultValue={job.requirements ?? ""} placeholder="Job requirements" />
            <textarea className="input" name="interviewPrep" rows={4} defaultValue={job.interviewPrep ?? ""} placeholder="Interview prep notes / questions / stories" />
            <textarea className="input" name="notes" rows={4} defaultValue={job.notes ?? ""} placeholder="Notes" />
            <button className="btn btn-primary" type="submit">Save details</button>
          </form>

          <div className="mt-6">
            <ApplicationChecklist
              jobId={job.id}
              company={job.company}
              role={job.role}
              stage={job.stage}
              link={job.link}
              salary={job.salary}
            />
          </div>

          <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-4">
            <h2 className="text-sm font-semibold text-zinc-200">Resume Tailor</h2>
            <p className="mt-1 text-xs text-zinc-400">Paste your latest base resume text, then generate a tailored version for this specific job.</p>
            <form action={generateTailoredResume} className="mt-3 space-y-2">
              <input type="hidden" name="jobId" value={job.id} />
              <textarea
                className="input"
                name="baseResume"
                rows={14}
                defaultValue={resumeProfile?.content || defaultResumeBase}
                placeholder="Paste your base resume text here..."
                required
              />
              <button className="btn btn-primary" type="submit">Generate tailored resume</button>
            </form>
            <form action={generateCoverLetterDraft} className="mt-3">
              <input type="hidden" name="jobId" value={job.id} />
              <button className="btn w-full" type="submit">Generate cover letter draft</button>
            </form>
          </div>

          {resumeDraft ? (
            <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-4">
              <h2 className="text-sm font-semibold text-zinc-200">Latest Tailored Resume Draft</h2>
              <pre className="mt-2 whitespace-pre-wrap text-xs text-zinc-300">{resumeDraft.content}</pre>
            </div>
          ) : null}
        </section>

        <aside className="space-y-4">
          <section className="glass p-5">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">Win Probability</h2>
            <p className="text-3xl font-semibold text-white">{win.score}%</p>
            <p className={`mt-1 text-xs uppercase tracking-wide ${win.band === "high" ? "text-emerald-300" : win.band === "medium" ? "text-yellow-300" : "text-zinc-400"}`}>{win.band} confidence band</p>
            <p className="mt-1 text-xs text-zinc-400">Resume keyword hits: {win.resumeKeywordHits} · Requirement hits: {win.requirementHits}</p>
            <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-zinc-300">
              {win.reasons.slice(0, 6).map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>

          <section className="glass p-5">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">Actions</h2>
            <form action={deleteJob} className="space-y-2">
              <input type="hidden" name="id" value={job.id} />
              <p className="text-xs text-zinc-400">Type <span className="font-semibold text-zinc-200">DELETE</span> to confirm removal.</p>
              <input className="input" name="confirmText" placeholder="Type DELETE" />
              <button className="btn w-full" type="submit">Delete job</button>
            </form>
          </section>

          <section className="glass p-5">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">Process</h2>
            <form action={updateJobStage} className="space-y-2">
              <input type="hidden" name="id" value={job.id} />
              <select className="input" name="stage" defaultValue={job.stage}>
                {stages.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button className="btn w-full" type="submit">Update stage</button>
            </form>
            <div className="mt-3 grid gap-2">
              <form action={updateJobStage}>
                <input type="hidden" name="id" value={job.id} />
                <input type="hidden" name="stage" value="applied" />
                <button className="btn w-full" type="submit">Mark applied</button>
              </form>
              <form action={updateJobStage}>
                <input type="hidden" name="id" value={job.id} />
                <input type="hidden" name="stage" value="interview" />
                <button className="btn w-full" type="submit">Mark interview</button>
              </form>
            </div>
          </section>

          <section className="glass p-5">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">Contact Snapshot</h2>
            <div className="space-y-2 text-sm text-zinc-300">
              <p>{job.contactName || "No contact saved"}</p>
              {job.contactRole ? <p className="text-zinc-400">{job.contactRole}</p> : null}
              {job.contactEmail ? <p className="text-zinc-400">{job.contactEmail}</p> : null}
              {job.contactPhone ? <p className="text-zinc-400">{job.contactPhone}</p> : null}
              <p className="text-xs text-zinc-500">Applied: {job.appliedAt ? format(new Date(job.appliedAt), "MMM d, yyyy") : "not logged"}</p>
              <p className="text-xs text-zinc-500">Follow-up: {job.followUpAt ? format(new Date(job.followUpAt), "MMM d, yyyy") : "not set"}</p>
            </div>
          </section>

          <section className="glass p-5 text-sm text-zinc-300">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">Timeline</h2>
            <p>Discovered {formatDistanceToNow(new Date(job.discoveredAt), { addSuffix: true })}</p>
            <p>Applied {job.appliedAt ? formatDistanceToNow(new Date(job.appliedAt), { addSuffix: true }) : "not logged"}</p>
            <p className="mt-2 text-zinc-400">Source: {job.source}</p>
            {typeof job.matchScore === "number" ? <p className="text-zinc-400">Match score: {job.matchScore}/100</p> : null}
            {job.link ? <a className="mt-2 inline-block text-emerald-300 underline" href={job.link} target="_blank" rel="noreferrer">Open posting</a> : null}
          </section>
        </aside>
      </div>
    </DashboardShell>
  );
}
