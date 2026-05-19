import type { Metadata } from "next";
import Link from "next/link";

const services = [
  ["Website cleanup", "Sharpen the homepage, service pages, mobile layout, and CTAs so first-time visitors understand why to trust you."],
  ["Content systems", "Turn random posts into a weekly rhythm of hooks, captions, proof, offers, and follow-up prompts."],
  ["Lead path fixes", "Connect Google, social, landing pages, forms, and booking links so interested people have one obvious next step."],
];

export const metadata: Metadata = {
  title: "Services | Cozy Digital",
  description: "Cozy Digital services for websites, content systems, and lead paths for local service brands and digital offers.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="mb-4 w-fit rounded-full border border-cyan-300/30 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-fuchsia-500/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-cyan-200">Services</p>
        <h1 className="max-w-4xl text-5xl font-black leading-[0.98] tracking-tight text-white md:text-7xl">Sharper sites, cleaner content, and easier booking paths.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">Cozy Digital helps service brands and digital offers fix the parts customers judge first: what they see, what they trust, and how easily they can take action.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {services.map(([title, body]) => (
            <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.035] p-7">
              <h2 className="text-2xl font-black text-white">{title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">{body}</p>
            </div>
          ))}
        </div>
        <Link href="/cozy-booking" className="mt-10 inline-flex rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-7 py-4 text-sm font-black text-white shadow-xl shadow-cyan-900/25 transition-all hover:from-cyan-400 hover:via-blue-500 hover:to-fuchsia-500">Schedule a Call</Link>
      </section>
    </main>
  );
}
