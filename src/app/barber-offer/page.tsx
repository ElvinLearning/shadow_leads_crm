const services = [
  {
    title: "No-Show Reducer Setup",
    desc: "Install reminder + confirmation flows around your existing booking process.",
    price: "$300-$600 setup",
  },
  {
    title: "Website + Booking Page",
    desc: "Modern, mobile-first page designed to convert visitors into real appointments.",
    price: "$500-$1,200 one-time",
  },
  {
    title: "Monthly Optimization",
    desc: "Ongoing improvements to booking conversion, confirmations, and retention.",
    price: "$250-$800/month",
  },
];

const trustPoints = [
  "Built for appointment-based local businesses",
  "Fast implementation (typically 3-5 days)",
  "Simple reporting with real booking metrics",
  "No fluff — direct focus on recovered revenue",
];

const faqs = [
  {
    q: "Do I need to switch booking platforms?",
    a: "Usually no. We work around your current setup and improve flow + follow-up.",
  },
  {
    q: "How soon can I see results?",
    a: "Many shops see confirmation improvements in the first 1-2 weeks after launch.",
  },
  {
    q: "Is there a contract?",
    a: "No long-term contract is required. Start with setup and expand if results are strong.",
  },
];

export default function BarberOfferPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-8 px-6 py-10">
        <section className="relative overflow-hidden rounded-2xl border border-amber-300/20 bg-gradient-to-br from-amber-900/30 via-zinc-900 to-zinc-950 p-8 text-center">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #f59e0b 0, transparent 40%), radial-gradient(circle at 80% 30%, #fb7185 0, transparent 35%)" }} />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital · Service Details</p>
            <h1 className="mx-auto mt-3 max-w-4xl text-3xl font-semibold leading-tight text-white md:text-4xl">
              A warmer, higher-converting booking system for appointment-based businesses
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-zinc-200">
              We combine conversion-focused website design with no-show reduction automations so your business looks premium and keeps more appointments.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href="mailto:hello@cozydigital.org?subject=Service%20details%20request" className="btn btn-primary">Request Service Plan</a>
              <a href="/cozy" className="btn">Back to Main Site</a>
            </div>
            <div className="mx-auto mt-5 grid w-full max-w-3xl gap-2 rounded-xl border border-amber-300/20 bg-black/20 p-3 text-sm text-zinc-200 md:grid-cols-3">
              <p>⚡ Avg response: under 24 hours</p>
              <p>📍 Chicago-based local support</p>
              <p>✅ Clear pricing + no long contracts</p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <img
            src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=80"
            alt="Barbershop interior"
            className="h-56 w-full rounded-2xl border border-white/10 object-cover"
          />
          <img
            src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80"
            alt="Salon chair and mirror"
            className="h-56 w-full rounded-2xl border border-white/10 object-cover"
          />
          <img
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1000&q=80"
            alt="Business owner working"
            className="h-56 w-full rounded-2xl border border-white/10 object-cover"
          />
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-center text-2xl font-semibold">Services & Pricing</h2>
          <p className="mt-2 text-center text-sm text-zinc-300">Start with a one-time setup, then scale into monthly optimization only if results justify it.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-2xl border border-amber-300/20 bg-black/20 p-5 text-center">
                <p className="text-lg font-semibold text-zinc-100">{s.title}</p>
                <p className="mt-2 text-sm text-zinc-300">{s.desc}</p>
                <p className="mt-4 text-sm font-medium text-amber-300">{s.price}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-center text-2xl font-semibold">Why people trust this</h2>
          <ul className="mx-auto mt-4 max-w-3xl list-disc space-y-2 pl-5 text-zinc-200">
            {trustPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-center text-2xl font-semibold">FAQ</h2>
          <div className="mt-4 space-y-3">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="font-medium text-zinc-100">{f.q}</p>
                <p className="mt-1 text-sm text-zinc-300">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
