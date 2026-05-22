import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | Cozy Digital",
  description: "Cozy Digital packages for websites, content systems, and lead-path cleanup.",
};

const plans = [
  {
    badge: "STARTER",
    name: "Social Ignite",
    price: "$297/mo",
    tagline: "Built for brands ready to show up consistently and start converting.",
    items: [
      "Done-for-you content calendar",
      "Platform-specific posting strategy",
      "Weekly performance review",
      "Email support",
    ],
    highlight: false,
  },
  {
    badge: "RECOMMENDED",
    name: "Growth Partner",
    price: "$497/mo",
    tagline: "For brands serious about turning social into a real lead channel.",
    items: [
      "Everything in Social Ignite",
      "4 branded video clips per month",
      "Ad creative grading + optimization",
      "Priority turnaround & support",
    ],
    highlight: true,
  },
  {
    badge: "FULL SCALE",
    name: "Elite Retainer",
    price: "$797/mo",
    tagline: "Done-with-you growth system. We run the strategy, you run the business.",
    items: [
      "Everything in Growth Partner",
      "8 branded video clips per month",
      "Weekly ad + content optimization",
      "Monthly growth strategy review",
    ],
    highlight: false,
  },
];

const compareRows: [string, string, string, string][] = [
  ["Content Calendar", "✓", "✓", "✓"],
  ["Posting Strategy", "✓", "✓", "✓"],
  ["Branded Video Clips", "—", "4/mo", "8/mo"],
  ["Ad Grading + Optimization", "—", "✓", "✓"],
  ["Weekly Performance Review", "✓", "✓", "✓"],
  ["Monthly Growth Review", "—", "—", "✓"],
  ["Support", "Email", "Priority", "Priority + Review"],
];

export default function PricingPage() {
  return (
    <main className="min-h-screen px-6 py-12 text-zinc-100">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-400">Packages</p>
          <h1 className="text-4xl font-bold md:text-5xl">Pick your growth level</h1>
          <p className="mx-auto mt-3 max-w-xl text-zinc-400">
            Simple packages. No fluff. Built around what actually moves the needle for local service brands.
          </p>
        </div>

        {/* Plans */}
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-2xl border p-6 ${
                p.highlight
                  ? "border-amber-400/50 bg-gradient-to-b from-amber-500/10 to-amber-500/[0.04] shadow-lg shadow-amber-500/10"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-amber-400/50 bg-amber-500 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">
                  Recommended
                </div>
              )}
              <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">{p.badge}</p>
              <h3 className="mt-1.5 text-xl font-bold text-white">{p.name}</h3>
              <p className="mt-0.5 text-2xl font-bold text-amber-300">{p.price}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{p.tagline}</p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-zinc-300">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link
                  href="/cozy-booking"
                  className={`block w-full rounded-xl py-3 text-center text-sm font-semibold transition-all ${
                    p.highlight
                      ? "bg-amber-500 text-black hover:bg-amber-400"
                      : "border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10"
                  }`}
                >
                  Book a Free Audit
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-400">Feature Comparison</p>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-zinc-300">
                <th className="py-2 text-left font-medium text-zinc-400">Feature</th>
                <th className="py-2 text-left font-medium">Social Ignite</th>
                <th className="py-2 text-left font-medium text-amber-300">Growth Partner</th>
                <th className="py-2 text-left font-medium">Elite Retainer</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((r) => (
                <tr key={r[0]} className="border-b border-white/8 last:border-b-0">
                  <td className="py-3 text-zinc-400">{r[0]}</td>
                  <td className="py-3 text-zinc-300">{r[1]}</td>
                  <td className="py-3 text-zinc-300">{r[2]}</td>
                  <td className="py-3 text-zinc-300">{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 rounded-2xl border border-amber-400/20 bg-amber-500/8 p-8 text-center">
          <h2 className="text-2xl font-bold">Not sure which package fits?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
            Book a free 30-minute growth audit. We&apos;ll review your current presence and recommend the right starting point.
          </p>
          <Link
            href="/cozy-booking"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-sm font-semibold text-black shadow-lg shadow-amber-500/25 transition-all hover:bg-amber-400"
          >
            Book a Free Growth Audit
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

      </div>
    </main>
  );
}
