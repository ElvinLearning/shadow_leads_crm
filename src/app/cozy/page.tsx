import Image from "next/image";
import { createPublicLeadInquiry } from "@/actions/tracker";

type Service = { title: string; desc: string };

const services: Service[] = [
  { title: "Website Build + Conversion System", desc: "Modern booking-focused site that turns visitors into appointments." },
  { title: "Follow-Up + No-Show Pipeline", desc: "Automated reminders and follow-up that reduce missed bookings." },
  { title: "Ongoing Optimization", desc: "Continuous updates to copy, CTA flow, and conversion systems." },
];

const industries = ["Barbershops", "Salons", "Nail studios", "Lash/beauty studios", "Massage", "Dental/medspa"];

const process = [
  { title: "1) Quick strategy call", body: "We identify where your site, offer, or follow-up is leaking conversions." },
  { title: "2) Build + launch", body: "We implement your website, booking flow, and automation fast." },
  { title: "3) Improve weekly", body: "You get simple reporting and practical updates that increase booked revenue." },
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
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">We build modern websites and systems that turn attention into appointments.</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base text-zinc-200 md:text-lg">From modern sites to follow-up systems, we build practical tools that make your business look premium, work smoother, and book better.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="mailto:hello@cozydigital.org?subject=Cozy%20Digital%20Inquiry" className="btn btn-primary">Book Free 15-min Audit</a>
            <a href="/barber-offer" className="btn">See Service Details</a>
          </div>
          <div className="mx-auto mt-5 grid w-full max-w-3xl gap-2 rounded-xl border border-amber-300/20 bg-black/20 p-3 text-sm text-zinc-200 md:grid-cols-3">
            <p>⚡ Avg response: under 24 hours</p>
            <p>📍 Chicago-based local support</p>
            <p>🔒 Private + secure workflow</p>
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-zinc-300">Best fit for local businesses that need a stronger website, cleaner booking flow, and better follow-up.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="rounded-2xl border border-amber-300/20 bg-black/20 p-4 md:p-6">
          <div className="mb-4 text-center">
            <h2 className="text-2xl font-semibold">See How Cozy Digital Works</h2>
            <p className="mt-1 text-sm text-zinc-300">Quick demo of how we build websites and systems that increase booked revenue.</p>
          </div>
          <video className="h-auto w-full rounded-xl border border-white/10" controls preload="metadata" poster="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80">
            <source src="/cozy-ad.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
          <p className="mt-3 text-center text-xs text-zinc-500">Upload your file as <span className="text-zinc-300">public/cozy-ad.mp4</span> to replace this demo slot.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-14 text-center">
        <h2 className="text-2xl font-semibold">Who we work with</h2>
        <div className="mt-5 flex flex-wrap justify-center gap-2">{industries.map((label) => (<span key={label} className="rounded-full border border-amber-300/20 bg-black/20 px-3 py-1 text-sm text-zinc-200">{label}</span>))}</div>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-14">
        <div className="grid gap-4 md:grid-cols-3">
          <img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=80" alt="Appointment shop interior" className="h-56 w-full rounded-2xl border border-white/10 object-cover" />
          <img src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80" alt="Professional service environment" className="h-56 w-full rounded-2xl border border-white/10 object-cover" />
          <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1000&q=80" alt="Business owner working" className="h-56 w-full rounded-2xl border border-white/10 object-cover" />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-14">
        <h2 className="text-center text-2xl font-semibold">Website Building & Conversion Services</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">{services.map((s) => (<div key={s.title} className="rounded-2xl border border-amber-300/20 bg-black/20 p-5 text-center"><p className="text-lg font-semibold">{s.title}</p><p className="mt-2 text-sm text-zinc-300">{s.desc}</p></div>))}</div>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-14">
        <h2 className="text-center text-2xl font-semibold">How it works</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">{process.map((step) => (<div key={step.title} className="rounded-2xl border border-white/10 bg-black/20 p-5 text-center"><p className="text-base font-semibold">{step.title}</p><p className="mt-2 text-sm text-zinc-300">{step.body}</p></div>))}</div>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-amber-300/20 bg-black/20 p-8 text-center">
          <h3 className="text-2xl font-semibold">Ready to improve bookings?</h3>
          <p className="mx-auto mt-2 max-w-2xl text-zinc-300">Send your details and we’ll return a free 3-point audit with practical improvements.</p>
          <form action={createPublicLeadInquiry} className="mx-auto mt-6 grid max-w-3xl gap-3 text-left md:grid-cols-2">
            <input name="name" className="input" placeholder="Your name" />
            <input name="business" className="input" placeholder="Business name" required />
            <input name="contactEmail" className="input" type="email" placeholder="Email" />
            <input name="contactPhone" className="input" placeholder="Phone" />
            <input name="website" className="input md:col-span-2" placeholder="Website or booking link" />
            <textarea name="message" className="input md:col-span-2" rows={3} placeholder="What do you want help with?" />
            <button type="submit" className="btn btn-primary md:col-span-2">Request Free Audit</button>
          </form>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a href="mailto:hello@cozydigital.org?subject=Send%20me%20a%203-point%20booking%20audit" className="btn">Email Instead</a>
            <a href="/barber-offer" className="btn">See Service Details</a>
          </div>
          <p className="mt-4 text-sm text-zinc-400">hello@cozydigital.org · Chicago, IL</p>
        </div>
      </section>
    </main>
  );
}
