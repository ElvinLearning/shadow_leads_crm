import Image from "next/image";
import { createCozyBooking } from "@/actions/booking";
import CozyBookingFormExtras from "@/components/cozy-booking-form";
import { COZY_BOOKING_CONFIG, COZY_SERVICES } from "@/lib/cozy-booking";

export default function BarberBookingPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="border-b border-amber-300/20 bg-gradient-to-br from-amber-900/30 via-zinc-900 to-zinc-950">
        <div className="mx-auto max-w-5xl px-6 py-12 text-center">
          <div className="mx-auto mb-4 flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
            <Image src="/brand/cozy-digital-logo.jpg" alt="Cozy Digital logo" width={44} height={44} className="rounded-xl border border-white/10 bg-white/5" />
            <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">{COZY_BOOKING_CONFIG.yearsExperience} Years of Craft</p>
          </div>
          <h1 className="mt-3 text-4xl font-semibold">Book with {COZY_BOOKING_CONFIG.barberName}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-zinc-300">{COZY_BOOKING_CONFIG.shopTagline}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-10 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-xl font-semibold">Services</h2>
          <div className="mt-4 space-y-2">
            {COZY_SERVICES.map((s) => (
              <div key={s.name} className="flex items-center justify-between rounded-xl border border-white/10 bg-zinc-900/50 p-3">
                <p>
                  <span className="font-medium">{s.name}</span>
                  <span className="ml-2 text-xs text-zinc-400">{s.duration}</span>
                </p>
                <p className="text-amber-300">${s.price}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-zinc-400">{COZY_BOOKING_CONFIG.address} · {COZY_BOOKING_CONFIG.phone}</p>
        </div>

        <form action={createCozyBooking} className="space-y-3 rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-xl font-semibold">Reserve Appointment</h2>

          <div>
            <label className="mb-1 block text-xs uppercase tracking-widest text-zinc-400">Name</label>
            <input required name="name" className="input" placeholder="Full name" />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-widest text-zinc-400">Phone</label>
            <input required name="phone" className="input" placeholder="(555) 000-0000" />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-widest text-zinc-400">Email (optional)</label>
            <input type="email" name="email" className="input" placeholder="you@email.com" />
          </div>

          <div>
            <label className="mb-1 block text-xs uppercase tracking-widest text-zinc-400">Service</label>
            <select required name="service" className="input">
              {COZY_SERVICES.map((s) => (
                <option key={s.name} value={s.name}>{s.name} — ${s.price} ({s.duration})</option>
              ))}
            </select>
          </div>

          <CozyBookingFormExtras />

          <button type="submit" className="btn btn-primary w-full">Confirm Booking</button>
          <p className="text-xs text-zinc-500">Your information is used only for appointment confirmations.</p>
        </form>
      </section>
    </main>
  );
}
