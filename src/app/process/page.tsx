import type { Metadata } from "next";
import Link from "next/link";

const steps = [
  ["01", "Audit", "We review your website, social presence, offer, proof, and booking path like a first-time customer."],
  ["02", "Prioritize", "We separate nice-to-have design tweaks from the handful of changes most likely to improve trust and action."],
  ["03", "Build", "We tighten pages, content, CTAs, and follow-up pieces so the system feels easier to choose."],
  ["04", "Measure", "We watch what visitors and leads respond to, then keep improving the path instead of guessing."],
];

export const metadata: Metadata = {
  title: "Process | Cozy Digital",
  description: "The Cozy Digital process: audit, prioritize, build, and measure the website and content path.",
};

export default function ProcessPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="mb-4 w-fit rounded-full border border-amber-300/30 bg-amber-500/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-amber-200">Process</p>
        <h1 className="max-w-4xl text-5xl font-black leading-[0.98] tracking-tight text-white md:text-7xl">A simple path from first impression to action.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">No vague agency fog. Cozy Digital starts with the visitor journey, finds the friction, and fixes the path one practical step at a time.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {steps.map(([num, title, body]) => (
            <div key={num} className="rounded-3xl border border-white/10 bg-white/[0.035] p-7">
              <p className="text-5xl font-black text-white/10">{num}</p>
              <h2 className="mt-4 text-2xl font-black text-white">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{body}</p>
            </div>
          ))}
        </div>
        <Link href="/free-audit" className="mt-10 inline-flex rounded-xl bg-amber-500 px-7 py-4 text-sm font-black text-black shadow-xl shadow-amber-800/30 transition-all hover:bg-amber-400">Get the Free Audit</Link>
      </section>
    </main>
  );
}
