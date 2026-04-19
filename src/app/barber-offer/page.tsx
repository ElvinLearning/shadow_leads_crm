import Image from "next/image";

const services = [
  { title: "Barbershop Website Build", desc: "A modern, mobile-first website that helps profile traffic turn into appointments." },
  { title: "Booking Funnel Cleanup", desc: "We simplify the path from Instagram, Booksy, and profile traffic into confirmed bookings." },
  { title: "Follow-Up + Rebooking", desc: "Simple reminder and follow-up systems designed to reduce missed bookings and recover drop-offs." },
];

const trustPoints = [
  "Focused specifically on barbershops",
  "Built around booked appointments, not vague marketing talk",
  "Designed to make your shop look more premium online",
  "Simple system that helps turn attention into real bookings",
];

const faqs = [
  {
    q: "Do I need to stop using Booksy?",
    a: "No. We can improve the path around your current booking setup and make it easier for people to actually convert.",
  },
  {
    q: "What exactly are you helping with?",
    a: "We help barbershops improve their website, booking flow, and follow-up so more traffic turns into appointments.",
  },
  {
    q: "Is this only for big shops?",
    a: "No. This can work for solo barbers, suite barbers, and shops that want a cleaner system for bringing in booked clients.",
  },
];

export default function BarberOfferPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-8 px-6 py-10">
        <section className="relative overflow-hidden rounded-2xl border border-amber-300/20 bg-gradient-to-br from-amber-900/30 via-zinc-900 to-zinc-950 p-8 text-center">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #f59e0b 0, transparent 40%), radial-gradient(circle at 80% 30%, #fb7185 0, transparent 35%)" }} />
          <div className="relative">
            <div className="mx-auto mb-4 flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
              <Image src="/brand/cozy-digital-logo.jpg" alt="Cozy Digital logo" width={44} height={44} className="rounded-xl border border-white/10 bg-white/5" />
              <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital · Barbershop Service</p>
            </div>
            <h1 className="mx-auto mt-3 max-w-4xl text-3xl font-semibold leading-tight text-white md:text-4xl">The Cozy Client Flow for barbershops</h1>
            <p className="mx-auto mt-4 max-w-3xl text-zinc-200">A cleaner barbershop website, booking funnel, and follow-up system built to help you turn more attention into appointments.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href="mailto:hello@cozydigital.org?subject=Barbershop%20Service%20Plan" className="btn btn-primary">Request Service Plan</a>
              <a href="/client-flow-system" className="btn">See Our Unique System</a>
              <a href="/home" className="btn">Back to Main Site</a>
            </div>
            <div className="mx-auto mt-5 grid w-full max-w-3xl gap-2 rounded-xl border border-amber-300/20 bg-black/20 p-3 text-sm text-zinc-200 md:grid-cols-3">
              <p>💈 Built for barbershops</p>
              <p>📍 Chicago-based support</p>
              <p>⚡ Avg response under 24 hours</p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <img src="https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1200&q=80" alt="Premium barbershop interior" className="h-56 w-full rounded-2xl border border-white/10 object-cover" />
          <img src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1200&q=80" alt="Barber working with client" className="h-56 w-full rounded-2xl border border-white/10 object-cover" />
          <img src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1200&q=80" alt="Modern barber branding and style" className="h-56 w-full rounded-2xl border border-white/10 object-cover" />
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-center text-2xl font-semibold">What’s included</h2>
          <p className="mt-2 text-center text-sm text-zinc-300">Focused specifically on helping barbershops get more booked appointments from the traffic they already have.</p>
          <div className="mx-auto mt-5 max-w-3xl rounded-2xl border border-amber-300/20 bg-amber-500/10 p-4 text-center text-sm text-amber-100">
            <p className="font-semibold">Core outcome</p>
            <p className="mt-1">Turn more Instagram, Booksy, and profile traffic into real booked appointments with a cleaner barbershop client flow.</p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-2xl border border-amber-300/20 bg-black/20 p-5 text-center">
                <p className="text-lg font-semibold text-zinc-100">{s.title}</p>
                <p className="mt-2 text-sm text-zinc-300">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-center text-2xl font-semibold">Why this fits barbershops</h2>
          <ul className="mx-auto mt-4 max-w-3xl list-disc space-y-2 pl-5 text-zinc-200">
            {trustPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-center text-2xl font-semibold">How the Cozy Client Flow works</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-center">
              <p className="font-semibold text-white">1. Attract attention</p>
              <p className="mt-2 text-sm text-zinc-300">Make your shop look stronger online so profile visits feel worth acting on.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-center">
              <p className="font-semibold text-white">2. Convert to booking</p>
              <p className="mt-2 text-sm text-zinc-300">Tighten the path from Instagram, bio link, and booking app traffic into confirmed appointments.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-center">
              <p className="font-semibold text-white">3. Recover drop-offs</p>
              <p className="mt-2 text-sm text-zinc-300">Use follow-up and rebooking systems to catch missed opportunities before they disappear.</p>
            </div>
          </div>
          <div className="mt-5 text-center">
            <a href="/client-flow-system" className="btn btn-primary">View full Cozy Client Flow System</a>
          </div>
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
