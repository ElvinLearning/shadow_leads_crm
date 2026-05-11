import Link from "next/link";

const plans = [
  {
    name: "Ad Spark",
    price: "$297/mo",
    note: "Starter",
    items: ["Content Scheduler", "Stats Checker", "1 weekly strategy sync", "Email support"],
  },
  {
    name: "Pro Bundle",
    price: "$497/mo",
    note: "Most Popular",
    items: ["Everything in Ad Spark", "Clip Factory (4 clips/mo)", "Ad Grader", "Priority turnaround"],
  },
  {
    name: "Retainer",
    price: "$797/mo",
    note: "Scale",
    items: ["Everything in Pro Bundle", "Weekly ad + content optimization", "Priority support", "Monthly growth review"],
  },
];

const compareRows = [
  ["Content Scheduler", "✓", "✓", "✓"],
  ["Stats Checker", "✓", "✓", "✓"],
  ["Clip Factory", "—", "4/mo", "8/mo"],
  ["Ad Grader", "—", "✓", "✓"],
  ["Support", "Email", "Priority", "Priority + Review"],
];

export default function PricingPage() {
  return (
    <main className="min-h-screen px-6 py-12 text-zinc-100">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 rounded-2xl border border-amber-200/20 bg-gradient-to-br from-[#22170f] via-[#14141a] to-[#101a26] p-8">
          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-amber-200"><span className="inline-block h-2 w-2 rounded-full bg-amber-400" /> Service Packages · Pricing Proposal</p>
          <h1 className="mt-3 text-4xl font-semibold md:text-5xl">Choose your growth package</h1>
          <p className="mt-2 max-w-3xl text-zinc-300">Built for brands that need elite execution, clean communication, and measurable social growth.</p>
        </div>

        <div className="mb-8 rounded-2xl border border-red-300/20 bg-red-500/8 p-5">
          <p className="text-sm text-zinc-200"><span className="font-semibold text-red-300">The ghosting problem:</span> most teams pay for activity, not outcomes. These packages are structured around conversion systems and accountability.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((p, i) => (
            <div key={p.name} className={`rounded-2xl border p-6 ${i === 1 ? "border-amber-300/60 bg-amber-500/10" : "border-white/10 bg-white/[0.04]"}`}>
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">{p.note}</p>
              <h3 className="mt-2 text-2xl font-semibold">{p.name}</h3>
              <p className="mt-1 font-semibold text-amber-200">{p.price}</p>
              <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                {p.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <div className="mt-6">
                <Link href="/website-builder" className="btn btn-primary inline-block w-full text-center">Continue to Consultation</Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-zinc-400">Feature Comparison</p>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-zinc-300">
                <th className="py-2 text-left">Feature</th>
                <th className="py-2 text-left">Ad Spark</th>
                <th className="py-2 text-left">Pro Bundle</th>
                <th className="py-2 text-left">Retainer</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((r) => (
                <tr key={r[0]} className="border-b border-white/8 last:border-b-0">
                  <td className="py-3 font-medium">{r[0]}</td>
                  <td className="py-3 text-zinc-300">{r[1]}</td>
                  <td className="py-3 text-zinc-300">{r[2]}</td>
                  <td className="py-3 text-zinc-300">{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
