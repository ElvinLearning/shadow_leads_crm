import Link from "next/link";
import Image from "next/image";

const services = [
  {
    title: "Content + Posting Systems",
    body: "Premium calendars, done-for-you post concepts, and platform-specific publishing strategy.",
  },
  {
    title: "Ads + Creative Analysis",
    body: "Creative grading, hook optimization, and campaign refinement built for better conversion quality.",
  },
  {
    title: "Sales-Driven Social Growth",
    body: "Organic + paid social around offers, DMs, and booked calls — not vanity metrics.",
  },
];

const mechanisms = [
  { name: "Content Scheduler", href: "/marketing/content-scheduler" },
  { name: "Stats Checker", href: "/marketing/stats-checker" },
  { name: "Clip Factory (Gemini)", href: "/marketing/clip-factory" },
  { name: "Ad Grader", href: "/marketing/ad-grader" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen text-zinc-100">
      <section className="relative overflow-hidden border-b border-amber-200/20 bg-gradient-to-br from-[#23160f] via-[#15131a] to-[#0f1720]">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 15% 15%, rgba(245, 158, 11, 0.28) 0, transparent 40%), radial-gradient(circle at 85% 20%, rgba(216, 180, 254, 0.18) 0, transparent 40%)" }} />

        <div className="relative mx-auto max-w-6xl px-6 py-20 text-center">
          <div className="absolute right-6 top-6">
            <Link href="/login" className="btn">Client Login</Link>
          </div>

          <div className="mx-auto mb-5 flex w-fit items-center gap-3 rounded-2xl border border-amber-200/25 bg-black/30 px-4 py-3">
            <Image src="/brand/cozy-digital-logo.jpg" alt="Cozy Digital logo" width={44} height={44} className="rounded-xl border border-white/10 bg-white/5" />
            <p className="text-xs uppercase tracking-[0.2em] text-amber-100">Cozy Digital · Social Growth Agency</p>
          </div>

          <h1 className="mx-auto max-w-5xl text-4xl font-semibold leading-tight md:text-6xl">
            Elite social systems for brands that want more leads, better ads, and cleaner conversion.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base text-zinc-200 md:text-lg">
            We combine creative systems, analytics, and execution so your social media looks premium and performs like a real growth channel.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/service" className="btn btn-primary">View Services</Link>
            <Link href="/website-builder" className="btn">Website Builder Intake</Link>
            <Link href="/pricing" className="btn">Pricing Menu</Link>
            <Link href="/marketing" className="btn">See Marketing Hub</Link>
          </div>

          <div className="mx-auto mt-7 grid max-w-3xl gap-2 rounded-2xl border border-white/10 bg-black/25 p-3 text-sm text-zinc-200 md:grid-cols-3">
            <p>⚡ Fast execution</p>
            <p>🧠 Analysis-backed strategy</p>
            <p>📈 Sales-focused growth</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-center text-3xl font-semibold">What we do</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {services.map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
              <p className="text-lg font-semibold text-white">{item.title}</p>
              <p className="mt-2 text-sm text-zinc-300">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-amber-200/25 bg-gradient-to-br from-amber-500/12 via-black/20 to-purple-500/10 p-6">
          <h2 className="text-2xl font-semibold">Client portal + subscription mechanisms</h2>
          <p className="mt-2 text-zinc-200">Clients subscribe and access your core mechanisms in one premium portal.</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {mechanisms.map((m) => (
              <Link key={m.name} href={m.href} className="rounded-xl border border-white/15 bg-black/25 px-4 py-3 text-sm hover:border-amber-200/40">
                {m.name}
              </Link>
            ))}
          </div>
          <div className="mt-5">
            <Link href="/portal" className="btn btn-primary">Open Client Portal</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
