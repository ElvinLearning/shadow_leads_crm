import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Cozy Digital",
  description: "About Cozy Digital, a founder-led studio for websites, content systems, and lead paths for service brands.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative mx-auto grid max-w-6xl gap-10 px-6 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="mb-4 w-fit rounded-full border border-cyan-300/30 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-fuchsia-500/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-cyan-200">About Cozy Digital</p>
          <h1 className="text-5xl font-black leading-[0.98] tracking-tight text-white md:text-7xl">Built for businesses that need the internet to feel less messy.</h1>
          <p className="mt-6 text-lg leading-relaxed text-zinc-300">Cozy Digital is a founder-led growth studio focused on practical execution: cleaner websites, stronger first impressions, better content rhythms, and simple booking paths.</p>
          <Link href="/cozy-booking" className="mt-8 inline-flex rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-7 py-4 text-sm font-black text-white shadow-xl shadow-cyan-900/25 transition-all hover:from-cyan-400 hover:via-blue-500 hover:to-fuchsia-500">Schedule a Call</Link>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-black/25">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-300/30 bg-gradient-to-br from-cyan-500/15 via-blue-500/10 to-fuchsia-500/15 text-3xl font-black text-cyan-100">K</div>
            <div>
              <p className="text-xl font-black text-white">Founded by Kayson and Quincy</p>
              <p className="mt-1 text-sm text-zinc-400">Hands-on website, content, and booking-flow cleanup for local service brands and digital offers.</p>
            </div>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
            <p>Cozy Digital is intentionally practical. The goal is not to bury small businesses in jargon — it is to make the online path clear enough that a first-time visitor knows what to trust and what to do next.</p>
            <p>That means honest positioning, useful content, real CTAs, and systems that can actually be maintained after launch.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
