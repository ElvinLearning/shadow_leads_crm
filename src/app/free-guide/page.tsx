"use client";

import Image from "next/image";
import { useState } from "react";

const tips = [
  { n: 1, title: "Your website isn't converting visitors into leads", desc: "Traffic means nothing if people leave without taking action. Most small business websites have no clear CTA, slow load times, or look broken on mobile." },
  { n: 2, title: "You have no system to capture leads consistently", desc: "If someone visits and leaves, you've lost them forever — unless you capture their info. No form, no email list, no follow-up = no pipeline." },
  { n: 3, title: "You're invisible on Google (local SEO is broken)", desc: "When someone Googles your service + city, do you show up? An incomplete Google Business profile and zero local SEO hands business to competitors." },
  { n: 4, title: "Your social media has no strategy behind it", desc: "Posting randomly without a plan doesn't grow a business. Every post should have a purpose tied to a real business goal." },
  { n: 5, title: "You're not running paid ads — or running them wrong", desc: "Organic reach is near zero on most platforms. Without targeted Meta or Google ads, you're relying on luck." },
  { n: 6, title: "You have no follow-up sequence for new leads", desc: "Most sales happen after 5+ touchpoints. No automated email or SMS follow-up = money left on the table every day." },
  { n: 7, title: "Your Google Business profile is incomplete", desc: "Missing hours, no photos, no review responses — all red flags to customers and Google's local ranking algorithm." },
  { n: 8, title: "You're not consistently reaching new audiences", desc: "Relying only on word of mouth is a growth ceiling. Without a system to reach cold audiences, you can't scale beyond your network." },
  { n: 9, title: "Your brand looks inconsistent across platforms", desc: "Different logos, colors, and messaging across your website, Instagram, and Google profile erodes trust — even if your service is excellent." },
  { n: 10, title: "You have no data telling you what's actually working", desc: "If you're not tracking where leads come from or which ads convert, you're flying blind with every dollar you spend." },
];

const whoCards = [
  { icon: "✂️", label: "Barbershops & Salons", desc: "Ready to fill the calendar and stop relying on walk-ins." },
  { icon: "🛍️", label: "Boutiques & Sellers", desc: "Etsy shops, handmade goods, and local product businesses." },
  { icon: "💼", label: "Service Businesses", desc: "Coaches, consultants, and local providers wanting more leads." },
  { icon: "📍", label: "Local Businesses", desc: "Brick-and-mortar shops that need a stronger online presence." },
];

