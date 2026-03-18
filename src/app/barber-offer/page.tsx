import DashboardShell from "@/components/dashboard/shell";

const benefits = [
  "Reduce no-shows with automated reminders and confirmations",
  "Increase booked appointments with a cleaner booking funnel",
  "Track weekly results: leads, booked, confirmed, no-show",
];

const deliverables = [
  "Conversion-focused landing page",
  "1 local ad campaign setup",
  "Reminder + follow-up automation flow",
  "Weekly performance report",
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
];

export default function BarberOfferPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="glass p-8 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">For Barbershops</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Get More Booked Appointments. Reduce No-Shows.</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-300">
            We build a simple lead + reminder system for barbershops: landing page, ad funnel, and automated reminders that help you keep more appointments.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a href="/clients" className="btn btn-primary">Book a 15-min strategy call</a>
            <a href="/product/no-show-reducer" className="btn">View product demo</a>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          {benefits.map((b) => (
            <div key={b} className="glass p-5">
              <p className="text-sm text-zinc-100">{b}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="glass p-6">
            <h2 className="text-xl font-semibold">What you get</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-200">
              {deliverables.map((d) => (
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
            <p className="mt-3 text-xs text-zinc-400">No fluff. Clear deliverables. Fast launch.</p>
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
