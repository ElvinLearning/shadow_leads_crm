import DashboardShell from "@/components/dashboard/shell";

const benefits = [
  "Reduce no-shows with reminder + confirmation flow",
  "Recover missed revenue without changing your booking app",
  "Get a weekly scorecard with real numbers (booked, confirmed, recovered)",
];

const steps = [
  {
    title: "1) Quick audit (15 min)",
    body: "We review your booking flow, no-show pattern, and current reminder process.",
  },
  {
    title: "2) Setup in 3-5 days",
    body: "We install confirmation + follow-up automations around your existing workflow.",
  },
  {
    title: "3) Track results weekly",
    body: "You get a simple dashboard view of no-shows reduced and revenue recovered.",
  },
];

const pricing = [
  "Starter setup: $300-$500 (one-time)",
  "Optional optimization: $400-$800/month",
  "14-day improvement guarantee: if no-shows do not improve, no setup fee",
];

const faqs = [
  {
    q: "Do I need to change my booking app?",
    a: "No. We layer on top of your current setup in most cases.",
  },
  {
    q: "How fast can you launch?",
    a: "Most shops can go live in 3-5 days after kickoff.",
  },
  {
    q: "What result should I expect?",
    a: "Most shops see better confirmation rates quickly; exact results depend on current process and traffic.",
  },
];

export default function BarberOfferPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="glass p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Cozy Digital · Barbershop Offer</p>
          <h1 className="mt-2 max-w-4xl text-3xl font-semibold text-white">Keep Chairs Full: Reduce No-Shows and Recover Lost Booking Revenue</h1>
          <p className="mt-3 max-w-3xl text-sm text-zinc-300">
            We help barbershops stop losing money from missed appointments with a lightweight reminder + confirmation system that works with your current booking flow.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="mailto:hello@cozydigital.org?subject=No-show%20audit%20request" className="btn btn-primary">Book Free 15-min Audit</a>
            <a href="/barber-leads" className="btn">See Lead Workflow</a>
          </div>
          <p className="mt-3 text-xs text-emerald-300">No long contracts. Start small. Improve fast.</p>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          {benefits.map((item) => (
            <div key={item} className="glass p-5">
              <p className="text-sm text-zinc-100">{item}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {steps.map((s) => (
            <div key={s.title} className="glass p-5">
              <p className="text-sm font-semibold text-zinc-100">{s.title}</p>
              <p className="mt-1 text-sm text-zinc-300">{s.body}</p>
            </div>
          ))}
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold">Simple Pricing</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-200">
            {pricing.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="mailto:hello@cozydigital.org?subject=Pricing%20question%20-%20barbershop%20offer" className="btn btn-primary">Get Pricing Breakdown</a>
            <a href="/product/no-show-reducer" className="btn">View Product Page</a>
          </div>
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold">FAQ</h2>
          <div className="mt-3 space-y-3">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="font-medium text-zinc-100">{f.q}</p>
                <p className="mt-1 text-sm text-zinc-300">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
