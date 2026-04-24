import Image from "next/image";
import Link from "next/link";
import { runBossCycle, runLeadRefreshOnly } from "@/actions/boss";
import { prisma } from "@/lib/prisma";

export default async function CozyBossPage() {
  const [leads, contacted, won] = await Promise.all([
    prisma.clientLead.count({ where: { stage: "lead" } }),
    prisma.clientLead.count({ where: { stage: "contacted" } }),
    prisma.clientLead.count({ where: { stage: "won" } }),
    prisma.missionRun.findMany({ where: { agentId: "boss-mode" }, orderBy: { createdAt: "desc" }, take: 6 }),
  ]);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative overflow-hidden border-b border-amber-300/20 bg-gradient-to-br from-amber-900/30 via-zinc-900 to-zinc-950">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #f59e0b 0, transparent 40%), radial-gradient(circle at 80% 30%, #fb7185 0, transparent 35%)" }} />
        <div className="relative mx-auto max-w-6xl px-6 py-12 text-center">
          <div className="mx-auto flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
            <Image src="/brand/cozy-digital-logo.jpg" alt="Cozy Digital logo" width={44} height={44} className="rounded-xl border border-white/10 bg-white/5" />
            <div className="text-left">
              <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital</p>
              <h1 className="text-3xl font-semibold">Command Center</h1>
            </div>
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-200">Business-only control room for lead generation, pipeline status, and partner execution.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <form action={runLeadRefreshOnly}>
              <button className="btn btn-primary" type="submit">Find New Leads</button>
            </form>
            <form action={runBossCycle}>
              <button className="btn" type="submit">Run Full Business Cycle</button>
            </form>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Link className="btn" href="/cozy-leads">Lead Spreadsheet</Link>
            <a className="btn" href="/cozy-boss/bookings">Bookings</a>
            <a className="btn" href="/scripts">Scripts</a>
            <a className="btn" href="/marketing/social-grader">Social Grader</a>
            <a className="btn" href="/collab">Partner Collab</a>
            <a className="btn" href="/cozy">Public Site</a>
            <a className="btn" href="/barber-offer">Service Details</a>
            <a className="btn" href="/cozy-booking">Booking Page</a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 py-8 sm:grid-cols-3">
        <Card title="Leads" value={String(leads)} />
        <Card title="Contacted" value={String(contacted)} />
        <Card title="Won" value={String(won)} />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-10">
        <div className="rounded-2xl border border-amber-300/20 bg-black/20 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Strategy Shift</p>
          <h2 className="mt-2 text-2xl font-semibold">Cozy is barbershop-only now</h2>
          <p className="mt-2 max-w-3xl text-sm text-zinc-300">The business is no longer positioned for every appointment-based niche. The new lane is barbershops only, with one clear promise and one clear system.</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/20 p-4">
              <h3 className="font-semibold text-white">What changed</h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                <li>• Niche narrowed to barbershops only</li>
                <li>• Public positioning changed from broad services to one specific outcome</li>
                <li>• Main offer is now the <span className="text-white">Cozy Client Flow System</span></li>
                <li>• Focus is booked appointments, cleaner booking flow, and reduced no-show leakage</li>
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/20 p-4">
              <h3 className="font-semibold text-white">Offer direction</h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                <li>• One barbershop landing page</li>
                <li>• Booking funnel cleanup</li>
                <li>• IG/profile-to-booking improvement</li>
                <li>• Lead capture + follow-up automation</li>
                <li>• Missed booking / rebooking recovery</li>
              </ul>
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/20 p-4">
              <h3 className="font-semibold text-white">Starter plan</h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                <li>• Close 1 to 2 pilot barbershop clients first</li>
                <li>• Use honest pilot pricing, not fake high-ticket proof</li>
                <li>• Collect real screenshots, testimonials, and results</li>
                <li>• Turn those wins into case studies before scaling hard</li>
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/20 p-4">
              <h3 className="font-semibold text-white">Next changes still needed</h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                <li>• Tighten lead sheet around verified barbershop outreach only</li>
                <li>• Add founder VSL to public site</li>
                <li>• Finalize barbershop DM script and sales script</li>
                <li>• Build proof assets after first client closes</li>
                <li>• Test paid ads only after offer and proof are tight</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-amber-300/20 bg-black/20 p-5 text-center">
      <p className="text-xs uppercase tracking-wide text-zinc-400">{title}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
    </div>
  );
}
