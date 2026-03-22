import DashboardShell from "@/components/dashboard/shell";

const outcomes = [
  "Know exactly which jobs to prioritize with win-score ranking",
  "Tailor resumes per role in minutes instead of hours",
  "Track every application step in one clean workspace",
];

const features = [
  "Job pipeline: discovered → applied → interview → offer",
  "URL autofill for job details",
  "Win probability score + score reasons",
  "Per-job tailored resume drafts",
  "Daily What-To-Do planner",
  "Approval queue for outbound drafts",
];

const plans = [
  { name: "Free", price: "$0", bullets: ["Job tracker", "Pipeline stages", "Basic planning"] },
  { name: "Pro", price: "$15/mo", bullets: ["Win scoring", "Resume tailor", "Priority dashboard"] },
  { name: "Coach", price: "$49/mo", bullets: ["Weekly strategy", "Templates", "Interview prep flow"] },
];

export default function JobOsPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="glass p-8 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">JobOS for New Grads</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Stop Applying Blind. Start Applying Smart.</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-300">
            JobOS helps you track jobs, rank opportunities, tailor resumes, and move faster from application to interview.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a href="/jobs" className="btn btn-primary">Start Free</a>
            <a href="/dashboard" className="btn">See Demo</a>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          {outcomes.map((o) => (
            <div key={o} className="glass p-5">
              <p className="text-sm text-zinc-100">{o}</p>
            </div>
          ))}
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold">How it works</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {[
              ["1", "Add job links", "Autofill job details and organize your pipeline."],
              ["2", "Tailor resume", "Generate role-specific drafts tied to each application."],
              ["3", "Apply with confidence", "Track stages, follow-ups, and top next actions."],
            ].map(([num, title, text]) => (
              <div key={title} className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Step {num}</p>
                <p className="mt-1 font-medium text-zinc-100">{title}</p>
                <p className="mt-1 text-sm text-zinc-300">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold">Feature set</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-200">
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold">Pricing</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm font-semibold text-zinc-100">{p.name}</p>
                <p className="mt-1 text-2xl font-semibold text-white">{p.price}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-zinc-300">
                  {p.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
