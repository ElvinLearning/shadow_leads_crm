import DashboardShell from "@/components/dashboard/shell";
import HelloQuincySplash from "@/components/site/hello-quincy-splash";

const services = [
  {
    title: "No-Show Reducer Setup",
    desc: "Reminder + confirmation flow that helps barbershops keep more booked appointments.",
    price: "$300-$500 setup",
  },
  {
    title: "Booking Flow Optimization",
    desc: "Tighten booking funnel and follow-up so more clicks become paid appointments.",
    price: "$400-$800/mo optional",
  },
  {
    title: "Weekly Performance Reporting",
    desc: "Simple weekly scorecard: confirmed bookings, no-shows reduced, revenue recovered.",
    price: "Included in optimization",
  },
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
          <h1 className="mt-2 text-3xl font-semibold text-white">We help barbershops reduce no-shows and recover lost revenue.</h1>
          <p className="mt-3 max-w-3xl text-sm text-zinc-300">
            Cozy Digital builds lightweight booking and follow-up systems for local businesses. Our current focus is helping barbershops keep chairs full with better confirmations and fewer missed appointments.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/barber-offer" className="btn btn-primary">View Barbershop Offer</a>
            <a href="mailto:hello@cozydigital.org?subject=Free%2015-min%20audit" className="btn">Book Free 15-min Audit</a>
          </div>
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold">Services</h2>
          <div className="mt-3 grid gap-3 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="font-semibold text-zinc-100">{s.title}</p>
                <p className="mt-1 text-sm text-zinc-300">{s.desc}</p>
                <p className="mt-2 text-xs text-emerald-300">{s.price}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold">Why shops choose Cozy Digital</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-200">
            {reasons.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold">Get in touch</h2>
          <p className="mt-2 text-sm text-zinc-300">Email: hello@cozydigital.org</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="mailto:hello@cozydigital.org?subject=Interested%20in%20reducing%20no-shows" className="btn btn-primary">Email Cozy Digital</a>
            <a href="/barber-leads" className="btn">Open Lead Tracker</a>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
