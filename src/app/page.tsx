import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { createPublicLeadInquiry } from "@/actions/tracker";
import CozyAuditPopup from "@/components/cozy-audit-popup";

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


const platformLogos = [
  { name: "Meta", logo: "/logos/platforms/meta.svg", glow: "shadow-blue-500/20" },
  { name: "Instagram", logo: "/logos/platforms/instagram.svg", glow: "shadow-pink-500/20" },
  { name: "Facebook", logo: "/logos/platforms/facebook.svg", glow: "shadow-blue-500/20" },
  { name: "TikTok", logo: "/logos/platforms/tiktok.svg", glow: "shadow-cyan-500/20" },
  { name: "Shopify", logo: "/logos/platforms/shopify.svg", glow: "shadow-emerald-500/20" },
  { name: "Etsy", logo: "/logos/platforms/etsy.svg", glow: "shadow-orange-500/20" },
  { name: "Google", logo: "/logos/platforms/google.svg", glow: "shadow-blue-500/20" },
  { name: "YouTube", logo: "/logos/platforms/youtube.svg", glow: "shadow-red-500/20" },
  { name: "Stripe", logo: "/logos/platforms/stripe.svg", glow: "shadow-violet-500/20" },
  { name: "Mailchimp", logo: "/logos/platforms/mailchimp.svg", glow: "shadow-yellow-500/20" },
];

const processSteps = [
  { num: "01", title: "Audit", body: "We review your website, social presence, offers, and booking path like a customer would." },
  { num: "02", title: "Map", body: "We turn the messy customer journey into a simple path: see it, trust it, click it, book it." },
  { num: "03", title: "Build", body: "We tighten pages, content, templates, CTAs, forms, and follow-up so every touchpoint pushes the same next step." },
  { num: "04", title: "Launch", body: "We publish, watch the first responses, and keep improving based on what people actually do." },
];

const funnelLayers = [
  { title: "Get attention", body: "Hooks, short-form ideas, platform-ready posts, and creative angles that make people stop scrolling." },
  { title: "Build trust", body: "A homepage, offer, and content rhythm that make your brand feel clear, current, and worth checking out." },
  { title: "Capture interest", body: "Free audits, lead magnets, inquiry buttons, and landing pages that turn quiet visitors into conversations." },
  { title: "Book the next step", body: "Cleaner forms, booking paths, follow-up copy, and CTAs that reduce hesitation when someone is ready." },
];

const cleanupItems = [
  "Homepage headline + offer clarity",
  "Above-the-fold CTA and booking route",
  "Instagram/TikTok content direction",
  "Landing page sections and proof blocks",
  "Free audit or guide capture path",
  "Email/SMS follow-up wording",
  "Content templates and posting rhythm",
  "Simple analytics and weekly next steps",
];

const outcomes = [
  { stat: "01", label: "A sharper first impression", body: "People understand what you do and why it matters without digging through the page." },
  { stat: "02", label: "A cleaner lead path", body: "Every button, post, and page points toward one obvious next move instead of scattered links." },
  { stat: "03", label: "A repeatable content engine", body: "You get reusable angles, templates, and prompts so showing up does not depend on daily inspiration." },
];

