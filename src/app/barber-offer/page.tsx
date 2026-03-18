import DashboardShell from "@/components/dashboard/shell";

const outcomes = [
  "Automatic reminders that get more clients to actually show up",
  "A booking funnel designed to turn clicks into paid appointments",
  "Weekly money view: confirmed bookings, no-shows reduced, revenue recovered",
];

const resultBasedDeliverables = [
  "A booking page that converts traffic into real appointments",
  "Reminder + confirmation flow that reduces no-shows before they happen",
  "Simple follow-up system for missed confirmations and reschedules",
  "A weekly scorecard so you can see exactly what money was recovered",
];

const demoProof = [
  {
    title: "Demo Result (MVP week)",
    stat: "No-shows dropped from 24% → 11%",
    note: "Modeled on sample barbershop booking flow data.",
  },
  {
    title: "Recovered Revenue",
    stat: "+$870 in saved appointments",
    note: "Example of one week with improved confirmations.",
  },
];

const faqs = [
  {
    q: "How fast can this be set up?",
    a: "Most barbershops can be live in 3-5 days once booking details are provided.",
  },
  {
    q: "Do I need to change my booking app?",
    a: "Usually no. We layer reminders and follow-up around your current workflow.",
  },
  {
    q: "What does pricing look like?",
    a: "Starter setup is typically $300-$500 with optional monthly optimization support.",
  },
  {
    q: "What if this doesn’t help?",
    a: "If no-show rate does not improve within 14 days of launch, you don’t pay the setup fee.",
  },
];

export default function BarberOfferPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="glass p-8 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">For Barbershops</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Stop Losing $500+/Month to No-Shows — We Fix It in 3 Days</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-300">
            Most shops lose $300-$1,000/month from missed appointments. We install a simple system that increases confirmations and keeps chairs filled.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a href="/clients" className="btn btn-primary">Fix My No-Shows</a>
            <a href="/product/no-show-reducer" className="btn">View Live System Demo</a>
          </div>
          <p className="mt-3 text-xs text-emerald-300">14-day improvement guarantee: if no-shows don’t improve, you don’t pay setup.</p>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          {outcomes.map((b) => (
            <div key={b} className="glass p-5">
              <p className="text-sm text-zinc-100">{b}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="glass p-6">
            <h2 className="text-xl font-semibold">What this does for your shop</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-200">
              {resultBasedDeliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>

          <div className="glass p-6">
            <h2 className="text-xl font-semibold">Simple pricing</h2>
            <div className="mt-3 rounded-xl border border-white/10 bg-black/20 p-4">
              <p className="text-sm text-zinc-300">Starter Setup</p>
              <p className="mt-1 text-2xl font-semibold text-white">$300 - $500</p>
              <p className="mt-2 text-xs text-zinc-400">Optional monthly optimization: $400 - $800</p>
            </div>
            <p className="mt-3 text-xs text-zinc-300">This usually pays for itself in week one if even a few saved appointments return.</p>
          </div>
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold">Proof Snapshot</h2>
          <div className="mt-3 grid gap-3 lg:grid-cols-2">
            {demoProof.map((p) => (
              <div key={p.title} className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">{p.title}</p>
                <p className="mt-1 text-xl font-semibold text-white">{p.stat}</p>
                <p className="mt-1 text-xs text-zinc-400">{p.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold">Who this is for</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-200">
            <li>Solo barbers who want fewer empty chair slots</li>
            <li>Small shops trying to stabilize bookings</li>
            <li>High-volume shops with frequent no-shows</li>
          </ul>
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
