const services = [
  {
    title: "No-Show Reducer Setup",
    desc: "Reminder + confirmation flow that helps barbershops keep more booked appointments.",
  },
  {
    title: "Booking Flow Optimization",
    desc: "Tighten booking funnel and follow-up so more clicks become paid appointments.",
  },
  {
    title: "Weekly Performance Reporting",
    desc: "Simple weekly scorecard: confirmed bookings, no-shows reduced, revenue recovered.",
  },
];

export default function CozyPublicPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Cozy Digital</p>
        <h1 className="mt-3 text-4xl font-semibold">We help barbershops reduce no-shows and recover lost revenue.</h1>
        <p className="mt-4 max-w-3xl text-zinc-300">
          We build lightweight reminder + confirmation systems for local shops so more booked appointments actually show up.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="mailto:hello@cozydigital.org?subject=Free%2015-min%20audit" className="btn btn-primary">Book Free 15-min Audit</a>
          <a href="/barber-offer" className="btn">View Offer</a>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <h2 className="text-2xl font-semibold">Services</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-xl border border-white/10 bg-black/20 p-4">
              <p className="font-semibold">{s.title}</p>
              <p className="mt-1 text-sm text-zinc-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h3 className="text-xl font-semibold">Contact</h3>
          <p className="mt-2 text-zinc-300">hello@cozydigital.org</p>
          <p className="mt-1 text-zinc-400">Chicago, IL</p>
        </div>
      </section>
    </main>
  );
}