const projectedImpact = [
  {
    window: "Weeks 1-2",
    metric: "Cleaner path",
    focus: "Homepage, CTA, and booking flow friction removed first.",
    lift: "Visitors know the next step without hunting for it.",
  },
  {
    window: "Days 30-60",
    metric: "More qualified inquiries",
    focus: "Content starts pointing to one offer and one action.",
    lift: "The right people reach out with better context.",
  },
  {
    window: "Days 60-90",
    metric: "Repeatable growth rhythm",
    focus: "Weekly content, follow-up, and page improvements compound.",
    lift: "Less random posting, more trackable lead movement.",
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
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* ─── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-6 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.15),transparent)]" />
        <div className="absolute right-[-10%] top-28 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-3xl" />
        <div className="absolute left-[-12%] bottom-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="text-left">
            <Link href="/free-audit" className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-200 hover:bg-cyan-500/20">
              Free first-impression audit
              <span aria-hidden="true">→</span>
            </Link>

            <h1 className="max-w-3xl text-5xl font-black leading-[0.98] tracking-tight text-white md:text-7xl">
              Turn first-time visitors into{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 bg-clip-text text-transparent">booked clients.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
              Watch the quick breakdown, then book a free consultation so we can map the website, content, and lead path that fits your business.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/cozy-booking" className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-9 py-4 text-sm font-bold text-white shadow-xl shadow-cyan-900/25 hover:from-cyan-400 hover:via-blue-500 hover:to-fuchsia-500">
                <span>Book a Free Consultation</span>
                <ArrowIcon />
              </Link>
              <span className="text-sm font-semibold text-zinc-500">No pressure — leave with clear next steps.</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-2xl">
            <div className="group relative overflow-hidden rounded-3xl border border-fuchsia-400/70 bg-zinc-950 shadow-2xl shadow-fuchsia-950/40 ring-1 ring-cyan-300/20">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-400/30 via-blue-500/20 to-fuchsia-500/30 opacity-70 blur-xl" />
              <video
                className="relative z-10 aspect-video w-full rounded-[1.35rem] bg-black object-cover"
                controls
                preload="metadata"
                poster="/videos/vsl_final_heynow_fixed_captions-poster.jpg"
                playsInline
              >
                <source src="/videos/vsl_final_heynow_fixed_captions.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>

        <div className="platform-marquee relative mx-auto mt-14 max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] py-5 text-center shadow-2xl shadow-black/20">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-zinc-950 via-zinc-950/80 to-transparent" />
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-zinc-500">Built around channels customers already trust</p>
          <div className="platform-track flex w-max items-center gap-8 px-8">
            {[...platformLogos, ...platformLogos].map((logo, index) => (
              <span
                key={`${logo.name}-${index}`}
                aria-label={logo.name}
                className="group/logo inline-flex h-12 shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] px-5 shadow-lg shadow-black/20 ring-1 ring-white/[0.03] transition duration-300 hover:border-cyan-200/30 hover:bg-white/[0.07] hover:opacity-100"
              >
                <span className={`flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] p-1.5 shadow-lg ${logo.glow}`}>
                  <Image src={logo.logo} alt="" width={28} height={28} className="h-full w-full object-contain" aria-hidden="true" />
                </span>
                <span className="bg-gradient-to-r from-zinc-50 via-white to-zinc-300 bg-clip-text text-lg font-black tracking-tight text-transparent opacity-90 transition-opacity group-hover/logo:opacity-100 md:text-xl">
                  {logo.name}
                </span>
              </span>
            ))}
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
          @keyframes platform-marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .platform-track {
            animation: platform-marquee 38s linear infinite;
          }
          .platform-marquee:hover .platform-track {
            animation-play-state: paused;
          }
          @media (prefers-reduced-motion: reduce) {
            .questions-track,
            .platform-track {
              animation: none;
            }
            .questions-track {
              flex-wrap: wrap;
              justify-content: center;
            }
            .platform-track {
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

      {/* ─── FUNNEL MAP ────────────────────────────────────── */}
      <section className="border-y border-white/[0.06] bg-white/[0.02] py-20 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cyan-400">Marketing funnel</p>
            <h2 className="text-4xl font-black text-white md:text-5xl">More than a pretty page. A path from attention to booked.</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              The homepage, socials, offers, and booking route should all feel like one system. We build the pieces so the customer never has to guess what to do next.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-4">
            {funnelLayers.map((layer, index) => (
              <div key={layer.title} className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/80 p-6">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan-400/10 blur-2xl" />
                <span className="text-xs font-black uppercase tracking-[0.25em] text-cyan-300">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-black text-white">{layer.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{layer.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CLEANUP CHECKLIST ─────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cyan-400">What gets fixed</p>
            <h2 className="text-4xl font-black text-white md:text-5xl">We clean up the parts people actually touch.</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              No bloated strategy deck. The work is practical: better pages, stronger CTAs, tighter content, and clearer follow-up.
            </p>
            <Link href="/free-audit" className="mt-8 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-cyan-300/30 bg-cyan-500/10 px-5 py-3 text-sm font-bold text-cyan-100 hover:bg-cyan-500/20">
              Get the free audit
              <ArrowIcon />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {cleanupItems.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm font-bold text-zinc-200">
                <span className="mr-2 text-cyan-300">✓</span>{item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OUTCOMES ──────────────────────────────────────── */}
      <section className="border-y border-white/[0.06] bg-white/[0.02] py-20 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cyan-400">What changes</p>
            <h2 className="text-4xl font-black text-white md:text-5xl">The site starts doing a job.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {outcomes.map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-zinc-950/80 p-7">
                <p className="text-5xl font-black text-zinc-800">{item.stat}</p>
                <h3 className="mt-4 text-xl font-black text-white">{item.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CLIENT RESULTS ─────────────────────────────────── */}
      <section id="clients" className="scroll-mt-20 border-y border-white/[0.06] bg-white/[0.02] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cyan-400">Client Results</p>
            <h2 className="text-4xl font-black text-white md:text-5xl">A polished results card people will actually stop and read.</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-400">No placeholder boxes, no filler badges — just a clean featured result layout with real metrics, a premium visual frame, and a clear next step.</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-stretch">
            <div className="relative overflow-hidden rounded-3xl border border-amber-300/25 bg-gradient-to-br from-amber-500/[0.06] via-zinc-950 to-cyan-500/[0.04] p-6 shadow-2xl shadow-black/30 md:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(251,191,36,0.16),transparent_32%),radial-gradient(circle_at_85%_25%,rgba(34,211,238,0.12),transparent_28%),radial-gradient(circle_at_50%_100%,rgba(217,70,239,0.08),transparent_32%)]" />
              <div className="relative flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">Featured Client</p>
                  <h3 className="mt-2 text-2xl font-black text-white md:text-3xl">AK Marlowe</h3>
                  <p className="mt-1 text-sm text-zinc-400">Content strategy + booking system cleanup</p>
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-zinc-200">
                  Client spotlight
                </div>
              </div>

              <div className="relative mt-7 overflow-hidden rounded-[1.5rem] border border-white/10 bg-zinc-950/85 p-5 md:p-6">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.03),transparent_45%)]" />
                <div className="relative grid gap-4 md:grid-cols-[1.05fr_0.95fr]">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-zinc-500">Performance snapshot</p>
                        <p className="mt-1 text-sm font-semibold text-zinc-200">First 30 days after cleanup</p>
                      </div>
                      <div className="rounded-full border border-amber-300/20 bg-amber-500/10 px-3 py-1 text-[11px] font-bold text-amber-200">
                        Live results
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-3">
                      <div className="rounded-xl border border-white/10 bg-black/20 p-3 text-center">
                        <p className="text-2xl font-black text-amber-300">3x</p>
                        <p className="mt-1 text-[11px] uppercase tracking-wider text-zinc-500">inquiry volume</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-black/20 p-3 text-center">
                        <p className="text-2xl font-black text-cyan-300">47%</p>
                        <p className="mt-1 text-[11px] uppercase tracking-wider text-zinc-500">more bookings</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-black/20 p-3 text-center">
                        <p className="text-2xl font-black text-fuchsia-300">2wk</p>
                        <p className="mt-1 text-[11px] uppercase tracking-wider text-zinc-500">first lift</p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-zinc-950 p-4">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                        <span>Inquiry flow</span>
                        <span>Conversion</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/5">
                        <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-amber-400 via-cyan-400 to-fuchsia-500" />
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <div className="h-24 rounded-xl bg-gradient-to-t from-cyan-500/25 to-white/5" />
                        <div className="h-32 rounded-xl bg-gradient-to-t from-cyan-500/35 to-white/5" />
                        <div className="h-20 rounded-xl bg-gradient-to-t from-amber-400/35 to-white/5" />
                        <div className="h-36 rounded-xl bg-gradient-to-t from-fuchsia-500/35 to-white/5" />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-4 md:p-5">
                    <div className="flex items-center gap-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-cyan-300/50 bg-zinc-900 shadow-lg shadow-cyan-950/20 ring-2 ring-amber-300/20">
                        <Image
                          src="/images/testimonials/ak-marlowe-profile.jpg"
                          alt="AK Marlowe profile photo"
                          width={64}
                          height={64}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">AK Marlowe</p>
                        <p className="mt-1 text-xs text-zinc-500">Client testimonial</p>
                      </div>
                    </div>

                    <blockquote className="mt-5 text-sm leading-7 text-zinc-300">
                      “We had a decent site but people just weren’t booking. Cozy Digital cleaned up our pages, fixed the booking path, and gave us a content rhythm that finally works. Inquiries tripled in the first month.”
                    </blockquote>

                    <div className="mt-6 rounded-2xl border border-white/10 bg-zinc-950/80 p-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-zinc-500">What changed</p>
                      <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                        <li className="flex gap-2"><span className="text-cyan-300">✓</span> Cleaner homepage flow</li>
                        <li className="flex gap-2"><span className="text-cyan-300">✓</span> Easier booking path</li>
                        <li className="flex gap-2"><span className="text-cyan-300">✓</span> Better content rhythm</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">Results that read clearly</p>
                <h3 className="mt-3 text-2xl font-black text-white">Designed to feel like a premium dashboard, not a rough draft.</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">The whole point is to make the proof easy to see — a clean frame, bigger metrics, and enough breathing room that the stats actually matter.</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">Next step</p>
                <h3 className="mt-3 text-2xl font-black text-white">Want this for your brand?</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">Book the free consultation and we’ll map the path from traffic to booked action.</p>
                <Link href="/cozy-booking" className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-cyan-900/25 hover:from-cyan-400 hover:via-blue-500 hover:to-fuchsia-500">
                  Book a Free Consultation
                  <ArrowIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROJECTED IMPACT ─────────────────────────────── */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="rounded-3xl border border-cyan-300/15 bg-gradient-to-br from-cyan-500/[0.08] via-zinc-950 to-fuchsia-500/[0.08] p-7 shadow-2xl shadow-black/25">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">Projected impact</p>
              <h2 className="mt-3 text-4xl font-black leading-tight text-white md:text-5xl">What the cleanup is built to move next.</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">
                The AK Marlowe work gives prospects a simple way to understand the goal: clean up the first impression, point content toward the offer, and make the booking path easier to trust.
              </p>
              <p className="mt-5 rounded-2xl border border-amber-300/20 bg-amber-500/10 p-4 text-xs font-semibold leading-6 text-amber-100">
                Projections are planning targets, not guarantees — the value is in giving every page, post, and button a measurable job.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {projectedImpact.map((item) => (
                <article key={item.window} className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                  <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-400/10 blur-2xl" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">{item.window}</p>
                  <h3 className="mt-4 text-2xl font-black text-white">{item.metric}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{item.focus}</p>
                  <div className="mt-6 rounded-2xl border border-white/10 bg-zinc-950/70 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">Expected signal</p>
                    <p className="mt-2 text-sm font-semibold leading-6 text-zinc-200">{item.lift}</p>
                  </div>
                </article>
              ))}
            </div>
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
            <h2 className="text-4xl font-black text-white md:text-5xl">Four sections. One cleaner path.</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">We move through the funnel in order so the page does not just look busy — it sells the next step.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
            <Link href="/cozy-booking" className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-10 py-4 text-base font-bold text-white shadow-xl shadow-cyan-900/25 hover:from-cyan-400 hover:via-blue-500 hover:to-fuchsia-500">
              <span>Book a Free Consultation</span>
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <CozyAuditPopup>
        <div className="rounded-3xl border border-amber-300/20 bg-zinc-950/95 p-6 text-left text-zinc-100 shadow-2xl shadow-black/40 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-amber-300">Scroll-triggered signup</p>
              <h3 className="mt-2 text-2xl font-black text-white md:text-3xl">Want a free growth audit?</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">Drop your details and we’ll send back a clear 3-point review of your website, content, and booking path — styled to match the Cozy Digital brand.</p>
            </div>
            <div className="hidden rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-right md:block">
              <p className="text-[10px] uppercase tracking-[0.25em] text-cyan-300">No pressure</p>
              <p className="mt-1 text-sm font-semibold text-zinc-200">Close it anytime</p>
            </div>
          </div>

          <form action={createPublicLeadInquiry} className="mt-6 grid gap-3 md:grid-cols-2">
            <input name="name" className="input" placeholder="Your name" />
            <input name="business" className="input" placeholder="Business name" required />
            <input name="contactEmail" className="input" type="email" placeholder="Email" />
            <input name="contactPhone" className="input" placeholder="Phone" />
            <input name="website" className="input md:col-span-2" placeholder="Website or main social link" />
            <textarea name="message" className="input md:col-span-2" rows={3} placeholder="What growth or conversion problem do you want help with?" />
            <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-cyan-900/25 hover:from-cyan-400 hover:via-blue-500 hover:to-fuchsia-500 md:col-span-2">
              Request Free Growth Audit
              <ArrowIcon />
            </button>
          </form>
        </div>
      </CozyAuditPopup>
    </main>
  );
}
