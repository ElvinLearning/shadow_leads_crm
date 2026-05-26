"use client";

import { useState } from "react";

const auditBullets = [
  "Check whether your headline explains what you do, who it is for, and what happens next within 5 seconds.",
  "Look for one obvious above-the-fold CTA on mobile and desktop — not three competing next steps.",
  "Confirm your proof is visible early: reviews, real photos, founder credibility, examples, or a clear trust statement.",
  "Test the path from social/profile click to booking or inquiry. Every extra click is a leak.",
  "Review whether your Google/profile/social links feel current enough for a first-time visitor to trust you.",
];

export default function FreeAuditForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submitAudit(formData: FormData) {
    setStatus("loading");
    setMessage("");

    try {
      const payload = {
        website: String(formData.get("website") || ""),
        email: String(formData.get("email") || ""),
        phone: String(formData.get("phone") || ""),
        business: String(formData.get("business") || ""),
      };

      const res = await fetch("/api/free-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Audit request failed");

      setStatus("success");
      setMessage("Audit request captured. Use the instant checklist below now — then we’ll review your URL for the strongest 5-point cleanup path.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Try again.");
    }
  }

  return (
    <div className="rounded-3xl border border-cyan-300/20 bg-white/[0.04] p-6 shadow-2xl shadow-cyan-950/25 md:p-8">
      <form action={submitAudit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-bold text-white" htmlFor="business">Business name</label>
          <input id="business" name="business" required placeholder="Cozy Cuts Studio" className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-cyan-300/60" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-bold text-white" htmlFor="website">Website or social URL</label>
          <input id="website" name="website" required placeholder="https://yourbusiness.com or Instagram link" className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-cyan-300/60" />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-bold text-white" htmlFor="email">Email to send the audit to</label>
            <input id="email" name="email" type="email" required placeholder="owner@example.com" className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-cyan-300/60" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-bold text-white" htmlFor="phone">Phone number for follow-up</label>
            <input id="phone" name="phone" type="tel" required placeholder="(555) 123-4567" className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-cyan-300/60" />
          </div>
        </div>
        <p className="text-xs leading-relaxed text-zinc-500">We use your phone only for the audit follow-up or consultation reminder — no spam.</p>
        <button type="submit" disabled={status === "loading"} className="w-full rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-6 py-4 text-sm font-black text-white shadow-xl shadow-cyan-900/25 transition-all hover:from-cyan-400 hover:via-blue-500 hover:to-fuchsia-500 disabled:cursor-not-allowed disabled:opacity-60">
          {status === "loading" ? "Capturing audit request..." : "Get My Free First-Impression Audit"}
        </button>
      </form>

      {message && (
        <div className={`mt-5 rounded-2xl border p-4 text-sm leading-relaxed ${status === "error" ? "border-red-400/30 bg-red-500/10 text-red-100" : "border-emerald-400/30 bg-emerald-500/10 text-emerald-100"}`}>
          {message}
        </div>
      )}

      <div className="mt-6 rounded-2xl border border-amber-300/20 bg-amber-500/[0.08] p-5">
        <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-amber-200">Instant 5-point mini audit</p>
        <ul className="space-y-3">
          {auditBullets.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-zinc-200">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <a href="/downloads/cozy-first-impression-audit-template.pdf" className="mt-5 inline-flex rounded-lg border border-amber-300/30 bg-black/20 px-4 py-2 text-sm font-bold text-amber-100 transition-colors hover:bg-black/35" download>
          Download the 1-page PDF template
        </a>
      </div>
    </div>
  );
}
