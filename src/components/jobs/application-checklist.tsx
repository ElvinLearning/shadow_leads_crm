"use client";

import { useEffect, useMemo, useState } from "react";

type Props = {
  jobId: string;
  company: string;
  role: string;
  stage: string;
  link?: string | null;
  salary?: string | null;
};

type ChecklistItem = {
  id: string;
  label: string;
};

const baseItems: ChecklistItem[] = [
  { id: "review-role", label: "Review the role and company details" },
  { id: "tailor-resume", label: "Generate or review the tailored resume" },
  { id: "cover-letter", label: "Generate or review the cover letter" },
  { id: "contact-info", label: "Capture contact / recruiter info if available" },
  { id: "application-submit", label: "Submit the application" },
  { id: "stage-update", label: "Update the stage after submitting" },
  { id: "follow-up-note", label: "Add follow-up timing or interview notes" },
];

function storageKey(jobId: string) {
  return `job-checklist:${jobId}`;
}

export default function ApplicationChecklist({ jobId, company, role, stage, link, salary }: Props) {
  const items = useMemo(() => baseItems, []);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey(jobId));
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      // ignore bad local storage
    } finally {
      setHydrated(true);
    }
  }, [jobId]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(storageKey(jobId), JSON.stringify(checked));
    } catch {
      // ignore storage failures
    }
  }, [checked, hydrated, jobId]);

  const doneCount = items.reduce((acc, item) => acc + (checked[item.id] ? 1 : 0), 0);
  const progress = Math.round((doneCount / items.length) * 100);

  function toggle(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function reset() {
    setChecked({});
  }

  return (
    <section className="glass p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">Application Checklist</h2>
          <p className="mt-1 text-xs text-zinc-400">
            Keep the application process tight for {role} at {company}. The checklist is saved in your browser for this job.
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-zinc-100">{doneCount}/{items.length} done</p>
          <p className="text-xs text-zinc-500">{progress}% complete</p>
        </div>
      </div>

      <div className="mt-4 h-2 rounded-full bg-white/10">
        <div className="h-2 rounded-full bg-gradient-to-r from-amber-500 to-emerald-400" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-2">
          {items.map((item) => (
            <label key={item.id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-zinc-200">
              <input
                type="checkbox"
                className="size-4 rounded border-white/20 bg-zinc-900 text-emerald-400"
                checked={Boolean(checked[item.id])}
                onChange={() => toggle(item.id)}
              />
              <span className={checked[item.id] ? "text-zinc-400 line-through" : ""}>{item.label}</span>
            </label>
          ))}
        </div>

        <div className="space-y-3 rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">
          <div>
            <p className="text-xs uppercase tracking-wide text-zinc-500">Quick context</p>
            <p className="mt-1 text-zinc-100">{company}</p>
            <p className="text-zinc-400">{role}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-zinc-500">Stage</p>
            <p className="mt-1 text-zinc-200">{stage}</p>
          </div>
          {salary ? (
            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">Salary / pay</p>
              <p className="mt-1 text-zinc-200">{salary}</p>
            </div>
          ) : null}
          {link ? (
            <a href={link} target="_blank" rel="noreferrer" className="inline-block rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
              Open posting
            </a>
          ) : null}
          <button type="button" className="btn w-full" onClick={reset}>
            Reset checklist
          </button>
        </div>
      </div>

      {!hydrated ? <p className="mt-3 text-xs text-zinc-500">Loading saved checklist…</p> : null}
    </section>
  );
}
