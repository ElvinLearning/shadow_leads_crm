import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cozy Digital | Websites, Content & Lead Systems",
  description:
    "Practical growth systems for businesses, creators, and service brands ready to turn visitors into booked clients.",
};

const services = [
  {
    badge: "STARTER",
    name: "Social Ignite",
    price: "$297/mo",
    tagline: "Built for brands ready to show up consistently and convert attention.",
    items: ["Done-for-you content calendar", "Platform-specific strategy", "Weekly performance review", "Email support"],
    cta: "Get Started",
    highlight: false,
  },
  {
    badge: "RECOMMENDED",
    name: "Growth Partner",
    price: "$497/mo",
    tagline: "Turn social traffic, website views, and attention into a cleaner lead path.",
    items: ["Everything in Social Ignite", "4 branded video clips per month", "Ad creative grading", "Priority turnaround"],
    cta: "Book a Free Consultation",
    highlight: true,
  },
  {
    badge: "FULL SCALE",
    name: "Elite Retainer",
    price: "$797/mo",
    tagline: "A full growth system. We run the strategy, you run the business.",
    items: ["Everything in Growth Partner", "8 branded video clips per month", "Weekly ad + content optimization", "Monthly strategy review"],
    cta: "Let's Talk",
    highlight: false,
  },
];

const features = [
  {
    label: "Website & Landing Pages",
    desc: "Sharpen your homepage, clarify the offer, and create flows that answer visitor questions instantly.",
  },
  {
    label: "Content Engine",
    desc: "Organize ideas into pillars, hooks, captions, and rhythms so content supports offers without burnout.",
  },
  {
    label: "Booking & Inquiry Paths",
    desc: "Fix booking pages, inquiry forms, and social CTAs so interested people actually become leads.",
  },
];

const questionCards = [
  {
    q: "Why are people viewing my page but not booking?",
    a: "Usually it's friction. The CTA is buried, the offer isn't clear in 5 seconds, or there's no obvious next step. We map the path a real customer takes and fix where they drop.",
    image: "/images/questions/headshot-1.jpg",
    alt: "Smiling business owner headshot",
    name: "Maya",
  },
  {
    q: "I'm posting consistently. Why isn't anything converting?",
    a: "Posting and selling are two different jobs. Content has to lead somewhere. We connect your posts to a clear booking or inquiry path so attention turns into action.",
    image: "/images/questions/headshot-4.jpg",
    alt: "Smiling founder headshot",
    name: "Jordan",
  },
  {
    q: "Do I need a whole new website?",
    a: "Almost never. The homepage, offer, and CTA do 80% of the work. We tighten those first before touching anything else.",
    image: "/images/questions/headshot-2.jpg",
    alt: "Smiling operator headshot",
    name: "Ari",
  },
  {
    q: "My competitor's Instagram looks way more polished. How?",
    a: "Templates and consistency. They're not better at design, they just use the same look every post. We give you the same setup so your feed looks intentional in a week.",
    image: "/images/questions/headshot-6.jpg",
    alt: "Smiling creator headshot",
    name: "Nina",
  },
  {
    q: "I don't have time to post every day.",
    a: "You shouldn't have to. We build a posting rhythm that works in batches so one hour of work covers a week of content.",
    image: "/images/questions/headshot-3.jpg",
    alt: "Smiling service owner headshot",
    name: "Chris",
  },
  {
    q: "Is this worth it for a small shop?",
    a: "Start with templates ($20-$40 on Etsy). Test the look. If it works, scale up to a package. No reason to spend more before you see results.",
    image: "/images/questions/headshot-5.jpg",
    alt: "Smiling local business owner headshot",
    name: "Elena",
  },
  {
    q: "How fast will I see results?",
    a: "Booking and inquiry flow can shift in 2-4 weeks. Real growth in followers and content traction is 60-90 days minimum. Anyone promising faster is lying.",
    image: "/images/questions/headshot-1.jpg",
    alt: "Smiling business owner headshot",
    name: "Sam",
  },
  {
    q: "What happens on the free audit?",
    a: "30 minutes. We screen-share your site and socials, point out the top 3 friction points, and show what we'd fix first. You leave with notes whether you hire us or not.",
    image: "/images/questions/headshot-4.jpg",
    alt: "Smiling founder headshot",
    name: "Taylor",
  },
];

