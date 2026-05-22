import Image from "next/image";
import Link from "next/link";
import { promises as fs } from "fs";

import { runLeadRefreshOnly } from "@/actions/boss";
import { prisma } from "@/lib/prisma";

const sprintTimeline = [
  { day: "Day 1", focus: "Kickoff + baseline", tasks: ["ICP + niche pick (max 3)", "KPI lock", "Client access checklist"] },
  { day: "Day 2", focus: "Audit", tasks: ["Pipeline leak map", "Offer bottleneck notes", "Fast-win plan"] },
  { day: "Day 3", focus: "Messaging", tasks: ["Core hook", "Follow-up sequence", "CTA + objections"] },
  { day: "Day 4", focus: "Build", tasks: ["CRM pipeline setup", "Automation draft", "Template assets"] },
  { day: "Day 5", focus: "QA + launch", tasks: ["Quality checks", "Wave 1 launch", "Issue log"] },
  { day: "Day 6", focus: "Monitor", tasks: ["Reply handling", "Fix broken steps", "Wave 2 prep"] },
  { day: "Day 7", focus: "Optimization", tasks: ["Copy tweaks", "Segment cleanup", "Speed-to-lead"] },
  { day: "Day 8", focus: "Revenue actions", tasks: ["Reactivation push", "Upsell path", "Recovery flow"] },
  { day: "Day 9", focus: "Readout", tasks: ["Before/after summary", "KPI movement", "Retainer plan"] },
  { day: "Day 10", focus: "Handoff + close", tasks: ["SOP handoff", "Next 60-90 day plan", "Retainer close"] },
];

const contacts = [
  { role: "Founder / Operator", owner: "Kace", channel: "Telegram + Command Center", sla: "Same day" },
  { role: "Client point of contact", owner: "Per client folder", channel: "Email + weekly call", sla: "24 hours" },
  { role: "Implementation support", owner: "Contractor/VA", channel: "Task board", sla: "Next business day" },
];

const buyList = [

  { tool: "Claude", purpose: "Research + scripts + drafts", cost: "$20/mo" },
  { tool: "HubSpot CRM", purpose: "Pipeline + reporting", cost: "Free start" },
  { tool: "Zapier", purpose: "Automation", cost: "$19.99+/mo" },
  { tool: "Stripe", purpose: "Billing + recurring", cost: "Usage-based" },
  { tool: "Canva", purpose: "Client visuals + one-pagers", cost: "$18/mo" },
  { tool: "Calendar stack (Calendly/Acuity)", purpose: "Booking + reminders", cost: "Plan-based" },
];

type FolderItem = { id: string; name: string; path: string };

async function getFolders() {
  try {
    const raw = await fs.readFile("/Users/cozykace/.openclaw/workspace/projects/folders.json", "utf8");
    return JSON.parse(raw) as FolderItem[];
  } catch {
    return [] as FolderItem[];
  }
}

