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
  stage: "applied",
};

const stages = ["discovered", "applied", "interview", "offer", "rejected"] as const;

export default function AddJobForm() {
  const [form, setForm] = useState<JobFormState>(initialState);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const extractionHealth = useMemo(() => {
    const filled = [form.company, form.role, form.location, form.salary, form.description, form.responsibilities, form.requirements].filter((v) => String(v || "").trim()).length;
    if (filled >= 6) return { label: "Strong autofill", tone: "text-emerald-300" };
    if (filled >= 4) return { label: "Decent autofill", tone: "text-yellow-300" };
    return { label: "Needs manual cleanup", tone: "text-zinc-400" };
  }, [form]);

  async function autofill() {
    if (!form.link) {
      setMsg("Paste a job URL first.");
      return;
    }

    setLoading(true);
    setMsg("Reading posting and extracting job data...");
    try {
      const res = await fetch(`/api/jobs/parse?url=${encodeURIComponent(form.link)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to parse URL");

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
      setMsg("Autofill complete. Review the extraction quality, then save.");
    } catch (e) {
      setMsg(String(e));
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
      <div>
        <h1 className="text-lg font-semibold">Add Job Application</h1>
        <p className="mt-1 text-sm text-zinc-400">Paste a job URL first, autofill what you can, then clean up the role details before saving.</p>
      </div>

      <div className="rounded-xl border border-white/10 bg-black/20 p-3">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            className="input"
            name="link"
            placeholder="Paste job URL"
            value={form.link}
            onChange={(e) => setForm({ ...form, link: e.target.value })}
          />
          <button type="button" className="btn" onClick={autofill} disabled={loading}>
            {loading ? "Scanning..." : "Autofill from URL"}
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 text-xs">
          <span className={extractionHealth.tone}>{extractionHealth.label}</span>
          {msg ? <span className="text-zinc-400">{msg}</span> : <span className="text-zinc-500">Tip: manual cleanup is normal after autofill.</span>}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <input className="input" name="contactName" placeholder="Company contact / recruiter" value={form.contactName} onChange={(e) => setForm({ ...form, contactName: e.target.value })} />
        <input className="input" name="contactRole" placeholder="Contact title / team" value={form.contactRole} onChange={(e) => setForm({ ...form, contactRole: e.target.value })} />
        <input className="input" name="contactEmail" placeholder="Contact email" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} />
        <input className="input" name="contactPhone" placeholder="Contact phone" value={form.contactPhone} onChange={(e) => setForm({ ...form, contactPhone: e.target.value })} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <input className="input" type="date" name="appliedAt" value={form.appliedAt} onChange={(e) => setForm({ ...form, appliedAt: e.target.value })} />
        <input className="input" type="date" name="followUpAt" value={form.followUpAt} onChange={(e) => setForm({ ...form, followUpAt: e.target.value })} />
      </div>

      <textarea className="input" name="interviewPrep" placeholder="Interview prep notes / questions / stories" rows={3} value={form.interviewPrep} onChange={(e) => setForm({ ...form, interviewPrep: e.target.value })} />

      <div className="grid gap-3 sm:grid-cols-2">
        <input className="input" name="company" placeholder="Company" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
        <input className="input" name="role" placeholder="Role" required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
        <input className="input" name="location" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <input className="input" name="salary" placeholder="Pay / salary" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
      </div>

      <div className="grid gap-3">
        <textarea className="input" name="description" rows={4} placeholder="Job description / posting summary" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <textarea className="input" name="responsibilities" rows={4} placeholder="Responsibilities / what you'll do" value={form.responsibilities} onChange={(e) => setForm({ ...form, responsibilities: e.target.value })} />
        <textarea className="input" name="requirements" rows={4} placeholder="Requirements / qualifications" value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} />
      </div>

      <div className="grid gap-3 sm:grid-cols-[180px_1fr]">
        <select className="input" name="stage" value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })}>
          {stages.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <textarea className="input" name="notes" placeholder="Notes, referrals, follow-up plan, salary thoughts" rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
      </div>

      <button className="btn btn-primary" type="submit">Save job</button>
    </form>
  );
}
