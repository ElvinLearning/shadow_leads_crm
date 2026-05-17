import DashboardShell from "@/components/dashboard/shell";

const immediateTodos = [
  "Upload Caption + CTA Bank thumbnail to Etsy",
  "Fix $9.99 Chair Fill Kit description (remove missing file claims)",
  "Fix Back to School grammar in templates",
  "Change 'Confident Looks' to 'Confident Cuts' in Young Kings template",
  "Update Same-Day caption: 'We have openings today. Slots are filling fast. Lock in your spot now.'",
  "Post behind-the-brand carousel tonight (6-8pm)",
  "Post intro in 5 Facebook groups today",
  "DM every ✂️ comment within 5 minutes",
  "Reply to every Instagram comment within 1 hour",
  "Raise prices only after first 5 reviews",
];

const products = [
  { name: "Caption + CTA Bank", price: "$5.99", status: "Live · needs thumbnail", includes: "Caption PDF, CTA PDF, License PDF" },
  { name: "Chair Fill Kit", price: "$9.99", status: "Live · description fix needed", includes: "Start Here PDF, Template Links PDF, License PDF" },
  { name: "Chair Fill Kit Extended", price: "$14.99", status: "Flagship · strongest listing", includes: "12 templates + caption/hashtag/CTA assets" },
];

export default function CozyDigitalToolsPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="rounded-2xl border border-orange-300/20 bg-gradient-to-br from-orange-900/30 via-zinc-900 to-amber-900/20 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-orange-200/80">Cozy Digital Sub-Business</p>
          <h1 className="mt-2 text-2xl font-semibold">Cozy Digital Tools</h1>
          <p className="mt-2 max-w-3xl text-sm text-zinc-200">Digital Tools Built to Book. Day 3: zero sales, zero reviews, active execution.</p>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <Stat title="Stage" value="Day 3" sub="Fresh launch" />
          <Stat title="Immediate Target" value="First Sale" sub="Then first 5 reviews" />
          <Stat title="Ad Status" value="No paid ads yet" sub="Start at 5+ reviews ($5/day x 7)" />
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          {products.map((p) => (
            <div key={p.name} className="glass p-5">
              <p className="text-xs uppercase tracking-wide text-amber-300">{p.price}</p>
              <h2 className="mt-1 text-lg font-semibold">{p.name}</h2>
              <p className="mt-1 text-sm text-zinc-300">{p.status}</p>
              <p className="mt-3 text-xs text-zinc-400">Includes: {p.includes}</p>
            </div>
          ))}
        </section>

        <section className="glass p-5">
          <h2 className="text-lg font-semibold">Immediate To-Do (Execution Queue)</h2>
          <div className="mt-3 grid gap-2">
            {immediateTodos.map((t) => (
              <label key={t} className="flex items-start gap-2 rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-sm text-zinc-200">
                <input type="checkbox" className="mt-0.5" />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function Stat({ title, value, sub }: { title: string; value: string; sub: string }) {
  return (
    <div className="glass p-5">
      <p className="stat-title">{title}</p>
      <p className="stat-value mt-2">{value}</p>
      <p className="mt-2 text-xs text-zinc-400">{sub}</p>
    </div>
  );
}
