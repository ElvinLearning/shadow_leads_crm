const consultationSteps = [
  "We look at the current website, social pages, and booking flow.",
  "We point out the biggest opportunities to get more leads and booked calls.",
  "We recommend the cleanest next step — no pressure, no confusing package pitch.",
];

const calendlyUrl = "https://calendly.com/messagewasdeleted/30min";

export default function CozyBookingPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative overflow-hidden border-b border-white/8">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(245,158,11,0.22) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(168,85,247,0.14) 0%, transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-6 py-20 text-center">
          <p className="mx-auto mb-4 w-fit rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-300">
            Free Consultation
          </p>
          <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
            Book a Cozy Digital growth consultation.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-300">
            This page is for businesses that want help turning their website, social content, and lead flow into a system that books more customers.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-14 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-400">What happens on the call</p>
          <h2 className="text-2xl font-bold text-white">A simple strategy call — not a barbershop booking page.</h2>
          <div className="mt-6 space-y-4">
            {consultationSteps.map((step, index) => (
              <div key={step} className="flex gap-3 rounded-xl border border-white/8 bg-black/20 p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500 text-sm font-bold text-black">
                  {index + 1}
                </span>
                <p className="text-sm leading-relaxed text-zinc-300">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-amber-400/20 bg-amber-500/8 p-6 md:p-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-400">Scheduling</p>
          <h2 className="text-2xl font-bold text-white">Schedule your 30-minute consultation.</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            Choose a time that works for you and we&apos;ll talk through the fastest way to tighten up your online presence and lead flow.
          </p>
          <div className="mt-6 rounded-xl border border-white/10 bg-black/25 p-4 text-sm text-zinc-400">
            The calendar opens in Calendly so you can pick an available 30-minute slot.
          </div>
          <a
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-black transition-all hover:bg-amber-400"
          >
            Book on Calendly
          </a>
        </div>
      </section>
    </main>
  );
}
