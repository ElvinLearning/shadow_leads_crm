"use client";

import { useState } from "react";
import { createJob } from "@/actions/tracker";

type JobFormState = {
  company: string;
  role: string;
  location: string;
  salary: string;
  link: string;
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

  async function autofill() {
    if (!form.link) {
      setMsg("Paste a job URL first.");
      return;
    }

    setLoading(true);
    setMsg("Autofilling...");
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
      setMsg("Autofill complete. Review and save.");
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
      className="glass space-y-3 p-5"
    >
      <h1 className="text-lg font-semibold">Add Job Application</h1>

      <div className="flex gap-2">
        <input
          className="input"
          name="link"
          placeholder="Job URL"
          value={form.link}
          onChange={(e) => setForm({ ...form, link: e.target.value })}
        />
        <button type="button" className="btn" onClick={autofill} disabled={loading}>
          {loading ? "..." : "Autofill"}
        </button>
      </div>

      <input className="input" name="company" placeholder="Company" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
      <input className="input" name="role" placeholder="Role" required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
      <input className="input" name="location" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
      <input className="input" name="salary" placeholder="Pay / salary" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
      <textarea className="input" name="description" rows={3} placeholder="Job description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <textarea className="input" name="responsibilities" rows={3} placeholder="Responsibilities" value={form.responsibilities} onChange={(e) => setForm({ ...form, responsibilities: e.target.value })} />
      <textarea className="input" name="requirements" rows={3} placeholder="Job requirements" value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} />
      <select className="input" name="stage" value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })}>
        {stages.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <textarea className="input" name="notes" placeholder="Notes" rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />

      {msg ? <p className="text-xs text-zinc-400">{msg}</p> : null}
      <button className="btn btn-primary" type="submit">Add Application</button>
    </form>
  );
}
