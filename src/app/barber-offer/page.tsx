import Image from "next/image";

const services = [
  { title: "Marketing Tools Stack", desc: "Templates, captions, CTA frameworks, and promo assets to speed up execution." },
  { title: "Growth Analysis", desc: "Simple analysis of what is and is not converting so your next moves are clear." },
  { title: "Website + Booking Optimization", desc: "We improve conversion from profile traffic to confirmed appointments." },
];

const trustPoints = [
  "Built specifically for service businesses and barbershops",
  "Focused on outcomes like leads, bookings, and retained clients",
  "Template Package included free with service signups",
  "Template Package also available standalone for DIY teams",
];

const faqs = [
  {
    q: "Do I need a full service to get value?",
    a: "No. You can buy the Template Package by itself and start using it right away.",
  },
  {
    q: "What is your unique mechanism now?",
    a: "The Cozy Growth Stack: marketing tools + analysis + conversion improvements working together.",
  },
  {
    q: "Do I still get templates if I sign up for services?",
    a: "Yes. The Template Package is included free with any service signup.",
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
              <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital · Service Offer</p>
            </div>
            <h1 className="mx-auto mt-3 max-w-4xl text-3xl font-semibold leading-tight text-white md:text-4xl">The Cozy Growth Stack for service businesses</h1>
            <p className="mx-auto mt-4 max-w-3xl text-zinc-200">Our unique mechanism combines marketing tools and analysis to help you expand faster, convert better, and scale with less guessing.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href="https://cozydigital.org/services" className="btn btn-primary">Start a Service Plan</a>
              <a href="https://cozydigital.org/templates" className="btn">Get Template Package</a>
              <a href="/client-flow-system" className="btn">See Unique Mechanism</a>
            </div>
            <div className="mx-auto mt-5 grid w-full max-w-3xl gap-2 rounded-xl border border-amber-300/20 bg-black/20 p-3 text-sm text-zinc-200 md:grid-cols-3">
              <p>🎁 Free templates with services</p>
              <p>🧠 Analysis-backed strategy</p>
              <p>⚡ Templates sold standalone too</p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-center text-2xl font-semibold">What’s included</h2>
          <p className="mt-2 text-center text-sm text-zinc-300">A practical stack to improve execution and outcomes, not just vanity metrics.</p>
          <div className="mx-auto mt-5 max-w-3xl rounded-2xl border border-amber-300/20 bg-amber-500/10 p-4 text-center text-sm text-amber-100">
            <p className="font-semibold">Core outcome</p>
            <p className="mt-1">Expand your business with better tools, clearer analysis, and stronger conversion systems.</p>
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
          <h2 className="text-center text-2xl font-semibold">Why this offer is different</h2>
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
