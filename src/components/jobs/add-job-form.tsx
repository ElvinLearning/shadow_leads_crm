"use client";

import { useMemo, useState } from "react";
import { createJob } from "@/actions/tracker";

type JobFormState = {
  company: string;
  role: string;
  location: string;
  salary: string;
  link: string;
  contactName: string;
  contactRole: string;
  contactEmail: string;
  contactPhone: string;
  appliedAt: string;
  followUpAt: string;
  interviewPrep: string;
  description: string;
  responsibilities: string;
  requirements: string;
  notes: string;
  stage: string;
};

const initialState: JobFormState = {
  company: "",
  role: "",
  location: "",
  salary: "",
  link: "",
  contactName: "",
  contactRole: "",
  contactEmail: "",
  contactPhone: "",
  appliedAt: "",
  followUpAt: "",
  interviewPrep: "",
  description: "",
  responsibilities: "",
  requirements: "",
  notes: "",
  stage: "discovered",
};

const stages = ["discovered", "applied", "interview", "offer", "rejected"] as const;

export default function AddJobForm() {
  const [form, setForm] = useState<JobFormState>(initialState);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const hasCoreDetails = useMemo(() => Boolean(form.company.trim() && form.role.trim()), [form.company, form.role]);

  async function autofill() {
    if (!form.link.trim()) {
      setMsg("Paste a job URL first.");
      return;
    }

    setLoading(true);
    setMsg("Scanning posting...");
    try {
      const res = await fetch(`/api/jobs/parse?url=${encodeURIComponent(form.link.trim())}`);
      const contentType = res.headers.get("content-type") || "";
      const data = contentType.includes("application/json") ? await res.json() : null;

      if (!res.ok) throw new Error(data?.error || `Autofill failed (${res.status})`);
      if (!data) throw new Error("Autofill returned a page instead of job data. Try again after refresh.");

      setForm((f) => ({
        ...f,
        company: data.company || f.company,
        role: data.role || f.role,
        location: data.location || f.location,
        salary: data.salary || f.salary,
        description: data.description || f.description,
        responsibilities: data.responsibilities || f.responsibilities,
        requirements: data.requirements || f.requirements,
        notes: data.notes || f.notes,
      }));
      setMsg("Autofilled. Review company + role, then save.");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Autofill failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      action={async (fd) => {
        await createJob(fd);
        setForm(initialState);
        setMsg("Saved.");
      }}
      className="glass space-y-4 p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-base font-semibold">Add job</h1>
          <p className="mt-1 text-xs text-zinc-400">Paste a posting URL. Autofill grabs the basics; you only clean what matters.</p>
        </div>
        <span className={`rounded-full px-2 py-1 text-[0.65rem] uppercase tracking-wide ${hasCoreDetails ? "bg-emerald-500/15 text-emerald-200" : "bg-zinc-800 text-zinc-400"}`}>
          {hasCoreDetails ? "ready" : "draft"}
        </span>
      </div>

      <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
        <label className="text-[0.65rem] font-semibold uppercase tracking-wide text-zinc-500">Posting URL</label>
        <div className="mt-2 grid gap-2">
          <input
            className="input"
            name="link"
            placeholder="https://company.com/job/..."
            value={form.link}
            onChange={(e) => setForm({ ...form, link: e.target.value })}
          />
          <button type="button" className="btn btn-primary w-full" onClick={autofill} disabled={loading}>
            {loading ? "Scanning..." : "Autofill"}
          </button>
        </div>
        {msg ? <p className="mt-2 text-xs text-zinc-400">{msg}</p> : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <input className="input" name="company" placeholder="Company" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
        <input className="input" name="role" placeholder="Role" required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
        <input className="input" name="location" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <input className="input" name="salary" placeholder="Pay / salary" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
      </div>

      <textarea
        className="input"
        name="description"
        rows={5}
        placeholder="Posting summary / notes to remember"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <details className="rounded-2xl border border-white/10 bg-black/20 p-3">
        <summary className="cursor-pointer text-sm font-medium text-zinc-200">Optional details</summary>
        <div className="mt-3 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input className="input" name="contactName" placeholder="Recruiter / contact" value={form.contactName} onChange={(e) => setForm({ ...form, contactName: e.target.value })} />
            <input className="input" name="contactRole" placeholder="Contact title" value={form.contactRole} onChange={(e) => setForm({ ...form, contactRole: e.target.value })} />
            <input className="input" name="contactEmail" placeholder="Contact email" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} />
            <input className="input" name="contactPhone" placeholder="Contact phone" value={form.contactPhone} onChange={(e) => setForm({ ...form, contactPhone: e.target.value })} />
            <label className="space-y-1 text-xs text-zinc-500">
              Applied date
              <input className="input" type="date" name="appliedAt" value={form.appliedAt} onChange={(e) => setForm({ ...form, appliedAt: e.target.value })} />
            </label>
            <label className="space-y-1 text-xs text-zinc-500">
              Follow-up date
              <input className="input" type="date" name="followUpAt" value={form.followUpAt} onChange={(e) => setForm({ ...form, followUpAt: e.target.value })} />
            </label>
          </div>

          <textarea className="input" name="responsibilities" rows={3} placeholder="Responsibilities" value={form.responsibilities} onChange={(e) => setForm({ ...form, responsibilities: e.target.value })} />
          <textarea className="input" name="requirements" rows={3} placeholder="Requirements" value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} />
          <textarea className="input" name="interviewPrep" rows={3} placeholder="Interview prep" value={form.interviewPrep} onChange={(e) => setForm({ ...form, interviewPrep: e.target.value })} />
          <textarea className="input" name="notes" rows={3} placeholder="Follow-up notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </div>
      </details>

      <div className="grid gap-3 sm:grid-cols-[140px_1fr]">
        <select className="input" name="stage" value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })}>
          {stages.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button className="btn btn-primary w-full" type="submit">Save job</button>
      </div>
    </form>
  );
}
