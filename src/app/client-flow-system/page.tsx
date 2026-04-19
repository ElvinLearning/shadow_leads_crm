import Image from "next/image";

const pillars = [
  {
    title: "1. Attract attention",
    body: "We help your shop look stronger online so Instagram, profile, and booking-app traffic actually feels worth acting on.",
  },
  {
    title: "2. Capture intent",
    body: "We tighten the path from interest to action with a cleaner site, clearer CTA, and a smoother booking route.",
  },
  {
    title: "3. Convert to booking",
    body: "We reduce the drop-off between someone checking you out and someone actually locking in an appointment.",
  },
  {
    title: "4. Recover drop-offs",
    body: "We use follow-up and reminder logic to catch missed opportunities that usually disappear after the first click.",
  },
  {
    title: "5. Rebook and retain",
    body: "We help create a cleaner repeat-client flow so more of your growth comes from better retention, not just chasing new traffic.",
  },
];

const differentiators = [
  "Built specifically for barbershops, not generic local-business marketing",
  "Focused on booked appointments, not vanity metrics",
  "Designed around how real clients move from Instagram and Booksy into actual appointments",
  "Combines website, booking flow, follow-up, and rebooking instead of treating them like separate problems",
];

export default function ClientFlowSystemPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative overflow-hidden border-b border-amber-300/20 bg-gradient-to-br from-amber-900/30 via-zinc-900 to-zinc-950">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #f59e0b 0, transparent 40%), radial-gradient(circle at 80% 30%, #fb7185 0, transparent 35%)" }} />
        <div className="relative mx-auto max-w-6xl px-6 py-16 text-center">
          <div className="mx-auto mb-4 flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
            <Image src="/brand/cozy-digital-logo.jpg" alt="Cozy Digital logo" width={44} height={44} className="rounded-xl border border-white/10 bg-white/5" />
            <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital · Unique Mechanism</p>
          </div>
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">The Cozy Client Flow System</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base text-zinc-200 md:text-lg">Our unique mechanism for helping barbershops turn more attention into booked appointments with a cleaner website, better booking flow, and smarter follow-up.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mx-auto max-w-4xl rounded-2xl border border-amber-300/20 bg-amber-500/10 p-5 text-center text-amber-100">
          <p className="text-sm uppercase tracking-[0.2em]">What sets us apart</p>
          <p className="mt-2 text-lg font-semibold">We do not just hand barbershops a website. We build the full client flow that helps more of their existing traffic actually turn into appointments.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <h2 className="text-center text-2xl font-semibold">How the system works</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {pillars.map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-lg font-semibold text-white">{item.title}</p>
              <p className="mt-2 text-sm text-zinc-300">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-center text-2xl font-semibold">Why this is different from generic agencies</h2>
          <ul className="mx-auto mt-4 max-w-4xl list-disc space-y-2 pl-5 text-zinc-200">
            {differentiators.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 text-center">
        <div className="rounded-2xl border border-amber-300/20 bg-black/20 p-8">
          <h3 className="text-2xl font-semibold">Want to see how this would apply to your shop?</h3>
          <p className="mx-auto mt-2 max-w-2xl text-zinc-300">Book a free barbershop audit and we’ll show you where your current client flow is leaking appointments.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="mailto:hello@cozydigital.org?subject=Cozy%20Client%20Flow%20Audit" className="btn btn-primary">Request Free Audit</a>
            <a href="/barbershop-services" className="btn">Barbershop Services</a>
            <a href="/home" className="btn">Main Site</a>
          </div>
        </div>
      </section>
    </main>
  );
}