export default function FreeGuidePage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // TODO: wire to email platform (ConvertKit, Mailchimp, etc.)
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-amber-300/20 bg-gradient-to-br from-amber-900/20 via-zinc-900/80 to-zinc-950 py-16 text-center">
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle at 15% 20%, #f59e0b 0, transparent 40%), radial-gradient(circle at 85% 30%, #a855f7 0, transparent 35%)" }}
        />
        <div className="relative mx-auto max-w-3xl px-6">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-300">
            Free Guide — Instant Download
          </div>
          <h1 className="mt-2 text-4xl font-black leading-tight text-white md:text-5xl">
            The <span className="text-amber-400">10 Reasons</span> Your Business<br className="hidden md:block" /> Isn&apos;t Growing Online
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-zinc-300">
            Most small businesses are leaving money on the table without knowing it. This free guide shows you exactly where growth is leaking — and how to fix it.
          </p>
          <div className="mt-6 text-2xl text-amber-400 animate-bounce">↓</div>
        </div>
      </section>

      {/* ── Opt-in form ── */}
      <section className="mx-auto -mt-6 max-w-lg px-4 pb-10 relative z-10">
        <div className="rounded-2xl border border-white/10 bg-zinc-900 p-7 shadow-2xl">
          {!submitted ? (
            <>
              <h2 className="text-center text-xl font-bold text-white">Get Your Free Guide</h2>
              <p className="mt-1 text-center text-sm text-zinc-400">Enter your info and we&apos;ll send it straight to your inbox.</p>
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-zinc-300">First Name</label>
                  <input name="firstName" type="text" placeholder="John" required className="w-full rounded-xl border border-white/10 bg-zinc-800 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-amber-400 transition-colors" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-zinc-300">Email Address</label>
                  <input name="email" type="email" placeholder="john@yourbusiness.com" required className="w-full rounded-xl border border-white/10 bg-zinc-800 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-amber-400 transition-colors" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-zinc-300">Business Name <span className="font-normal text-zinc-500">(optional)</span></label>
                  <input name="bizName" type="text" placeholder="Your Business" className="w-full rounded-xl border border-white/10 bg-zinc-800 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-amber-400 transition-colors" />
                </div>
                <button type="submit" disabled={loading} className="btn btn-primary w-full py-3 text-sm font-bold disabled:opacity-60">
                  {loading ? "Sending…" : "Send Me the Free Guide →"}
                </button>
                <p className="text-center text-xs text-zinc-500">No spam. Unsubscribe anytime.</p>
              </form>
            </>
          ) : (
            <div className="py-4 text-center">
              <div className="mb-3 text-5xl">✅</div>
              <h3 className="text-xl font-bold text-white">You&apos;re in! Your guide is ready.</h3>
              <p className="mt-2 text-sm text-zinc-400">We&apos;ll also reach out personally to see how we can help grow your business.</p>
              <a
                href="/guide-printable"
                target="_blank"
                className="btn btn-primary mt-5 inline-block px-6 py-3 text-sm font-bold"
              >
                Download the Guide →
              </a>
            </div>
          )}
        </div>
      </section>

      {/* ── What's inside ── */}
      <section className="mx-auto max-w-3xl px-6 pb-16">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-400">What&apos;s inside</p>
        <h2 className="mt-2 text-2xl font-bold text-white">Here&apos;s what the guide covers:</h2>

        <div className="mt-6 rounded-2xl border border-white/10 bg-zinc-900 p-6">
          <p className="mb-4 text-sm font-bold text-amber-300">Top 10 Reasons Your Business Isn&apos;t Growing Online</p>
          <div className="space-y-3">
            {tips.map((tip) => (
              <div key={tip.n} className="flex items-start gap-3 border-b border-white/5 pb-3 last:border-0 last:pb-0">
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-amber-400 text-xs font-black text-zinc-900">
                  {tip.n}
                </span>
                <div>
                  <p className="text-sm font-semibold text-zinc-100">{tip.title}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Who it's for */}
        <p className="mt-10 text-xs font-bold uppercase tracking-widest text-amber-400">Who this is for</p>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {whoCards.map((c) => (
            <div key={c.label} className="rounded-xl border border-white/10 bg-zinc-900 p-4">
              <div className="mb-2 text-2xl">{c.icon}</div>
              <p className="text-sm font-bold text-zinc-100">{c.label}</p>
              <p className="mt-1 text-xs text-zinc-400">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Social proof ── */}
      <section className="border-t border-white/10 bg-zinc-900/50 py-12">
        <div className="mx-auto max-w-3xl px-6">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { quote: "Cozy Digital completely transformed how we get clients online. Within 60 days of launching our Meta ads, we doubled our leads.", author: "Marcus T., Service Business Owner" },
              { quote: "I had no idea my Google profile was costing me customers. They fixed it in a week and I started getting calls immediately.", author: "Simone R., Local Boutique" },
              { quote: "Finally a team that actually explains what they're doing. My traffic went up 3x after they ran our first Google campaign.", author: "Priya M., Handmade Goods Seller" },
            ].map((t) => (
              <div key={t.author} className="rounded-2xl border border-white/10 bg-zinc-900 p-5">
                <div className="mb-2 text-amber-400">★★★★★</div>
                <p className="text-sm italic text-zinc-300">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-3 text-xs font-bold text-zinc-500">— {t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section className="mx-auto max-w-3xl px-6 py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-center">
          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">Who we are</p>
            <h2 className="mt-2 text-2xl font-bold text-white">We&apos;re Cozy Digital</h2>
            <p className="mt-3 text-sm text-zinc-400">We&apos;re Quincy and Kayson — a digital agency built for online businesses that are serious about growing. We keep it real, we keep it cozy, and we get results.</p>
            <ul className="mt-4 space-y-2">
              {["Website design & development", "Meta & Google paid ad campaigns", "Google Business & local SEO", "Lead prospecting & outreach", "Online presence management"].map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-zinc-300">
                  <span className="h-2 w-2 flex-shrink-0 rounded-full bg-amber-400" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-amber-300/20 bg-amber-500/10 p-6 text-center md:w-56">
            <Image src="/brand/cozy-digital-logo.jpg" alt="Cozy Digital" width={56} height={56} className="mx-auto mb-3 rounded-xl" />
            <p className="text-sm font-bold text-white">Ready to stop guessing and start growing?</p>
            <p className="mt-1 text-xs text-zinc-400">Download the free guide and see exactly where your business needs to level up.</p>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="border-t border-amber-300/20 bg-amber-500/10 py-14 text-center">
        <div className="mx-auto max-w-xl px-6">
          <h2 className="text-2xl font-black text-white">Still on the fence?</h2>
          <p className="mt-2 text-sm text-zinc-400">It&apos;s free. It takes 30 seconds. And it could change how you think about your business.</p>
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="btn btn-primary mt-6 inline-block px-8 py-3 font-bold">
            Get the Free Guide →
          </a>
        </div>
      </section>

    </main>
  );
}
