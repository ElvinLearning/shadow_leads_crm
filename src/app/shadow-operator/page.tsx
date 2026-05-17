import DashboardShell from "@/components/dashboard/shell";

const mediaTools = [
  { tool: "Claude", cost: "$20/month" },
  { tool: "Google AI Studio", cost: "TBD" },
  { tool: "Canva", cost: "$18/month" },
  { tool: "HubSpot CRM", cost: "Free start" },
  { tool: "Zapier", cost: "$19.99+/month" },
  { tool: "Stripe", cost: "Usage-based" },
];

const kpis = [
  "Outreach: 125–250/wk",
  "Warm replies: >10%",
  "Cold replies: >3%",
  "Booked calls: 3–5+/wk",
  "Qualified close rate: >25%",
  "Time to first win: ≤10 business days",
  "Hours/client: ≤5/wk",
  "Sprint → Retainer: >50%",
];

export default function ShadowOperatorPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="rounded-2xl border border-purple-300/20 bg-gradient-to-br from-purple-900/30 via-zinc-900 to-indigo-900/20 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-purple-200/80">Shadow Operating</p>
          <h1 className="mt-2 text-3xl font-semibold">Shadow Operator Control</h1>
          <p className="mt-2 max-w-3xl text-sm text-zinc-200">2-week productized revenue sprint model with multi-niche guardrails and strict kill/pivot/scale rules.</p>
        </section>

        <section className="glass p-5">
          <h2 className="text-lg font-semibold">Core Model</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-black/20 p-4"><p className="text-sm font-semibold">Core Offer</p><p className="mt-1 text-sm text-zinc-300">2-Week Revenue Systems Sprint<br/>$2,500–$6,000 upfront</p></div>
            <div className="rounded-xl border border-white/10 bg-black/20 p-4"><p className="text-sm font-semibold">Retainer</p><p className="mt-1 text-sm text-zinc-300">Shadow Operator Retainer (60–90 days)<br/>$1,500–$4,000/mo</p></div>
            <div className="rounded-xl border border-white/10 bg-black/20 p-4"><p className="text-sm font-semibold">Upside (Phase 2)</p><p className="mt-1 text-sm text-zinc-300">5%–10% attributable lift, capped, only after clean baseline tracking</p></div>
          </div>
        </section>

        <section className="glass p-5">
          <h2 className="text-lg font-semibold">Niche Guardrails</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-300">
            <li>Run max 3 niches at once</li>
            <li>Same core problem across all niches</li>
            <li>Same sprint SOP across all niches</li>
            <li>Cut lowest-performing niche every 2 weeks</li>
          </ul>
        </section>

        <section className="glass p-5">
          <h2 className="text-lg font-semibold">10-Business-Day Sprint</h2>
          <p className="mt-1 text-sm text-zinc-300">Days 1–10: baseline → audit → messaging → build → QA → launch → optimize → readout → handoff + retainer close.</p>
          <p className="mt-2 rounded-lg border border-emerald-300/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-100">Guarantee: if agreed sprint artifacts are not delivered in 10 business days, continue at no charge until complete.</p>
        </section>

        <section className="glass p-5">
          <h2 className="text-lg font-semibold">KPI Scoreboard</h2>
          <div className="mt-3 grid gap-2 md:grid-cols-2">
            {kpis.map((kpi) => (
              <div key={kpi} className="rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-sm text-zinc-200">{kpi}</div>
            ))}
          </div>
        </section>

        <section className="glass p-5">
          <h2 className="text-lg font-semibold">Tools Stack</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {mediaTools.map((item) => (
              <div key={item.tool} className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm font-semibold text-zinc-100">{item.tool}</p>
                <p className="mt-1 text-sm text-zinc-300">{item.cost}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
