import Link from "next/link";
import Image from "next/image";

const services = [
  {
    title: "Content + Posting Systems",
    body: "Premium content calendars, done-for-you post concepts, and platform-specific publishing strategy.",
  },
  {
    title: "Ads + Creative Analysis",
    body: "Ad creative grading, hook optimization, and campaign refinement built for better conversion quality.",
  },
  {
    title: "Sales-Driven Social Growth",
    body: "Organic + paid social built around offers, DMs, and booked calls—not vanity metrics.",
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
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative overflow-hidden border-b border-amber-300/20 bg-gradient-to-br from-amber-900/30 via-zinc-900 to-zinc-950">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #f59e0b 0, transparent 40%), radial-gradient(circle at 80% 30%, #fb7185 0, transparent 35%)" }} />
        <div className="relative mx-auto max-w-6xl px-6 py-20 text-center">
          <div className="absolute right-6 top-6">
            <Link href="/login" className="btn">Client Login</Link>
          </div>
          <div className="mx-auto mb-4 flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
            <Image src="/brand/cozy-digital-logo.jpg" alt="Cozy Digital logo" width={44} height={44} className="rounded-xl border border-white/10 bg-white/5" />
            <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital · Social Growth Agency</p>
          </div>
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">We help brands win on social with better content, ads, and conversion strategy.</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base text-zinc-200 md:text-lg">If you want social media help that actually drives leads and sales, we’re your team. We combine creative systems, analytics, and execution to grow your business with clarity.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/service" className="btn btn-primary">View Services</Link>
            <Link href="/website-builder" className="btn">Website Builder Intake</Link>
            <Link href="/pricing" className="btn">Pricing Menu</Link>
            <Link href="/marketing" className="btn">See Marketing Hub</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-center text-3xl font-semibold">What we do</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {services.map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-lg font-semibold text-white">{item.title}</p>
              <p className="mt-2 text-sm text-zinc-300">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-amber-300/20 bg-amber-500/10 p-6">
          <h2 className="text-2xl font-semibold">Client portal + subscription mechanisms</h2>
          <p className="mt-2 text-zinc-200">Clients can subscribe and access your core mechanisms from one login.</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {mechanisms.map((m) => (
              <Link key={m.name} href={m.href} className="rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-sm hover:border-white/30">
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
