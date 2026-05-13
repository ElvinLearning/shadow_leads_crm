import Image from "next/image";
import Link from "next/link";
import { createPublicLeadInquiry } from "@/actions/tracker";
import CozyAuditPopup from "@/components/cozy-audit-popup";

type Service = { title: string; desc: string };

const services: Service[] = [
  { title: "Marketing Tools Stack", desc: "Templates, caption frameworks, CTA blocks, and promo assets your team can use immediately." },
  { title: "Growth Analysis + Optimization", desc: "Practical analysis of your current funnel and content so you know what to improve next." },
  { title: "Website + Booking Conversion Work", desc: "We clean up the path from click to booked client so your traffic converts better." },
];

const process = [
  { title: "1) Free 3-point audit", body: "We review your current traffic path, offer clarity, and conversion leaks." },
  { title: "2) Build your Cozy Growth Stack", body: "We install the right marketing tools and tune your message + conversion flow." },
  { title: "3) Scale with repeatable assets", body: "You get a cleaner system that keeps working across campaigns and platforms." },
];

const outcomes = [
  "More leads and booked appointments from existing traffic",
  "Cleaner offers and stronger conversion messaging",
  "Less guessing thanks to clear performance analysis",
  "A reusable template toolkit your team can execute fast",
];

export default function CozyPublicPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative overflow-hidden border-b border-amber-300/20 bg-gradient-to-br from-amber-900/30 via-zinc-900 to-zinc-950">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #f59e0b 0, transparent 40%), radial-gradient(circle at 80% 30%, #fb7185 0, transparent 35%)" }} />
        <div className="relative mx-auto max-w-6xl px-6 py-20 text-center">
          <div className="mx-auto mb-4 flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
            <Image src="/brand/cozy-digital-logo.jpg" alt="Cozy Digital logo" width={44} height={44} className="rounded-xl border border-white/10 bg-white/5" />
            <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital</p>
          </div>
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">Our unique mechanism: marketing tools + analysis that help your business expand.</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base text-zinc-200 md:text-lg">We combine practical tools, clear analysis, and conversion-focused implementation so growth is faster and less random.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="https://cozydigital.org/services" className="btn btn-primary">Start a Service Plan</a>
            <a href="https://cozydigital.org/templates" className="btn">Get Template Package</a>
            <Link href="/client-flow-system" className="btn">See Unique Mechanism</Link>
          </div>
          <div className="mx-auto mt-5 grid w-full max-w-3xl gap-2 rounded-xl border border-amber-300/20 bg-black/20 p-3 text-sm text-zinc-200 md:grid-cols-3">
            <p>🎁 Free template package with service signup</p>
            <p>🧠 Analysis-backed optimization</p>
            <p>⚡ Standalone templates available</p>
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-zinc-300">Best for brands that want practical marketing execution and cleaner conversion systems.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="rounded-2xl border border-amber-300/20 bg-black/20 p-4 md:p-6">
          <div className="mb-4 text-center">
            <h2 className="text-2xl font-semibold">The Cozy Growth Stack</h2>
            <p className="mt-1 text-sm text-zinc-300">Tools + analysis + implementation built to improve real business outcomes.</p>
          </div>
          <video className="h-auto w-full rounded-xl border border-white/10" controls preload="metadata" poster="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80">
            <source src="/cozy-ad.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <h2 className="text-center text-2xl font-semibold">What this helps fix</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {outcomes.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-black/20 p-5 text-center text-zinc-200">{item}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <h2 className="text-center text-2xl font-semibold">What’s included</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-amber-300/20 bg-black/20 p-5 text-center">
              <p className="text-lg font-semibold">{s.title}</p>
              <p className="mt-2 text-sm text-zinc-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <h2 className="text-center text-2xl font-semibold">How it works</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {process.map((step) => (
            <div key={step.title} className="rounded-2xl border border-white/10 bg-black/20 p-5 text-center">
              <p className="text-base font-semibold">{step.title}</p>
              <p className="mt-2 text-sm text-zinc-300">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <div className="rounded-2xl border border-indigo-300/20 bg-black/20 p-8">
          <h3 className="text-center text-2xl font-semibold">New Client Onboarding Call</h3>
          <p className="mx-auto mt-2 max-w-2xl text-center text-zinc-300">Book your onboarding session directly with our Calendly scheduler.</p>
          <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
            <iframe
              src="https://calendly.com/elvinqmclaughlin/30min?hide_gdpr_banner=1"
              title="Cozy Digital Onboarding"
              className="h-[760px] w-full"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-amber-300/20 bg-black/20 p-8 text-center">
          <h3 className="text-2xl font-semibold">Pick your path</h3>
          <p className="mx-auto mt-2 max-w-2xl text-zinc-300">Get the full service (includes free Template Package) or buy the Template Package separately and execute immediately.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="https://cozydigital.org/services" className="btn btn-primary">Service + Free Templates</a>
            <a href="https://cozydigital.org/templates" className="btn">Template Package Only</a>
            <Link href="/client-flow-system" className="btn">See Unique Mechanism</Link>
          </div>
          <p className="mt-4 text-sm text-zinc-400">hello@cozydigital.org · Chicago, IL</p>
        </div>
      </section>

      <CozyAuditPopup>
        <div className="rounded-2xl border border-amber-300/20 bg-zinc-950/95 p-6 text-center text-zinc-100 shadow-2xl">
          <h3 className="text-2xl font-semibold">Want a free growth audit?</h3>
          <p className="mx-auto mt-2 max-w-2xl text-zinc-300">Send your details and we’ll return a free 3-point review of your offer, conversion flow, and expansion opportunities.</p>
          <form action={createPublicLeadInquiry} className="mx-auto mt-6 grid max-w-3xl gap-3 text-left md:grid-cols-2">
            <input name="name" className="input" placeholder="Your name" />
            <input name="business" className="input" placeholder="Business name" required />
            <input name="contactEmail" className="input" type="email" placeholder="Email" />
            <input name="contactPhone" className="input" placeholder="Phone" />
            <input name="website" className="input md:col-span-2" placeholder="Website or main social link" />
            <textarea name="message" className="input md:col-span-2" rows={3} placeholder="What growth or conversion problem do you want help with?" />
            <button type="submit" className="btn btn-primary md:col-span-2">Request Free Growth Audit</button>
          </form>
        </div>
      </CozyAuditPopup>
    </main>
  );
}
