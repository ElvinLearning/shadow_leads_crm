"use client";

import { useEffect, useMemo, useState } from "react";

type StepField =
  | { id: string; label: string; type: "text" | "number" | "textarea"; placeholder?: string }
  | { id: string; label: string; type: "select"; options: string[] }
  | { id: string; label: string; type: "pills"; options: string[] }
  | { id: string; label: string; type: "priority" };

type Step = { badge: string; q: string; hint: string; fields: StepField[] };

type Lead = Record<string, string> & { id: string; date: string };

const STEPS: Step[] = [
  {
    badge: "Step 1 of 5 — The target",
    q: "Who are you scouting?",
    hint: "Name the business or niche you're looking into.",
    fields: [
      { id: "biz_name", label: "Business or niche name", type: "text", placeholder: "e.g. Clean Sweep Cleaning Co. or lash techs" },
      {
        id: "niche",
        label: "Trade / category",
        type: "select",
        options: ["Digital product", "Lash tech / esthetics", "Cleaning services", "Pressure washing", "Food truck", "Real estate", "Personal trainer", "Barber / hair", "Mobile detailing", "Med spa", "Photography", "Other"],
      },
    ],
  },
  {
    badge: "Step 2 of 5 — Where you found them",
    q: "How did you spot this lead?",
    hint: "Pick every platform where you found signal.",
    fields: [{ id: "platforms", label: "Platforms", type: "pills", options: ["Facebook Group", "Reddit", "Etsy", "TikTok", "YouTube", "Instagram", "Google Maps / Yelp", "Referral", "In person"] }],
  },
  {
    badge: "Step 3 of 5 — Signal strength",
    q: "How strong is the opportunity?",
    hint: "Fill what you found. Leave blank what you haven't checked.",
    fields: [
      { id: "etsy_sales", label: "Etsy sales", type: "number", placeholder: "e.g. 340" },
      { id: "community_size", label: "Community size", type: "text", placeholder: "e.g. 8,200 FB group members" },
      { id: "pain_points", label: "Pain points you spotted", type: "textarea", placeholder: "e.g. no-shows, pricing confusion, weak content" },
    ],
  },
  {
    badge: "Step 4 of 5 — Contact intel",
    q: "How do you reach them?",
    hint: "Drop their handle or contact info so you can find them later.",
    fields: [
      { id: "contact", label: "Instagram / Facebook / Email", type: "text", placeholder: "@handle or URL" },
      { id: "location", label: "Location", type: "text", placeholder: "e.g. Chicago IL" },
    ],
  },
  {
    badge: "Step 5 of 5 — Your gut read",
    q: "What's your take on this lead?",
    hint: "Be honest — this is for your internal scoring.",
    fields: [
      { id: "priority", label: "Lead priority", type: "priority" },
      { id: "notes", label: "Notes", type: "textarea", placeholder: "e.g. Great engagement, DM this week" },
    ],
  },
];

const STORE_KEY = "shadow_leads";

