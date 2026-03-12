import Link from "next/link";
import DashboardShell from "@/components/dashboard/shell";
import { createJob, updateJobStage } from "@/actions/tracker";
import { prisma } from "@/lib/prisma";

const stages = ["discovered", "applied", "interview", "offer", "rejected"] as const;

export default async function JobsPage() {
  const jobs = await prisma.jobApplication.findMany({ orderBy: { discoveredAt: "desc" } });

  return (
    <DashboardShell>
      <div className="grid gap-6 lg:grid-cols-3">
        <form action={createJob} className="glass space-y-3 p-5">
          <h1 className="text-lg font-semibold">Add Job Application</h1>
          <input className="input" name="company" placeholder="Company" required />
          <input className="input" name="role" placeholder="Role" required />
          <input className="input" name="location" placeholder="Location" />
          <input className="input" name="salary" placeholder="Pay / salary" />
          <input className="input" name="link" placeholder="Job URL" />
          <textarea className="input" name="description" rows={3} placeholder="Job description" />
          <textarea className="input" name="responsibilities" rows={3} placeholder="Responsibilities" />
          <select className="input" name="stage" defaultValue="applied">
            {stages.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <textarea className="input" name="notes" placeholder="Notes" rows={3} />
          <button className="btn btn-primary" type="submit">Add Application</button>
        </form>

        <div className="glass p-5 lg:col-span-2">
          <h2 className="mb-3 text-lg font-semibold">Pipeline</h2>
          <div className="mb-3 flex flex-wrap gap-2 text-xs text-zinc-300">
            {stages.map((stage) => (
              <span key={stage} className="rounded-full border border-white/10 bg-black/20 px-3 py-1">
                {stage}: {jobs.filter((j) => j.stage === stage).length}
              </span>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {jobs.length === 0 && <p className="text-sm text-zinc-400">No applications yet.</p>}
            {jobs.map((job) => (
              <div key={job.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-zinc-100">{job.company}</p>
                    <p className="text-sm text-zinc-300">{job.role}</p>
                  </div>
                  <Link href={`/jobs/${job.id}`} className="btn">
                    Open
                  </Link>
                </div>
                <p className="text-xs text-zinc-400">{job.location || "Remote/Unspecified"}</p>
                <p className="text-xs text-zinc-500">{job.source} {typeof job.matchScore === "number" ? `· match ${job.matchScore}/100` : ""}</p>
                <form action={updateJobStage} className="mt-3 flex items-center gap-2">
                  <input type="hidden" name="id" value={job.id} />
                  <select className="input" name="stage" defaultValue={job.stage}>
                    {stages.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button className="btn" type="submit">Update</button>
                </form>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
