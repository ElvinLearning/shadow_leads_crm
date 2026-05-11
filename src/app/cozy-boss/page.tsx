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
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-200">Operate leads, outreach, and conversion with one focused stack: tools + analysis + execution.</p>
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
            <a className="btn" href="/service">Service Offer</a>
            <a className="btn" href="/client-flow-system">Unique Mechanism</a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 py-8 sm:grid-cols-3">
        <Card title="Leads" value={String(leads)} />
        <Card title="Contacted" value={String(contacted)} />
        <Card title="Won" value={String(won)} />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-10">
        <div className="surface-band p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Operating Direction</p>
          <h2 className="mt-2 text-2xl font-semibold">Cozy Growth Stack</h2>
          <p className="mt-2 max-w-3xl text-sm text-zinc-300">Position Cozy as the stack that combines marketing tools and analysis to help clients expand faster.</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="split-panel p-4">
              <h3 className="font-semibold text-white">Core offer structure</h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                <li>• Service signup includes Template Package free</li>
                <li>• Template Package sold standalone as entry offer</li>
                <li>• Analysis layer drives what to optimize next</li>
                <li>• Funnel improvements focused on conversion outcomes</li>
              </ul>
            </div>

            <div className="split-panel p-4">
              <h3 className="font-semibold text-white">Execution priorities</h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                <li>• Keep website messaging consistent across all pages</li>
                <li>• Improve lead response speed and script quality</li>
                <li>• Publish proof content from client wins weekly</li>
                <li>• Track conversion metrics and adjust quickly</li>
              </ul>
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="split-panel p-4">
              <h3 className="font-semibold text-white">This week</h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                <li>• Tighten /cozy + /service + /client-flow-system copy</li>
                <li>• Add one concrete social proof section</li>
                <li>• Standardize CTA buttons + section spacing</li>
                <li>• Run daily lead refresh + follow-up cycle</li>
              </ul>
            </div>

            <div className="split-panel p-4">
              <h3 className="font-semibold text-white">Resource links</h3>
              <div className="mt-3 grid gap-2 text-sm">
                <a href="https://cozydigital.org/services" className="rounded-lg border border-white/10 px-3 py-2 text-zinc-200 hover:border-white/20">Services page</a>
                <a href="https://cozydigital.org/templates" className="rounded-lg border border-white/10 px-3 py-2 text-zinc-200 hover:border-white/20">Template package</a>
                <Link href="/cozy-boss/bookings" className="rounded-lg border border-white/10 px-3 py-2 text-zinc-200 hover:border-white/20">Bookings board</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="split-panel p-5 text-center">
      <p className="text-xs uppercase tracking-wide text-zinc-400">{title}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
    </div>
  );
}
