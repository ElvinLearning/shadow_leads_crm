import DashboardShell from "@/components/dashboard/shell";
import { prisma } from "@/lib/prisma";
import { updateBookingStatus } from "@/actions/booking";

const statuses = ["booked", "completed", "cancelled", "no_show"];

export default async function CozyBossBookingsPage() {
  const bookings = await prisma.booking.findMany({ orderBy: { createdAt: "desc" }, take: 200 });

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-2xl font-semibold">Cozy Booking Admin</h1>
          <p className="mt-1 text-sm text-zinc-300">Live appointment feed from cozy-booking form.</p>
        </div>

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
      </div>
    </DashboardShell>
  );
}
