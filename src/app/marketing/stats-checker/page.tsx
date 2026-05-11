import Link from "next/link";

const metrics = [
  "Reach vs qualified leads",
  "Profile clicks to booking rate",
  "Ad spend efficiency by creative",
  "Weekly conversion trend",
];

export default function StatsCheckerPage() {
  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-black/25 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Unique Mechanism</p>
        <h1 className="mt-2 text-3xl font-semibold">Stats Checker</h1>
        <p className="mt-2 text-zinc-300">Track the metrics that matter for social-driven growth and sales outcomes.</p>
        <ul className="mt-4 list-disc pl-6 text-zinc-200">
          {metrics.map((m) => <li key={m}>{m}</li>)}
        </ul>
        <div className="mt-5 flex gap-2">
          <Link className="btn btn-primary" href="/command-center">Open Command Center Data</Link>
          <Link className="btn" href="/portal">Back to Portal</Link>
        </div>
      </div>
    </main>
  );
}