const processSteps = [
  { num: "01", title: "Audit", body: "We review your website, social presence, and booking path like a customer would." },
  { num: "02", title: "Build", body: "We map the pages, content rhythms, and CTAs that make the next step obvious." },
  { num: "03", title: "Launch", body: "We execute improvements and keep tightening based on real responses, not guesses." },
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
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* ─── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-6 pt-32 pb-20 text-center md:pt-40 md:pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.15),transparent)]" />

        <div className="relative mx-auto max-w-4xl">
          <Link href="/free-audit" className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-200 hover:bg-cyan-500/20">
            Free first-impression audit
            <span aria-hidden="true">→</span>
          </Link>

          <h1 className="mx-auto max-w-3xl text-5xl font-black leading-[0.98] tracking-tight text-white md:text-7xl">
            Turn first-time visitors into{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 bg-clip-text text-transparent">booked clients.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
            Practical growth systems for businesses, creators, and service brands ready to get the internet working.
          </p>

          <div className="mt-10 flex justify-center">
            <Link href="/cozy-booking" className="group rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-9 py-4 text-sm font-bold text-white shadow-xl shadow-cyan-900/25 hover:from-cyan-400 hover:via-blue-500 hover:to-fuchsia-500">
              Book a Free Consultation
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── QUESTIONS ────────────────────────────────────── */}
      <section className="relative overflow-hidden border-y border-white/[0.06] bg-white/[0.02] py-20">
        <style>{`
          @keyframes questions-marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .questions-track {
            animation: questions-marquee 70s linear infinite;
          }
          .questions-marquee:hover .questions-track {
            animation-play-state: paused;
          }
          @media (prefers-reduced-motion: reduce) {
            .questions-track {
              animation: none;
              flex-wrap: wrap;
              justify-content: center;
            }
          }
        `}</style>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_30%,rgba(34,211,238,0.13),transparent_30%),radial-gradient(circle_at_85%_70%,rgba(217,70,239,0.12),transparent_34%)]" />
        <div className="relative mx-auto mb-12 max-w-4xl px-6 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cyan-400">Questions we hear every week</p>
          <h2 className="text-3xl font-black text-white md:text-5xl">The same leaks show up before the sale does.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Owners usually know something is off. We match the question to the path, then clean up the step that keeps people from booking.
          </p>
        </div>

        <div className="questions-marquee relative flex overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-zinc-950 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-zinc-950 to-transparent" />
          <div className="questions-track flex w-max gap-5 px-5">
            {[...questionCards, ...questionCards].map((item, index) => (
              <article
                key={`${item.q}-${index}`}
                className="w-[min(84vw,430px)] shrink-0 rounded-3xl border border-white/10 bg-zinc-950/90 p-6 shadow-2xl shadow-black/25 backdrop-blur"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div
                    aria-label={item.alt}
                    role="img"
                    className="h-16 w-16 shrink-0 rounded-full border-2 border-cyan-300/60 bg-zinc-900 bg-cover bg-center shadow-lg shadow-cyan-950/30"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-black text-cyan-200">{item.name}</p>
                    <p className="mt-1 text-xs text-zinc-500">asked about website • social • booking</p>
                  </div>
                </div>
                <blockquote>
                  <p className="text-xl font-black leading-tight text-white">“{item.q}”</p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">{item.a}</p>
                </blockquote>
                <div className="mt-6 h-px bg-gradient-to-r from-cyan-300/60 via-blue-500/30 to-fuchsia-500/40" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CAPABILITIES ─────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="mx-auto mb-14 max-w-5xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cyan-400">Capabilities</p>
            <h2 className="text-4xl font-black text-white md:text-5xl">Fix the leaks, then grow.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <div key={f.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                <h3 className="text-xl font-black text-white">{f.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PACKAGES ─────────────────────────────────────── */}
      <section id="packages" className="scroll-mt-20 border-y border-white/[0.06] bg-white/[0.02] py-20 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cyan-400">Packages</p>
            <h2 className="text-4xl font-black text-white md:text-5xl">Pick your pace</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">Simple pricing. No lock-ins. Built around what actually moves your needle.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3 items-start">
            {services.map((s) => (
              <div
                key={s.name}
                className={`flex flex-col rounded-3xl border p-8 ${
                  s.highlight
                    ? "border-cyan-300/40 bg-cyan-500/[0.04] shadow-lg shadow-cyan-950/15"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">{s.badge}</p>
                  <p className="text-xl font-black text-white">{s.price}</p>
                </div>
                <h3 className="text-2xl font-black text-white">{s.name}</h3>
                <p className="mt-3 text-sm text-zinc-400 min-h-[40px]">{s.tagline}</p>
                <ul className="my-6 space-y-3 flex-1">
                  {s.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-zinc-300">
                      <span className="text-cyan-400">✓</span> {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/cozy-booking"
                  className={`w-full rounded-xl py-3.5 text-sm font-bold text-center transition-colors ${
                    s.highlight
                      ? "bg-white text-black hover:bg-zinc-200"
                      : "border border-white/20 text-white hover:bg-white/10"
                  }`}
                >
                  {s.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS ──────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cyan-400">How it works</p>
            <h2 className="text-4xl font-black text-white md:text-5xl">Three steps to momentum.</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {processSteps.map((step) => (
              <div key={step.num} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="mb-3 block text-3xl font-black text-zinc-700">{step.num}</span>
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ────────────────────────────────────── */}
      <section className="py-32 px-6 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-black text-white md:text-6xl">Ready to clean up the noise?</h2>
          <p className="mt-6 text-zinc-400 text-lg">
            See what&apos;s blocking trust and bookings before you spend another dollar.
          </p>
          <div className="mt-10 flex justify-center">
            <Link href="/cozy-booking" className="group rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-10 py-4 text-base font-bold text-white shadow-xl shadow-cyan-900/25 hover:from-cyan-400 hover:via-blue-500 hover:to-fuchsia-500">
              Book a Free Consultation
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
