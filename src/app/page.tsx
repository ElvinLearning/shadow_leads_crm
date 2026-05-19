import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cozy Digital | Websites, Content & Lead Systems",
  description: "Cozy Digital helps service brands turn first-time visitors into warmer leads with sharper websites, cleaner content, stronger trust signals, and simple booking paths.",
};

const services = [
  {
    badge: "STARTER",
    name: "Social Ignite",
    price: "$297/mo",
    tagline: "Built for brands ready to show up consistently and start converting attention into action.",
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
    badge: "RECOMMENDED",
    name: "Growth Partner",
    price: "$497/mo",
    tagline: "For brands serious about turning social, website traffic, and attention into a cleaner lead path.",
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

const proofStats = [
  { metric: "30 min", label: "Free audit call to see what is blocking trust, clicks, and bookings" },
  { metric: "3-part", label: "Website, content, and follow-up system built to work together" },
  { metric: "7 days", label: "Clear first-week action plan after onboarding — no wandering around" },
  { metric: "1 path", label: "One focused customer journey from discovery to booked conversation" },
];

const steps = [
  {
    num: "01",
    title: "Audit the first impression",
    body: "We review your website, socials, offer, content, and booking flow like a first-time customer would.",
  },
  {
    num: "02",
    title: "Build the growth path",
    body: "We map the pages, content, CTAs, and follow-up pieces needed to make the business easier to trust and choose.",
  },
  {
    num: "03",
    title: "Launch, measure, tighten",
    body: "We help execute the improvements, watch what people respond to, and keep refining the system.",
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
  { mark: "G", title: "Google-ready", label: "Profile + search basics" },
  { mark: "∞", title: "Meta-ready", label: "FB + IG content flow" },
  { mark: "★", title: "Clarity Audit", label: "Conversion review" },
  { mark: "↗", title: "Lead System", label: "Content to booking path" },
  { mark: "CD", title: "Cozy Digital", label: "Launch partner" },
];

const featureCards = [
  {
    eyebrow: "Website cleanup",
    title: "Make the homepage answer the questions people actually have.",
    body: "Clear headline, stronger offer, simple sections, better mobile flow, and CTAs that do not make visitors guess.",
    points: ["Hero message", "Service breakdown", "Trust blocks", "Mobile polish"],
  },
  {
    eyebrow: "Content engine",
    title: "Turn random posting into a repeatable reason to trust you.",
    body: "We organize ideas into pillars, hooks, captions, and posting rhythm so content supports the offer instead of floating by itself.",
    points: ["Post ideas", "Short-form clips", "Caption angles", "Weekly rhythm"],
  },
  {
    eyebrow: "Lead path",
    title: "Connect attention to the next step before people drift away.",
    body: "Booking pages, inquiry flows, social CTAs, and follow-up prompts that make it easier for interested people to become leads.",
    points: ["Booking CTA", "Inquiry form", "Follow-up copy", "Offer clarity"],
  },
];

const customerJourney = [
  "They find you on Google, Instagram, Facebook, or from a referral.",
  "They land on a page that instantly feels real, clear, and current.",
  "They see proof, photos, services, or content that lowers doubt.",
  "They know exactly what to click, book, ask, or buy next.",
];

const visitorConcerns = [
  {
    quote: "I know my service is good, but online it does not look as polished as it should.",
    response: "We clean up the parts customers judge first: homepage, offer, visuals, social consistency, and CTA flow.",
  },
  {
    quote: "People view my page, but I do not know why they are not reaching out.",
    response: "We look for friction: weak offer clarity, hidden buttons, missing proof, confusing service pages, or no follow-up path.",
  },
  {
    quote: "I need someone who can make this simple and actually help me move.",
    response: "Cozy Digital is built for practical execution: clear plan, clean pages, consistent content, and simple next steps.",
  },
];

const systemFlow = [
  { label: "Find", detail: "Google, social, referral, or ad" },
  { label: "Trust", detail: "Clear site, proof, offer, and visuals" },
  { label: "Act", detail: "Book, ask, buy, or request next step" },
  { label: "Follow up", detail: "Simple response path after interest" },
];

const deliverables = [
  "Homepage or landing page refresh",
  "Social content calendar",
  "Short-form content direction",
  "Booking or inquiry flow cleanup",
  "Google/social profile recommendations",
  "Offer and CTA copy polish",
  "Basic lead follow-up prompts",
  "Monthly performance review",
];

const faqs = [
  {
    q: "Do I need a full rebuild?",
    a: "Not always. Sometimes the best first move is tightening the homepage, CTA, offer, and social path before rebuilding everything.",
  },
  {
    q: "Can you help if my business is not a barbershop or beauty brand?",
    a: "Yes. Cozy Digital is broad enough for local service brands, digital offers, wellness brands, creators, coaches, and small teams that need a stronger online presence.",
  },
  {
    q: "What happens on the free consultation?",
    a: "We review what you have now, point out the biggest friction points, and show what we would fix first. No pressure, no fake urgency.",
  },
  {
    q: "Do you guarantee sales?",
    a: "No. We do not promise outcomes we cannot control. We help improve the pieces that influence trust, clarity, content quality, and conversion flow.",
  },
];

function ArrowIcon() {
  return (
    <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden text-zinc-100">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(34,211,238,0.20) 0%, transparent 58%), radial-gradient(ellipse 58% 36% at 80% 58%, rgba(217,70,239,0.18) 0%, transparent 56%)",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-20 text-center md:pb-28">
          <Link
            href="/free-audit"
            className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-500 px-5 py-2 text-xs font-black uppercase tracking-[0.18em] text-black shadow-xl shadow-amber-500/30 transition-all hover:bg-amber-400 hover:shadow-amber-400/40"
          >
            Free first-impression audit
            <span aria-hidden="true">→</span>
          </Link>

          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Growth partner for service brands + digital offers
          </div>

          <h1 className="mx-auto max-w-5xl text-5xl font-black leading-[0.95] tracking-tight text-white md:text-7xl lg:text-8xl">
            Make your online presence feel impossible to ignore.
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-300 md:text-xl">
            Cozy Digital helps small businesses turn first-time visitors into warmer leads with sharper websites, cleaner content, stronger trust signals, and simple booking paths.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/cozy-booking"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-amber-500 px-10 py-5 text-base font-black text-black shadow-2xl shadow-amber-500/35 ring-4 ring-amber-300/20 transition-all hover:bg-amber-400 hover:shadow-amber-400/40"
            >
              Book a Free Consultation
              <ArrowIcon />
            </Link>
            <Link
              href="#tour"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold text-zinc-200 transition-all hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              See the system
            </Link>
          </div>

          <p className="mt-4 text-xs font-medium uppercase tracking-[0.22em] text-amber-200/75">
            Website • social presence • content • booking flow • lead follow-up
          </p>

          <div className="mx-auto mt-6 flex max-w-xl items-center justify-center gap-4 rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-500/[0.10] via-blue-500/[0.07] to-fuchsia-500/[0.10] px-5 py-4 text-left">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-300/30 bg-gradient-to-br from-cyan-500/15 via-blue-500/10 to-fuchsia-500/15 text-lg font-black text-cyan-100">
              K
            </div>
            <p className="text-sm leading-relaxed text-zinc-300">
              <span className="font-black text-white">Founder-led by Kace.</span> Hands-on website, content, and booking-flow cleanup for local service brands and digital offers.
            </p>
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
                  <span className="mb-2 text-3xl font-black leading-none tracking-tight text-white drop-shadow-[0_0_12px_rgba(251,191,36,0.25)]">
                    {badge.mark}
                  </span>
                  <p className="text-sm font-black leading-none text-white">{badge.title}</p>
                  <div className="my-2 h-px w-full bg-amber-100/35" />
                  <p className="text-[10px] font-bold uppercase leading-tight tracking-wide text-amber-100/85">
                    {badge.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-3">
            {niches.map((n) => (
              <span key={n} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-400">
                {n}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROOF BAR ─────────────────────────────────────────── */}
      <section className="border-y border-white/8 bg-white/[0.025]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-white/8 px-6 py-8 text-center sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {proofStats.map((r) => (
            <div key={r.metric} className="mx-auto w-full max-w-sm px-4 py-4 text-center sm:max-w-none lg:px-7">
              <p className="text-3xl font-black text-amber-300">{r.metric}</p>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-snug text-zinc-400">{r.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TOUR / VIDEO STYLE SECTION ────────────────────────── */}
      <section id="tour" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
        <div className="mb-10 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-400">First-time visitor experience</p>
            <h2 className="text-4xl font-black leading-tight md:text-5xl">
              The site should explain, prove, and guide — before anyone talks to you.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-zinc-400 md:text-lg">
            Inspired by long-scroll sites that educate as you move, Cozy Digital now has a fuller homepage journey: clear positioning, proof-style blocks, process, offers, FAQs, and repeated consultation CTAs.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/70 p-4 shadow-2xl shadow-black/30">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.18),transparent_35%),radial-gradient(circle_at_70%_60%,rgba(217,70,239,0.16),transparent_35%)]" />
            <div className="relative rounded-2xl border border-white/10 bg-black/70 p-6 md:p-8">
              <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Live audit preview</p>
                  <p className="mt-1 text-sm text-zinc-500">What we look for in the first 10 minutes</p>
                </div>
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-400/70" />
                  <span className="h-3 w-3 rounded-full bg-amber-300/70" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Message clarity", "Can a stranger understand the offer in 5 seconds?"],
                  ["Trust signals", "Are reviews, proof, photos, or examples easy to find?"],
                  ["CTA flow", "Is the next step obvious on desktop and mobile?"],
                  ["Content path", "Does social attention lead somewhere useful?"],
                ].map(([title, body]) => (
                  <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-lg font-bold text-white">{title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-amber-300/20 bg-amber-500/[0.07] p-6">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">Why this matters</p>
            <h3 className="mt-3 text-3xl font-black leading-tight text-white">Most people decide fast.</h3>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              A first-time visitor is not reading every word. They are scanning for confidence: does this business look real, current, trustworthy, and easy to contact?
            </p>
            <div className="mt-6 space-y-3">
              {customerJourney.map((item, index) => (
                <div key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-black/25 p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-black text-black">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-zinc-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURE STACK ─────────────────────────────────────── */}
      <section className="border-y border-white/8 bg-white/[0.015] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-400">What Cozy Digital improves</p>
            <h2 className="text-4xl font-black leading-tight md:text-5xl">A long-scroll site needs more than sections. It needs momentum.</h2>
            <p className="mt-4 text-zinc-400">
              Every block should answer a question, reduce doubt, or move the visitor closer to booking.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {featureCards.map((feature) => (
              <div key={feature.title} className="rounded-3xl border border-white/10 bg-black/30 p-6 shadow-xl shadow-black/20">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">{feature.eyebrow}</p>
                <h3 className="mt-4 text-2xl font-black leading-tight text-white">{feature.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">{feature.body}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {feature.points.map((point) => (
                    <span key={point} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300">
                      {point}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SYSTEM FLOW ───────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-400">The Cozy Digital system</p>
            <h2 className="text-4xl font-black leading-tight md:text-5xl">A simple path from attention to action.</h2>
            <p className="mt-5 text-zinc-400">
              The homepage now shows visitors how the pieces connect: discovery, trust, action, and follow-up. That makes the offer feel more tangible than a generic agency promise.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-black/30 p-4 shadow-2xl shadow-black/25">
            <div className="grid gap-3 md:grid-cols-4">
              {systemFlow.map((step, index) => (
                <div key={step.label} className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500 text-sm font-black text-black">
                      {index + 1}
                    </span>
                    {index < systemFlow.length - 1 && <span className="hidden text-amber-300/60 md:block">→</span>}
                  </div>
                  <h3 className="text-lg font-black text-white">{step.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── COMMON OWNER FRUSTRATIONS ─────────────────────────── */}
      <section className="border-y border-white/8 bg-white/[0.015] py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-400">Common owner frustrations</p>
            <h2 className="text-4xl font-black leading-tight md:text-5xl">No fake testimonials — just real problems we built around.</h2>
            <p className="mt-5 text-zinc-400">
              Until approved client testimonials are ready, this section stays honest: it names the common frustrations Cozy Digital is designed to fix.
            </p>
          </div>
          <div className="space-y-4">
            {visitorConcerns.map((item) => (
              <div key={item.quote} className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
                <p className="text-lg font-semibold leading-relaxed text-white">“{item.quote}”</p>
                <p className="mt-4 border-l-2 border-amber-400 pl-4 text-sm leading-relaxed text-zinc-400">{item.response}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ───────────────────────────────────────────── */}
      <section id="how-it-works" className="scroll-mt-20 border-y border-white/8 bg-white/[0.015] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-400">Process</p>
            <h2 className="text-4xl font-black md:text-5xl">From audit to action plan to launch.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.num} className="relative rounded-3xl border border-white/8 bg-white/[0.03] p-7">
                <p className="mb-5 text-6xl font-black text-white/8">{s.num}</p>
                <h3 className="text-xl font-bold text-white">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DELIVERABLES ──────────────────────────────────────── */}
      <section id="resources" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-400">What can be included</p>
            <h2 className="text-4xl font-black leading-tight md:text-5xl">A practical growth stack without agency fluff.</h2>
          </div>
          <Link href="/cozy-booking" className="group inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-black transition-all hover:bg-amber-200">
            Ask what fits your business
            <ArrowIcon />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {deliverables.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-sm font-semibold text-zinc-200">
              <span className="mr-2 text-amber-300">✦</span>
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────── */}
      <section id="services" className="scroll-mt-20 border-y border-white/8 bg-white/[0.015] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-400">Packages</p>
            <h2 className="text-4xl font-black md:text-5xl">Pick your growth level</h2>
            <p className="mx-auto mt-3 max-w-xl text-zinc-400">Simple packages. No fluff. Built around what actually moves the needle for service brands and digital offers.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {services.map((s) => (
              <div
                key={s.name}
                className={`relative flex flex-col rounded-3xl border p-6 ${
                  s.highlight
                    ? "border-amber-400/50 bg-gradient-to-b from-amber-500/10 to-amber-500/[0.04] shadow-lg shadow-amber-500/10"
                    : "border-white/10 bg-white/[0.04]"
                }`}
              >
                {s.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-amber-400/50 bg-amber-500 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">
                    Recommended
                  </div>
                )}
                <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">{s.badge}</p>
                <h3 className="mt-1.5 text-2xl font-black text-white">{s.name}</h3>
                <p className="mt-0.5 text-3xl font-black text-amber-300">{s.price}</p>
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
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-400">Questions first-time visitors ask</p>
          <h2 className="text-4xl font-black md:text-5xl">Clear answers before the call.</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
              <h3 className="text-lg font-bold text-white">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-t border-white/8 py-28">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(245,158,11,0.2) 0%, transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-400">Ready to make the site feel alive?</p>
          <h2 className="text-5xl font-black leading-[0.98] md:text-7xl">
            Let&apos;s turn your first impression into a real growth path.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-zinc-400">
            Book a free 30-minute consultation. We&apos;ll review your current presence and show what needs to change first — no pressure, no fake guarantees.
          </p>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/cozy-booking"
              className="group inline-flex items-center gap-2 rounded-full bg-amber-500 px-9 py-5 text-sm font-black text-black shadow-lg shadow-amber-500/30 transition-all hover:bg-amber-400"
            >
              Book a Free Consultation
              <ArrowIcon />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold text-zinc-300 transition-colors hover:bg-white/10 hover:text-zinc-100"
            >
              See all packages
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
