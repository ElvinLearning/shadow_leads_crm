import { prisma } from "@/lib/prisma";
import { updateBookingStatus } from "@/actions/booking";

const statuses = ["booked", "completed", "cancelled", "no_show"];

export default async function CozyBossBookingsPage() {
  const bookings = await prisma.booking.findMany({ orderBy: { createdAt: "desc" }, take: 200 });

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="border-b border-amber-300/20 bg-gradient-to-br from-amber-900/30 via-zinc-900 to-zinc-950">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital Command Center</p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl font-semibold">Bookings Admin</h1>
              <p className="mt-1 text-sm text-zinc-300">Live appointment feed from cozy-booking form.</p>
            </div>
            <div className="flex gap-2">
              <a href="/cozy-boss" className="btn">Back to Cozy Boss</a>
              <a href="/cozy-booking" className="btn btn-primary">Open Booking Page</a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/20 p-4">
          <table className="w-full min-w-[980px] text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-zinc-400">
                <th className="p-2">Created</th>
                <th className="p-2">Client</th>
                <th className="p-2">Phone</th>
                <th className="p-2">Email</th>
                <th className="p-2">Service</th>
                <th className="p-2">Appointment</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-4 text-zinc-500">No bookings yet.</td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id} className="border-b border-white/5 align-top">
                    <td className="p-2 text-zinc-400">{new Date(b.createdAt).toLocaleString()}</td>
                    <td className="p-2">{b.name}</td>
                    <td className="p-2">{b.phone}</td>
                    <td className="p-2">{b.email || "—"}</td>
                    <td className="p-2">{b.service}</td>
                    <td className="p-2">{b.dayLabel} · {b.timeLabel}</td>
                    <td className="p-2">
                      <form action={updateBookingStatus}>
                        <input type="hidden" name="id" value={b.id} />
                        <select name="status" defaultValue={b.status} className="input" onChange={(e) => e.currentTarget.form?.requestSubmit()}>
                          {statuses.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </form>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