export default async function CozyBossPage() {
  const [leads, contacted, won, folders] = await Promise.all([
    prisma.clientLead.count({ where: { stage: "lead" } }).catch(() => 0),
    prisma.clientLead.count({ where: { stage: "contacted" } }).catch(() => 0),
    prisma.clientLead.count({ where: { stage: "won" } }).catch(() => 0),
    getFolders(),
  ]);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative overflow-hidden border-b border-purple-300/20 bg-gradient-to-br from-purple-900/35 via-zinc-900 to-zinc-950">
        <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #f97316 0, transparent 40%), radial-gradient(circle at 80% 30%, #6366f1 0, transparent 35%)" }} />
        <div className="relative mx-auto max-w-6xl px-6 py-12 text-center">
          <div className="mx-auto flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
            <Image src="/brand/cozy-digital-logo.jpg" alt="Cozy Digital logo" width={44} height={44} className="rounded-xl border border-white/10 bg-white/5" />
            <div className="text-left">
              <p className="text-xs uppercase tracking-[0.2em] text-orange-200/80">Cozy Digital</p>
              <h1 className="text-3xl font-semibold">Shadow Operator Command Center</h1>
            </div>
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-200">Backend execution hub for 2-week revenue sprints, fast wins, and retainer conversion.</p>
          <div className="mt-5 w-full max-w-xl mx-auto">
            <details className="rounded-xl border border-amber-300/20 bg-black/25 p-3 text-left">
              <summary className="cursor-pointer text-xs text-amber-200">Lead scraper (guarded — type RUN LEADS)</summary>
              <form action={runLeadRefreshOnly} className="mt-3 flex flex-col gap-2 sm:flex-row">
                <input name="confirm" className="input" placeholder="Type RUN LEADS" />
                <button className="btn btn-primary whitespace-nowrap" type="submit">Run Lead Scraper</button>
              </form>
            </details>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Link className="btn" href="/cozy-leads">Lead Spreadsheet</Link>
            <Link className="btn" href="/cozy-leads#lead-scout-tool">Lead Scout Tool</Link>
            <Link className="btn" href="/projects">Folders</Link>
            <Link className="btn" href="/shadow-operator">Shadow Operator</Link>
            <Link className="btn" href="/">Public Site</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 py-8 sm:grid-cols-3">
        <Card title="Leads" value={String(leads)} />
        <Card title="Contacted" value={String(contacted)} />
        <Card title="Won" value={String(won)} />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-10 space-y-4">
        <div className="surface-band p-6">
          <h3 className="text-xl font-semibold">Client Folders</h3>
          <p className="mt-1 text-sm text-zinc-300">Quick open your active client workspaces.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {folders.length === 0 ? (
              <span className="text-xs text-zinc-400">No folders yet — create from Leads or Projects.</span>
            ) : (
              folders.map((folder) => (
                <Link key={folder.id} className="btn" href={`/projects?folder=${folder.id}`}>{folder.name}</Link>
              ))
            )}
          </div>
        </div>

        <div className="surface-band p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-orange-200/80">Model</p>
          <h2 className="mt-2 text-2xl font-semibold">2-Week Revenue Systems Sprint</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-3 text-sm">
            <div className="split-panel p-4"><p className="font-semibold">Core Offer</p><p className="mt-1 text-zinc-300">$2,500–$6,000 upfront</p></div>
            <div className="split-panel p-4"><p className="font-semibold">Retainer</p><p className="mt-1 text-zinc-300">60–90 day Shadow Operator retainer</p></div>
            <div className="split-panel p-4"><p className="font-semibold">Guardrails</p><p className="mt-1 text-zinc-300">Max 3 niches, same SOP, cut weakest every 2 weeks</p></div>
          </div>
        </div>

        <div className="surface-band p-6">
          <h3 className="text-xl font-semibold">Sprint Timetable (10 Business Days)</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {sprintTimeline.map((item) => (
              <div key={item.day} className="split-panel p-4">
                <p className="text-xs uppercase tracking-[0.15em] text-zinc-400">{item.day}</p>
                <p className="mt-1 font-semibold text-white">{item.focus}</p>
                <ul className="mt-2 space-y-1 text-sm text-zinc-300">
                  {item.tasks.map((t) => <li key={t}>• {t}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="surface-band p-6">
            <h3 className="text-xl font-semibold">Contact + Scheduling System</h3>
            <div className="mt-3 space-y-2 text-sm">
              {contacts.map((c) => (
                <div key={c.role} className="rounded-lg border border-white/10 px-3 py-2">
                  <p className="font-semibold text-zinc-100">{c.role}</p>
                  <p className="text-zinc-300">Owner: {c.owner}</p>
                  <p className="text-zinc-400">Channel: {c.channel} · SLA: {c.sla}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-zinc-400">Default cadence: Daily async updates + 1 weekly operating call per active client.</p>
          </div>

          <div className="surface-band p-6">
            <h3 className="text-xl font-semibold">Tools To Buy / Activate</h3>
            <div className="mt-3 space-y-2 text-sm">
              {buyList.map((t) => (
                <div key={t.tool} className="rounded-lg border border-white/10 px-3 py-2">
                  <p className="font-semibold text-zinc-100">{t.tool}</p>
                  <p className="text-zinc-300">{t.purpose}</p>
                  <p className="text-zinc-400">Cost: {t.cost}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-zinc-400">Use Claude for ideation, teardown drafts, and outbound copy support before launch pushes.</p>
          </div>
        </div>

        <div className="surface-band p-6">
          <h3 className="text-xl font-semibold">Immediate Backend Checklist</h3>
          <ul className="mt-3 space-y-2 text-sm text-zinc-300">
            <li>• Finalize 3-niche board and assign one core problem across all</li>
            <li>• Standardize sprint intake form + kickoff checklist</li>
            <li>• Add sprint KPI tracker (replies, calls, closes, time-to-win)</li>
            <li>• Create retainer conversion script for Day 9/10 handoff</li>
            <li>• Ensure all client work runs from /projects folder structure only</li>
          </ul>
        </div>
      </section>
    </main>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="split-panel p-5 text-center">
      <p className="text-xs uppercase tracking-wide text-zinc-400">{title}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
    </div>
  );
}
