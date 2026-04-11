import Link from "next/link";
import DashboardShell from "@/components/dashboard/shell";
import HelloQuincySplash from "@/components/site/hello-quincy-splash";

type Service = { title: string; desc: string };

const services: Service[] = [
  { title: "Website Build + Conversion Funnel", desc: "Modern site built to turn visitors into booked appointments." },
  { title: "Follow-Up + No-Show Pipeline", desc: "Automation to reduce missed bookings and improve confirmations." },
  { title: "Weekly Performance Reporting", desc: "Simple weekly scorecard: confirmed bookings, no-shows reduced, revenue recovered." },
];

const reasons = [
  "Built specifically for local service businesses (starting with barbershops)",
  "Fast implementation (typically 3-5 days)",
  "No long-term contract required",
  "Clear ROI focus, not vanity metrics",
];

export default function SitePage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <HelloQuincySplash />

        <section className="glass p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Cozy Digital</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">We build websites that help barbershops book more clients and recover lost revenue.</h1>
          <p className="mt-3 max-w-3xl text-sm text-zinc-300">Cozy Digital builds lightweight websites, booking funnels, and follow-up systems for local businesses. Our current focus is helping barbershops keep chairs full with better sites and smarter automation.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/barber-offer" className="btn btn-primary">View Barbershop Offer</a>
            <a href="mailto:hello@cozydigital.org?subject=Cozy%20Digital%20Inquiry" className="btn">Book Free 15-min Audit</a>
          </div>
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold">Website Building & Conversion Services</h2>
          <div className="mt-3 grid gap-3 lg:grid-cols-3">
            {services.map((s) => (<div key={s.title} className="rounded-xl border border-white/10 bg-black/20 p-4"><p className="font-semibold text-zinc-100">{s.title}</p><p className="mt-1 text-sm text-zinc-300">{s.desc}</p></div>))}
          </div>
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold">Why shops choose Cozy Digital</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-200">{reasons.map((r) => (<li key={r}>{r}</li>))}</ul>
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold">Get in touch</h2>
          <p className="mt-2 text-sm text-zinc-300">Email: hello@cozydigital.org</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="mailto:hello@cozydigital.org?subject=Interested%20in%20reducing%20no-shows" className="btn btn-primary">Email Cozy Digital</a>
            <Link href="/cozy-leads" className="btn">Open Lead Tracker</Link>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
