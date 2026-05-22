import { prisma } from "@/lib/prisma";
import { COZY_BOOKING_CONFIG } from "@/lib/cozy-booking";

export default async function CozyBookingConfirmedPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = (await searchParams) || {};
  const id = String(params.id || "");

  const booking = id
    ? await prisma.booking.findUnique({ where: { id } })
    : null;

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center px-4">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-black/30 p-8 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-amber-300 text-amber-300">✓</div>
        <h1 className="text-3xl font-semibold">You&apos;re Booked</h1>
        <p className="mt-2 text-zinc-400">A confirmation will be sent to you shortly.</p>

        {booking ? (
          <div className="mt-6 space-y-2 text-sm">
            <Row label="Barber" value={COZY_BOOKING_CONFIG.barberName} />
            <Row label="Service" value={booking.service} />
            <Row label="When" value={`${booking.dayLabel} at ${booking.timeLabel}`} />
            <Row label="Name" value={booking.name} />
            <Row label="Phone" value={booking.phone} />
          </div>
        ) : (
          <p className="mt-5 text-sm text-zinc-500">Booking details unavailable.</p>
        )}

        <a href={COZY_BOOKING_CONFIG.stripePaymentLink} target="_blank" rel="noreferrer" className="btn btn-primary mt-6 inline-block">
          Pay Now via Stripe →
        </a>
        <div>
          <a href="/cozy-booking" className="mt-4 inline-block text-sm text-zinc-400 hover:text-zinc-100">← Back to booking</a>
        </div>
      </div>
    </main>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 py-2 text-left">
      <span className="text-zinc-500">{label}</span>
      <span>{value}</span>
    </div>
  );
}
