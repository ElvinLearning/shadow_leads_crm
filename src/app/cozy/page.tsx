import Image from "next/image";
import Link from "next/link";
import { createPublicLeadInquiry } from "@/actions/tracker";
import CozyAuditPopup from "@/components/cozy-audit-popup";

type Service = { title: string; desc: string };

const services: Service[] = [
  { title: "Barbershop Website Build", desc: "A modern booking-focused site built to turn profile traffic into appointments." },
  { title: "Booking Flow Cleanup", desc: "We tighten your booking path so fewer people drop off before they schedule." },
  { title: "Follow-Up + Rebooking System", desc: "Simple automation that helps reduce no-shows and recover missed bookings." },
];

const process = [
  { title: "1) Free 3-point audit", body: "We review your current booking flow, website, and missed revenue opportunities." },
  { title: "2) Build your Cozy Client Flow", body: "We install the landing page, CTA flow, and follow-up system for your shop." },
  { title: "3) Improve booked client flow", body: "You get a cleaner funnel that helps turn more attention into appointments." },
];

const outcomes = [
  "More booked appointments from profile traffic",
  "Cleaner booking flow that feels premium",
  "Fewer missed opportunities from weak follow-up",
  "A barbershop brand that looks more legit online",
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
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">We help barbershops get more booked appointments with a better website and booking flow.</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base text-zinc-200 md:text-lg">Cozy Digital helps barbershops turn profile traffic into real appointments with modern websites, cleaner funnels, and smarter follow-up.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="mailto:hello@cozydigital.org?subject=Barbershop%20Audit%20Request" className="btn btn-primary">Book Free Barbershop Audit</a>
            <Link href="/service" className="btn">See Barbershop Services</Link>
          </div>
          <div className="mx-auto mt-5 grid w-full max-w-3xl gap-2 rounded-xl border border-amber-300/20 bg-black/20 p-3 text-sm text-zinc-200 md:grid-cols-3">
            <p>💈 Built for barbershops</p>
            <p>📍 Chicago-based support</p>
            <p>⚡ Avg response under 24 hours</p>
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-zinc-300">Best for shops that already get attention but want more of that traffic to actually convert into bookings.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="rounded-2xl border border-amber-300/20 bg-black/20 p-4 md:p-6">
          <div className="mb-4 text-center">
            <h2 className="text-2xl font-semibold">The Cozy Client Flow for Barbershops</h2>
            <p className="mt-1 text-sm text-zinc-300">A simple system built to help barbers turn more clicks, views, and profile visits into real appointments.</p>
          </div>
          <video className="h-auto w-full rounded-xl border border-white/10" controls preload="metadata" poster="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80">
            <source src="/cozy-ad.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <h2 className="text-center text-2xl font-semibold">What we help fix</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {outcomes.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-black/20 p-5 text-center text-zinc-200">{item}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex h-56 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-800 p-6 text-center text-zinc-200">Barbershop websites built to look more premium and convert better.</div>
          <div className="flex h-56 items-center justify-center rounded-2xl border border-amber-300/20 bg-gradient-to-br from-amber-900/30 to-zinc-900 p-6 text-center text-zinc-200">Cleaner booking flow from Instagram, profile traffic, and booking links.</div>
          <div className="flex h-56 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900 to-black p-6 text-center text-zinc-200">Simple follow-up systems that help reduce missed appointments and recover drop-offs.</div>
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

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-amber-300/20 bg-black/20 p-8 text-center">
          <h3 className="text-2xl font-semibold">Want a free barbershop booking audit?</h3>
          <p className="mx-auto mt-2 max-w-2xl text-zinc-300">Send your details and we’ll send back a free 3-point review of your current website, booking flow, and missed opportunities.</p>
          <form action={createPublicLeadInquiry} className="mx-auto mt-6 grid max-w-3xl gap-3 text-left md:grid-cols-2">
            <input name="name" className="input" placeholder="Your name" />
            <input name="business" className="input" placeholder="Barbershop name" required />
            <input name="contactEmail" className="input" type="email" placeholder="Email" />
            <input name="contactPhone" className="input" placeholder="Phone" />
            <input name="website" className="input md:col-span-2" placeholder="Website, Booksy, or booking link" />
            <textarea name="message" className="input md:col-span-2" rows={3} placeholder="What booking or no-show problem do you want help with?" />
            <button type="submit" className="btn btn-primary md:col-span-2">Request Free Barbershop Audit</button>
          </form>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a href="mailto:hello@cozydigital.org?subject=Free%20Barbershop%20Audit" className="btn">Email Instead</a>
            <Link href="/service" className="btn">See Barbershop Services</Link>
          </div>
          <p className="mt-4 text-sm text-zinc-400">hello@cozydigital.org · Chicago, IL</p>
        </div>
      </section>

      <CozyAuditPopup>
        <div className="rounded-2xl border border-amber-300/20 bg-zinc-950/95 p-6 text-center text-zinc-100 shadow-2xl">
          <h3 className="text-2xl font-semibold">Want a free barbershop booking audit?</h3>
          <p className="mx-auto mt-2 max-w-2xl text-zinc-300">Send your details and we’ll send back a free 3-point review of your current website, booking flow, and missed opportunities.</p>
          <form action={createPublicLeadInquiry} className="mx-auto mt-6 grid max-w-3xl gap-3 text-left md:grid-cols-2">
            <input name="name" className="input" placeholder="Your name" />
            <input name="business" className="input" placeholder="Barbershop name" required />
            <input name="contactEmail" className="input" type="email" placeholder="Email" />
            <input name="contactPhone" className="input" placeholder="Phone" />
            <input name="website" className="input md:col-span-2" placeholder="Website, Booksy, or booking link" />
            <textarea name="message" className="input md:col-span-2" rows={3} placeholder="What booking or no-show problem do you want help with?" />
            <button type="submit" className="btn btn-primary md:col-span-2">Request Free Barbershop Audit</button>
          </form>
        </div>
      </CozyAuditPopup>
    </main>
  );
}
