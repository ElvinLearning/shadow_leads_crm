import Link from "next/link";

const plans = [
  {
    name: "Ad Spark",
    price: "$297/mo",
    note: "Starter",
    items: [
      "Content Scheduler",
      "Stats Checker",
      "1 weekly strategy sync",
      "Email support",
    ],
  },
  {
    name: "Pro Bundle",
    price: "$497/mo",
    note: "Most Popular",
    items: [
      "Everything in Ad Spark",
      "Clip Factory (4 clips/mo)",
      "Ad Grader",
      "Priority turnaround",
    ],
  },
  {
    name: "Retainer",
    price: "$797/mo",
    note: "Scale",
    items: [
      "Everything in Pro Bundle",
      "Weekly ad + content optimization",
      "Priority support",
      "Monthly growth review",
    ],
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
    <main className="min-h-screen bg-[#1f1f1e] text-zinc-100 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-300 flex items-center gap-2"><span className="inline-block h-2 w-2 rounded-full bg-amber-500"/>Service Packages · Pricing Proposal</p>
          <h1 className="mt-3 text-4xl font-semibold">Choose your growth package</h1>
          <p className="mt-2 text-zinc-400">Three done-for-you social growth packages built for leads, booked calls, and sales momentum.</p>
        </div>

        <div className="mb-8 rounded-2xl border border-[#454541] bg-[#2b2b2a] p-5">
          <p className="text-sm text-zinc-300"><span className="text-red-400 font-semibold">The ghosting problem:</span> most brands pay for activity, not outcomes. These packages are structured around conversion systems, not random posting.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((p, i) => (
            <div key={p.name} className={`rounded-2xl border p-5 ${i===1 ? "border-amber-400/60 bg-[#30302f]" : "border-[#454541] bg-[#2b2b2a]"}`}>
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">{p.note}</p>
              <h3 className="mt-2 text-2xl font-semibold">{p.name}</h3>
              <p className="mt-1 text-amber-200 font-semibold">{p.price}</p>
              <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                {p.items.map((item) => <li key={item}>• {item}</li>)}
              </ul>
              <div className="mt-5">
                <Link href="/website-builder" className="btn btn-primary w-full text-center inline-block">Continue to Consultation</Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#454541] bg-[#2b2b2a] p-5 overflow-x-auto">
          <p className="text-xs uppercase tracking-[0.18em] text-zinc-400 mb-3">Feature Comparison</p>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-zinc-400 border-b border-[#454541]">
                <th className="text-left py-2">Feature</th>
                <th className="text-left py-2">Ad Spark</th>
                <th className="text-left py-2">Pro Bundle</th>
                <th className="text-left py-2">Retainer</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((r) => (
                <tr key={r[0]} className="border-b border-[#3b3b39] last:border-b-0">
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
