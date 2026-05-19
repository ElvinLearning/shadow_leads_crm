import Link from "next/link";

const services = [
  {
    badge: "STARTER",
    name: "Social Ignite",
    price: "$297/mo",
    tagline: "Built for brands ready to show up consistently and start converting.",
    items: [
      "Done-for-you content calendar",
      "Platform-specific posting strategy",
      "Weekly performance review",
      "Email support",
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    badge: "MOST POPULAR",
    name: "Growth Partner",
    price: "$497/mo",
    tagline: "For brands serious about turning social into a real lead channel.",
    items: [
      "Everything in Social Ignite",
      "4 branded video clips per month",
      "Ad creative grading + optimization",
      "Priority turnaround & support",
    ],
    cta: "Book a Free Consultation",
    highlight: true,
  },
  {
    badge: "FULL SCALE",
    name: "Elite Retainer",
    price: "$797/mo",
    tagline: "Done-with-you growth system. We run the strategy and you run the business.",
    items: [
      "Everything in Growth Partner",
      "8 branded video clips per month",
      "Weekly ad + content optimization",
      "Monthly growth strategy review",
    ],
    cta: "Let's Talk",
    highlight: false,
  },
];

const results = [
  { metric: "3–5×", label: "Average booking increase for clients in first 90 days" },
  { metric: "80%", label: "Of leads come from social within 60 days of launch" },
  { metric: "100%", label: "White-glove onboarding — we handle the heavy lifting" },
];

const steps = [
  {
    num: "01",
    title: "Book a Free Consultation",
    body: "We review your current social presence, ads, and website — then tell you exactly what's holding your growth back.",
  },
  {
    num: "02",
    title: "Get Your Growth Plan",
    body: "We build a custom system: content, ads, and conversion path — aligned to your niche and goals.",
  },
  {
    num: "03",
    title: "We Execute. You Grow.",
    body: "We handle the creative, strategy, and optimization. You focus on serving clients while leads come in.",
  },
];

const niches = [
  "Barbershops",
  "Beauty Salons",
  "Med Spas",
  "Wellness Studios",
  "Local Service Brands",
  "Creators & Coaches",
];

const trustBadges = [
  {
    mark: "G",
    title: "Google-ready",
    label: "Search + site setup",
  },
  {
    mark: "∞",
    title: "Meta-ready",
    label: "FB + IG campaign flow",
  },
  {
    mark: "★",
    title: "A+ Audit",
    label: "Conversion review",
  },
  {
    mark: "↗",
    title: "Lead System",
    label: "Content to booking path",
  },
  {
    mark: "CD",
    title: "Cozy Digital",
    label: "Launch partner",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen text-zinc-100">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(245,158,11,0.22) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(168,85,247,0.14) 0%, transparent 55%)",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 text-center">
          <Link
            href="/cozy-booking"
            className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-500 px-5 py-2 text-xs font-black uppercase tracking-[0.18em] text-black shadow-xl shadow-amber-500/30 transition-all hover:bg-amber-400 hover:shadow-amber-400/40"
          >
            Book a Free Consultation
            <span aria-hidden="true">→</span>
          </Link>

          {/* Eyebrow */}
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Growth Partner for Local Service Brands
          </div>

          {/* Headline */}
          <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-[1.1] tracking-tight text-white md:text-7xl">
            More leads.{" "}
            <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
              Better content.
            </span>{" "}
            Booked calls.
          </h1>

          {/* Sub */}
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300 md:text-xl">
            Cozy Digital is the growth partner for beauty, wellness, and local service brands that want a social presence that actually converts — not just looks good.
          </p>

          {/* CTA cluster */}
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/cozy-booking"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-amber-500 px-10 py-5 text-base font-black text-black shadow-2xl shadow-amber-500/35 ring-4 ring-amber-300/20 transition-all hover:bg-amber-400 hover:shadow-amber-400/40"
            >
              Book a Free Consultation
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <p className="max-w-xs text-center text-xs font-medium uppercase tracking-widest text-amber-200/80 sm:ml-1 sm:text-left">
              Free 30-minute strategy call
            </p>
            <Link
              href="/portal"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-4 text-sm font-medium text-zinc-300 transition-all hover:border-white/25 hover:bg-white/10 hover:text-white sm:ml-2"
            >
              Client Login
            </Link>
          </div>

          {/* Trust badge strip */}
          <div className="mx-auto mt-12 max-w-5xl rounded-2xl border border-amber-200/15 bg-black/35 px-4 py-4 shadow-2xl shadow-amber-950/30 backdrop-blur">
            <p className="mb-3 text-center text-[10px] font-bold uppercase tracking-[0.22em] text-amber-200/70">
              Built for digital presence that looks credible fast
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {trustBadges.map((badge) => (
                <div
                  key={badge.title}
                  className="flex min-h-24 flex-col items-center justify-center rounded border border-amber-100/45 bg-gradient-to-b from-zinc-950/80 to-black/60 px-3 py-3 text-center shadow-inner shadow-white/5"
                >
                  <div className="mb-2 flex items-center justify-center text-white">
                    <span className="text-3xl font-black leading-none tracking-tight drop-shadow-[0_0_12px_rgba(251,191,36,0.25)]">
                      {badge.mark}
                    </span>
                  </div>
                  <p className="text-sm font-black leading-none text-white">{badge.title}</p>
                  <div className="my-2 h-px w-full bg-amber-100/35" />
                  <p className="text-[10px] font-bold uppercase leading-tight tracking-wide text-amber-100/85">
                    {badge.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-6 flex max-w-xl flex-wrap justify-center gap-3">
            {niches.map((n) => (
              <span key={n} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-400">
                {n}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESULTS BAR ──────────────────────────────────────── */}
      <section className="border-y border-white/8 bg-white/[0.025]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-white/8 px-6 py-8 text-center md:grid-cols-3 md:divide-x md:divide-y-0">
          {results.map((r) => (
            <div key={r.metric} className="mx-auto w-full max-w-sm px-4 py-4 text-center md:max-w-none md:px-8 md:py-0">
              <p className="text-3xl font-bold text-amber-300">{r.metric}</p>
              <p className="mx-auto mt-1 max-w-xs text-sm leading-snug text-zinc-400">{r.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROBLEM / SOLUTION ───────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-400">The Problem</p>
            <h2 className="text-3xl font-bold leading-snug md:text-4xl">
              Your brand deserves more than posts that disappear.
            </h2>
            <p className="mt-4 text-zinc-400">
              Most local brands post, hope, and wonder why leads aren&apos;t coming in. The issue isn&apos;t effort — it&apos;s strategy. Without a conversion system behind your social, you&apos;re renting attention instead of owning it.
            </p>
          </div>
          <div className="space-y-4">
            {[
              { icon: "✦", text: "No clear content-to-booking path" },
              { icon: "✦", text: "Ad spend with no measurable ROI" },
              { icon: "✦", text: "Inconsistent posting killing reach" },
              { icon: "✦", text: "Website that doesn't capture leads" },
            ].map((item) => (
              <div key={item.text} className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-4">
                <span className="mt-0.5 text-amber-400">{item.icon}</span>
                <p className="text-sm text-zinc-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section id="how-it-works" className="scroll-mt-20 border-y border-white/8 bg-white/[0.015] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-400">Process</p>
            <h2 className="text-3xl font-bold md:text-4xl">From audit to booked calls in 30 days</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.num} className="relative rounded-2xl border border-white/8 bg-white/[0.03] p-6">
                <p className="mb-4 text-5xl font-black text-white/8">{s.num}</p>
                <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────── */}
      <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
        <div className="mb-12 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-400">Packages</p>
          <h2 className="text-3xl font-bold md:text-4xl">Pick your growth level</h2>
          <p className="mx-auto mt-3 max-w-lg text-zinc-400">Simple packages. No fluff. Built around what actually moves the needle for local service brands.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.name}
              className={`relative flex flex-col rounded-2xl border p-6 ${
                s.highlight
                  ? "border-amber-400/50 bg-gradient-to-b from-amber-500/10 to-amber-500/[0.04] shadow-lg shadow-amber-500/10"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              {s.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-amber-400/50 bg-amber-500 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">
                  Most Popular
                </div>
              )}
              <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">{s.badge}</p>
              <h3 className="mt-1.5 text-xl font-bold text-white">{s.name}</h3>
              <p className="mt-0.5 text-2xl font-bold text-amber-300">{s.price}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{s.tagline}</p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-zinc-300">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link
                  href="/cozy-booking"
                  className={`block w-full rounded-xl py-3 text-center text-sm font-semibold transition-all ${
                    s.highlight
                      ? "bg-amber-500 text-black hover:bg-amber-400"
                      : "border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10"
                  }`}
                >
                  {s.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-t border-white/8 py-24">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(245,158,11,0.18) 0%, transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-400">Ready to grow?</p>
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Let&apos;s turn your social into a lead machine.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-zinc-400">
            Book a free 30-minute consultation. We&apos;ll review your current presence and show you exactly what needs to change — no pressure, no pitch.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/cozy-booking"
              className="group inline-flex items-center gap-2 rounded-full bg-amber-500 px-8 py-4 text-sm font-semibold text-black shadow-lg shadow-amber-500/30 transition-all hover:bg-amber-400"
            >
              Book a Free Consultation
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-200"
            >
              See all packages
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
