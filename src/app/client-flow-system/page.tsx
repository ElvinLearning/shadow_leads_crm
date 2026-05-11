import Image from "next/image";

const pillars = [
  {
    title: "1. Marketing tools your team can use fast",
    body: "Ready-to-use assets like Canva templates, caption starters, CTA blocks, and promo frameworks so content gets published without overthinking.",
  },
  {
    title: "2. Performance analysis that drives decisions",
    body: "We review what is actually happening in your funnel and content so your next move is based on real signals, not guesswork.",
  },
  {
    title: "3. Offer and message tuning",
    body: "We tighten your positioning, hooks, and calls-to-action so more of the right people understand your value and take action.",
  },
  {
    title: "4. Website and booking path optimization",
    body: "We clean up the path from first click to booked client so traffic converts better and fewer leads drop off.",
  },
  {
    title: "5. Scale with a repeatable toolkit",
    body: "As results improve, we keep expanding your stack with systems and assets you can reuse across campaigns, launches, and platforms.",
  },
];

const differentiators = [
  "Built for small service businesses that need momentum now, not bloated agency retainers",
  "Tools + analysis together, so execution and strategy stay aligned",
  "Template Package included free with any Cozy Digital service signup",
  "Template Package can also be purchased separately for DIY teams",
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
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">The Cozy Growth Stack</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base text-zinc-200 md:text-lg">
            Our unique mechanism is simple: we combine practical marketing tools with clear analysis so businesses can expand faster with less guesswork.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mx-auto max-w-4xl rounded-2xl border border-amber-300/20 bg-amber-500/10 p-5 text-center text-amber-100">
          <p className="text-sm uppercase tracking-[0.2em]">Core Offer</p>
          <p className="mt-2 text-lg font-semibold">Every service signup includes our Template Package for free. Need only the tools? You can buy the Template Package separately.</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a href="https://cozydigital.org/templates" className="btn btn-primary">Get Template Package</a>
            <a href="https://cozydigital.org/services" className="btn">View Services</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <h2 className="text-center text-2xl font-semibold">How the mechanism works</h2>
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
          <h2 className="text-center text-2xl font-semibold">Why this beats generic marketing help</h2>
          <ul className="mx-auto mt-4 max-w-4xl list-disc space-y-2 pl-5 text-zinc-200">
            {differentiators.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 text-center">
        <div className="rounded-2xl border border-amber-300/20 bg-black/20 p-8">
          <h3 className="text-2xl font-semibold">Ready to expand your business with a cleaner system?</h3>
          <p className="mx-auto mt-2 max-w-2xl text-zinc-300">Start with services (and get the Template Package free) or grab the Template Package by itself and execute today.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="https://cozydigital.org/services" className="btn btn-primary">Start a Service Plan</a>
            <a href="https://cozydigital.org/templates" className="btn">Template Package Only</a>
            <a href="/home" className="btn">Main Site</a>
          </div>
        </div>
      </section>
    </main>
  );
}
