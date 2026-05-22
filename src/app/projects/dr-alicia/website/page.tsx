import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dr. Alicia Website Hub | Cozy Digital",
  description:
    "Preview of the Dr. Alicia unified wellness website hub for therapy, coaching, products, retreats, and appointments.",
};

const platforms = [
  {
    title: "Therapy intake",
    body: "HelloAlma stays connected for provider discovery and intake while the hub gives visitors one clear starting point.",
    cta: "Book Therapy",
    href: "https://secure.helloalma.com/providers/alicia-watkins/?lt=NDAuNjMzMTI0OTAwMDAwMDAwMDAwMDA%3D&lg=LTg5LjM5ODUyODMwMDAwMDAwMDAwMDAw&ct=SWxsaW5vaXMlMkMlMjBVU0E%3D&st=SUw%3D&footer=true",
  },
  {
    title: "Courses + coaching",
    body: "The Teachable catalog is positioned as part of the same wellness ecosystem instead of a separate destination.",
    cta: "Browse Courses",
    href: "https://coachingwithdralicia.teachable.com/",
  },
  {
    title: "Retreat offer",
    body: "The Costa Rica retreat gets a clean feature section and direct route to the active reservation page.",
    cta: "Reserve Retreat",
    href: "https://escapewithdralicia.lovable.app/",
  },
];

const roadmap = [
  "Unify the website hub and route visitors by intent",
  "Connect scheduling to one calendar workflow",
  "Clean payment paths across coaching, products, and retreats",
  "Add content and campaign systems for TikTok, Instagram, and email",
  "Track what converts and improve the highest-value offers",
];

export default function DrAliciaWebsitePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#08050b] text-white">
      <section className="relative border-b border-white/10 px-6 py-16 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(245,158,11,0.20),transparent_30%),radial-gradient(circle_at_85%_10%,rgba(168,85,247,0.18),transparent_28%),radial-gradient(circle_at_50%_100%,rgba(34,211,238,0.14),transparent_35%)]" />
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link href="/projects?folder=dr-alicia" className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-200 hover:bg-white/10">
              ← Dr. Alicia workspace
            </Link>
            <a href="https://dralicia.vercel.app/" target="_blank" rel="noreferrer" className="rounded-full border border-amber-300/35 bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-100 hover:bg-amber-400/15">
              Open live Vercel site ↗
            </a>
          </div>

          <div className="mt-16 max-w-4xl">
            <p className="mb-5 w-fit rounded-full border border-amber-300/30 bg-amber-500/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-amber-200">
              Dr. Alicia unified wellness hub
            </p>
            <h1 className="text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
              One website to run all of Dr. Alicia&apos;s wellness businesses.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-300">
              A single entrance point for therapy, coaching, products, retreats, and courses — with cleaner routing, easier appointments, and a more organized client journey.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#appointments" className="rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-fuchsia-500 px-6 py-3 text-sm font-black text-black shadow-xl shadow-amber-900/25 hover:brightness-110">
                View appointment paths
              </a>
              <a href="#roadmap" className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-black text-white hover:bg-white/10">
                View roadmap
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">Unified brand navigation</p>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">Connect the existing platforms through one polished hub.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {platforms.map((item) => (
            <article key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20">
              <h3 className="text-2xl font-black">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">{item.body}</p>
              <a href={item.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-xl border border-cyan-300/25 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-100 hover:bg-cyan-400/15">
                {item.cta} →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="appointments" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-16">
        <div className="rounded-3xl border border-amber-300/25 bg-gradient-to-br from-amber-500/10 via-white/[0.04] to-fuchsia-500/10 p-8 md:p-10">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-200">Appointments</p>
          <h2 className="mt-3 text-4xl font-black">Book the right next step without making visitors guess.</h2>
          <p className="mt-4 max-w-3xl text-zinc-300">
            The hub separates therapy intake, coaching consults, products, and retreat inquiries so every visitor lands on the correct path instead of bouncing between unrelated links.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <a href="https://secure.helloalma.com/providers/alicia-watkins/?lt=NDAuNjMzMTI0OTAwMDAwMDAwMDAwMDA%3D&lg=LTg5LjM5ODUyODMwMDAwMDAwMDAwMDAw&ct=SWxsaW5vaXMlMkMlMjBVU0E%3D&st=SUw%3D&footer=true" target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-black/25 p-5 hover:border-amber-300/45">
              <p className="font-black text-white">Therapy appointments</p>
              <p className="mt-2 text-sm text-zinc-400">Routes to HelloAlma for active provider booking.</p>
            </a>
            <a href="mailto:yasmeen@coachingwithdralicia.com" className="rounded-2xl border border-white/10 bg-black/25 p-5 hover:border-amber-300/45">
              <p className="font-black text-white">Coaching / team contact</p>
              <p className="mt-2 text-sm text-zinc-400">Routes inquiries to Yasmeen until the unified calendar is finalized.</p>
            </a>
          </div>
        </div>
      </section>

      <section id="roadmap" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-24">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-fuchsia-200">5-phase implementation roadmap</p>
            <h2 className="mt-3 text-4xl font-black">Built for clarity, automation, and growth.</h2>
            <p className="mt-4 text-zinc-300">This is the preview page connected from the Dr. Alicia workspace. The standalone GitHub/Vercel build remains available for direct client review.</p>
          </div>
          <div className="space-y-3">
            {roadmap.map((item, index) => (
              <div key={item} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-fuchsia-500 text-sm font-black text-black">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="pt-1 text-sm font-semibold text-zinc-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
