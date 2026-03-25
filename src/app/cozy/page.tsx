const services = [
  {
    title: "No-Show Reducer Setup",
    desc: "Reminder + confirmation flow to help appointment-based businesses keep more booked sessions.",
    price: "$300-$600 setup",
  },
  {
    title: "Website Design + Booking Page",
    desc: "Modern one-page website with clear offer, trust elements, and a booking-ready call to action.",
    price: "$500-$1,200 one-time",
  },
  {
    title: "Monthly Optimization",
    desc: "Ongoing funnel, messaging, and follow-up improvements based on real conversion data.",
    price: "$250-$800/month",
  },
];

const industries = ["Barbershops", "Salons", "Nail studios", "Lash/beauty studios", "Massage", "Dental/medspa"]; 

const process = [
  { title: "1) Quick strategy call", body: "We identify where your bookings leak and what to fix first." },
  { title: "2) Build + launch", body: "We implement your website and/or reminder system fast." },
  { title: "3) Improve weekly", body: "You get simple reporting and practical updates that increase booked revenue." },
];

export default function CozyPublicPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Cozy Digital</p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
          We help appointment-based businesses get more booked, confirmed, and completed appointments.
        </h1>
        <p className="mx-auto mt-5 max-w-3xl text-base text-zinc-300 md:text-lg">
          From better websites to no-show reduction systems, we build practical growth tools for local service businesses that rely on appointments.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="mailto:hello@cozydigital.org?subject=Free%2015-min%20audit" className="btn btn-primary">Book Free 15-min Audit</a>
          <a href="/barber-offer" className="btn">See Service Details</a>
        </div>

        <p className="mx-auto mt-4 max-w-2xl text-sm text-zinc-400">
          Best fit for local businesses where every missed appointment directly costs revenue.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 text-center">
        <h2 className="text-2xl font-semibold">Who we work with</h2>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {industries.map((label) => (
            <span key={label} className="rounded-full border border-white/15 bg-black/20 px-3 py-1 text-sm text-zinc-200">
              {label}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="text-center text-2xl font-semibold">Services & Pricing</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-white/10 bg-black/20 p-5 text-center">
              <p className="text-lg font-semibold">{s.title}</p>
              <p className="mt-2 text-sm text-zinc-300">{s.desc}</p>
              <p className="mt-4 text-sm font-medium text-emerald-300">{s.price}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="text-center text-2xl font-semibold">How it works</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {process.map((step) => (
            <div key={step.title} className="rounded-2xl border border-white/10 bg-black/20 p-5 text-center">
              <p className="text-base font-semibold">{step.title}</p>
              <p className="mt-2 text-sm text-zinc-300">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-8 text-center">
          <h3 className="text-2xl font-semibold">Ready to improve bookings?</h3>
          <p className="mx-auto mt-2 max-w-2xl text-zinc-300">Send your current booking link and we’ll return a free 3-point audit with practical improvements.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="mailto:hello@cozydigital.org?subject=Send%20me%20a%203-point%20booking%20audit" className="btn btn-primary">Email Cozy Digital</a>
            <a href="/cozy" className="btn">Refresh Page</a>
          </div>
          <p className="mt-4 text-sm text-zinc-400">hello@cozydigital.org · Chicago, IL</p>
        </div>
      </section>
    </main>
  );
}