export default function ShadowLeadScout() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [leads, setLeads] = useState<Lead[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(STORE_KEY);
      return raw ? (JSON.parse(raw) as Lead[]) : [];
    } catch {
      return [];
    }
  });
  const [scoutInput, setScoutInput] = useState("");
  const [scoutNote, setScoutNote] = useState("Drop a URL/handle to prefill the lead form.");
  const [draggingLeadId, setDraggingLeadId] = useState("");

  async function syncLeadToSpreadsheet(lead: Lead, idx: number) {
    try {
      const res = await fetch("/api/cozy-leads/scout-intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!res.ok) {
        setScoutNote("Sync failed. Lead kept in Logged leads.");
        return;
      }

      setLeads((p) => p.filter((_, i) => i !== idx));
      setScoutNote("Synced to spreadsheet and removed from Logged leads.");
    } catch {
      setScoutNote("Sync failed. Lead kept in Logged leads.");
    }
  }

  useEffect(() => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(leads)); } catch {}
  }, [leads]);

  useEffect(() => {
    const zone = document.getElementById("spreadsheet-dropzone");
    const badge = document.getElementById("spreadsheet-dropzone-badge");
    if (!zone) return;

    const onDragOver: EventListener = (event) => {
      const e = event as DragEvent;
      e.preventDefault();
      zone.classList.add("ring-2", "ring-indigo-400/60", "border-indigo-300/40");
      if (badge) badge.textContent = "Drop lead here to sync → spreadsheet";
    };

    const onDragLeave: EventListener = () => {
      zone.classList.remove("ring-2", "ring-indigo-400/60", "border-indigo-300/40");
      if (badge) badge.textContent = "Tap to collapse";
    };

    const onDrop: EventListener = (event) => {
      const e = event as DragEvent;
      e.preventDefault();
      zone.classList.remove("ring-2", "ring-indigo-400/60", "border-indigo-300/40");
      if (badge) badge.textContent = "Tap to collapse";

      const raw = e.dataTransfer?.getData("application/x-shadow-lead");
      if (!raw) return;

      try {
        const payload = JSON.parse(raw) as { lead: Lead; idx: number };
        void syncLeadToSpreadsheet(payload.lead, payload.idx);
      } catch {
        setScoutNote("Drop failed. Try again.");
      }
    };

    zone.addEventListener("dragover", onDragOver);
    zone.addEventListener("dragleave", onDragLeave);
    zone.addEventListener("drop", onDrop);

    return () => {
      zone.removeEventListener("dragover", onDragOver);
      zone.removeEventListener("dragleave", onDragLeave);
      zone.removeEventListener("drop", onDrop);
    };
  }, [leads]);

  const current = STEPS[step];
  const countText = `${leads.length} lead${leads.length === 1 ? "" : "s"} logged`;

  const progress = useMemo(() => STEPS.map((_, i) => (i < step ? "done" : i === step ? "active" : "todo")), [step]);

  function setField(id: string, value: string) {
    setFormData((p) => ({ ...p, [id]: value }));
  }

  function togglePill(id: string, val: string) {
    const existing = (formData[id] || "").split(", ").filter(Boolean);
    const next = existing.includes(val) ? existing.filter((v) => v !== val) : [...existing, val];
    setField(id, next.join(", "));
  }

  function runQuickScout() {
    const raw = scoutInput.trim();
    if (!raw) return;

    const input = raw.toLowerCase();
    let platform = "Manual";
    const niche = formData.niche || "Digital product";

    if (input.includes("etsy")) platform = "Etsy";
    else if (input.includes("tiktok") || raw.startsWith("@")) platform = "TikTok";
    else if (input.includes("instagram")) platform = "Instagram";
    else if (input.includes("youtube")) platform = "YouTube";
    else if (input.includes("reddit")) platform = "Reddit";
    else if (input.includes("facebook")) platform = "Facebook Group";
    else if (input.includes("yelp") || input.includes("maps.google")) platform = "Google Maps / Yelp";

    const guessedName = raw
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .split("/")[0]
      .replace(/\.myshopify\.com$/, "")
      .replace(/\..*$/, "")
      .replace(/[-_]/g, " ")
      .trim();

    setFormData((p) => ({
      ...p,
      biz_name: p.biz_name || guessedName || p.biz_name || "",
      niche,
      platforms: p.platforms ? `${p.platforms}, ${platform}` : platform,
      contact: p.contact || raw,
      notes: p.notes
        ? `${p.notes}\nQuick scout source: ${raw}`
        : `Quick scout source: ${raw}`,
    }));

    setScoutNote(`Prefilled from ${platform}. Review + continue through the steps.`);
    if (step < 1) setStep(1);
  }

  async function submitLead() {
    const lead: Lead = { ...formData, id: String(Date.now()), date: new Date().toLocaleDateString() };
    setLeads((p) => [lead, ...p]);
    setScoutNote("Lead logged. Drag it into Spreadsheet to sync + remove.");
    setFormData({});
    setStep(0);
    setScoutInput("");
  }

  function exportCSV() {
    if (!leads.length) return;
    const headers = ["Business/Niche", "Trade", "Platforms", "Etsy Sales", "Community Size", "Pain Points", "Contact", "Location", "Priority", "Notes", "Date"];
    const rows = leads.map((l) => [l.biz_name || "", l.niche || "", l.platforms || "", l.etsy_sales || "", l.community_size || "", l.pain_points || "", l.contact || "", l.location || "", l.priority || "", l.notes || "", l.date || ""].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shadow_operating_leads.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  function buildLeadContext(lead: Lead) {
    return [
      `Business: ${lead.biz_name || "Unknown"}`,
      `Niche: ${lead.niche || "Unknown"}`,
      `Platforms: ${lead.platforms || "Unknown"}`,
      `Contact: ${lead.contact || "Unknown"}`,
      `Location: ${lead.location || "Unknown"}`,
      `Pain points: ${lead.pain_points || "Unknown"}`,
      `Community size: ${lead.community_size || "Unknown"}`,
      `Notes: ${lead.notes || "None"}`,
    ].join("\n");
  }

  async function copySkillPrompt(lead: Lead, type: "cold-call" | "email") {
    const skillName = "cold-outreach";
    const requestedOutput = type === "cold-call"
      ? "Generate a personalized cold call script (under 45 seconds read-aloud)."
      : "Generate a personalized first-contact cold email (under 150 words).";

    const prompt = [
      `Use the ${skillName} skill.`,
      requestedOutput,
      "Do not use generic niche template language. Personalize to this exact lead.",
      "Lead profile:",
      buildLeadContext(lead),
    ].join("\n\n");

    try {
      await navigator.clipboard.writeText(prompt);
      setScoutNote(`${type === "cold-call" ? "Cold call" : "Email"} prompt copied for ${lead.biz_name || "lead"}. Paste into Claude.`);
    } catch {
      setScoutNote("Could not copy prompt. Clipboard permission blocked.");
    }
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-black/30 p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs uppercase tracking-[0.12em] text-zinc-400">Lead Scout</span>
        <span className="rounded-full border border-white/10 bg-zinc-900 px-3 py-1 text-xs text-zinc-300">{countText}</span>
      </div>

      <div className="mb-4 rounded-xl border border-indigo-300/20 bg-indigo-500/5 p-3">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            className="input"
            value={scoutInput}
            onChange={(e) => setScoutInput(e.target.value)}
            placeholder="etsy.com/shop/... or @handle or business URL"
          />
          <button type="button" className="btn btn-primary whitespace-nowrap" onClick={runQuickScout}>
            Scout URL
          </button>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className="rounded-full border border-white/15 px-2 py-1 text-[11px] text-zinc-300 hover:bg-white/5" onClick={() => setScoutInput("https://akmarlowe.com")}>AKMarlowe URL</button>
          <button type="button" className="rounded-full border border-white/15 px-2 py-1 text-[11px] text-zinc-300 hover:bg-white/5" onClick={() => setScoutInput("https://www.instagram.com/cozydig1tal")}>Cozydig1tal IG</button>
        </div>
        <p className="mt-2 text-xs text-zinc-400">{scoutNote}</p>
      </div>

      <div className="mb-4 flex gap-1">
        {progress.map((p, i) => (
          <div key={i} className={`h-1 flex-1 rounded ${p === "active" ? "bg-zinc-100" : p === "done" ? "bg-zinc-500" : "bg-zinc-800"}`} />
        ))}
      </div>

      <div className="rounded-xl border border-white/10 bg-zinc-900/40 p-4">
        <p className="text-[10px] uppercase tracking-[0.1em] text-zinc-500">{current.badge}</p>
        <p className="mt-1 text-xl font-semibold">{current.q}</p>
        <p className="mt-1 text-xs text-zinc-400">{current.hint}</p>

        <div className="mt-4 space-y-3">
          {current.fields.map((f) => (
            <div key={f.id}>
              <label className="mb-1 block text-[11px] uppercase tracking-[0.08em] text-zinc-400">{f.label}</label>
              {f.type === "text" || f.type === "number" ? (
                <input className="input" type={f.type} placeholder={f.placeholder || ""} value={formData[f.id] || ""} onChange={(e) => setField(f.id, e.target.value)} />
              ) : f.type === "textarea" ? (
                <textarea className="input" rows={3} placeholder={f.placeholder || ""} value={formData[f.id] || ""} onChange={(e) => setField(f.id, e.target.value)} />
              ) : f.type === "select" ? (
                <select className="input" value={formData[f.id] || f.options[0]} onChange={(e) => setField(f.id, e.target.value)}>
                  {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : f.type === "pills" ? (
                <div className="flex flex-wrap gap-2">
                  {f.options.map((o) => {
                    const sel = (formData[f.id] || "").split(", ").includes(o);
                    return <button key={o} type="button" onClick={() => togglePill(f.id, o)} className={`rounded-full border px-3 py-1 text-xs ${sel ? "border-zinc-100 bg-zinc-100 text-zinc-900" : "border-zinc-600 text-zinc-300"}`}>{o}</button>;
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ["high", "🔺", "border-rose-400 bg-rose-500/10"],
                    ["medium", "🟡", "border-amber-400 bg-amber-500/10"],
                    ["low", "🔹", "border-sky-400 bg-sky-500/10"],
                  ].map(([v, emoji, cls]) => {
                    const sel = formData[f.id] === v;
                    return <button type="button" key={v} onClick={() => setField(f.id, v)} className={`rounded-lg border p-2 text-center text-xs ${sel ? cls : "border-zinc-700"}`}><div>{emoji}</div><div className="capitalize">{v}</div></button>;
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <button type="button" className="btn" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>Back</button>
          {step < STEPS.length - 1 ? (
            <button type="button" className="btn btn-primary flex-1" onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}>Next</button>
          ) : (
            <button type="button" className="btn btn-primary flex-1" onClick={submitLead}>Log this lead</button>
          )}
        </div>
      </div>

      <div className="my-5 border-t border-white/10" />

      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold">Logged leads</span>
        <button type="button" className="btn" onClick={exportCSV}>Export CSV</button>
      </div>

      <div className="space-y-2">
        {!leads.length ? (
          <div className="rounded-lg border border-dashed border-white/20 p-5 text-center text-xs text-zinc-400">No leads yet — fill out the form above.</div>
        ) : (
          leads.map((l, i) => (
            <div
              key={l.id}
              draggable
              onDragStart={(e) => {
                setDraggingLeadId(l.id);
                e.dataTransfer.setData("application/x-shadow-lead", JSON.stringify({ lead: l, idx: i }));
                e.dataTransfer.effectAllowed = "move";
              }}
              onDragEnd={() => setDraggingLeadId("")}
              className={`grid grid-cols-[1fr_auto] gap-2 rounded-lg border p-3 transition-all ${draggingLeadId === l.id ? "border-indigo-300/40 bg-indigo-500/10" : "border-white/10 bg-zinc-900/50"}`}
            >
              <div>
                <p className="text-sm font-semibold">{l.biz_name || "Unnamed lead"}</p>
                <p className="text-xs text-zinc-400">{[l.niche, l.platforms, l.location].filter(Boolean).join(" · ")}</p>
                <p className="mt-1 text-[11px] text-indigo-300">Drag this card into Spreadsheet to sync</p>
              </div>
              <div className="text-right text-xs">
                {l.priority && <p className="mb-1 capitalize text-zinc-300">{l.priority} priority</p>}
                <p className="text-zinc-500">{l.date}</p>
                <div className="mt-1 flex items-center justify-end gap-2">
                  <button className="text-violet-300" onClick={() => copySkillPrompt(l, "cold-call")}>cold call</button>
                  <button className="text-emerald-300" onClick={() => copySkillPrompt(l, "email")}>email</button>
                  <button className="text-cyan-300" onClick={() => syncLeadToSpreadsheet(l, i)}>send</button>
                  <button className="text-rose-300" onClick={() => setLeads((p) => p.filter((_, idx) => idx !== i))}>remove</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
