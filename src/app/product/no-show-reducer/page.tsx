import DashboardShell from "@/components/dashboard/shell";

const workflow = [
  { step: "Booking captured", detail: "Client enters name, phone, appointment date/time." },
  { step: "T-24h reminder", detail: "Automated text: confirm your appointment." },
  { step: "T-2h reminder", detail: "Second reminder + easy confirm option." },
  { step: "No-response branch", detail: "Send follow-up + quick reschedule link." },
  { step: "Post-appointment", detail: "Tag showed/no-show + collect outcome metrics." },
];

const sampleKpis = [
  { label: "Appointments Tracked", value: "42" },
  { label: "Confirmed", value: "34 (81%)" },
  { label: "No-Show", value: "5 (12%)" },
  { label: "Rescheduled", value: "3 (7%)" },
];

export default function NoShowReducerPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-xl font-semibold">Barbershop No-Show Reducer (MVP)</h1>
          <p className="mt-1 text-sm text-zinc-300">
            Productized automation concept you can demo and sell to shops.
          </p>
        </div>

        <section className="grid gap-4 lg:grid-cols-3">
          {sampleKpis.map((kpi) => (
            <div key={kpi.label} className="glass p-5">
              <p className="stat-title">{kpi.label}</p>
              <p className="stat-value mt-2">{kpi.value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="glass p-5">
            <h2 className="text-lg font-semibold">Demo Intake Form</h2>
            <p className="mt-1 text-sm text-zinc-400">Use this as your client-facing setup mock.</p>
            <form className="mt-3 space-y-2">
              <input className="input" placeholder="Shop Name" />
              <input className="input" placeholder="Customer Name" />
              <input className="input" placeholder="Phone" />
              <input className="input" type="datetime-local" />
              <select className="input">
                <option>Reminder Channel: SMS</option>
                <option>Reminder Channel: Email</option>
                <option>Reminder Channel: Both</option>
              </select>
              <button className="btn btn-primary" type="button">Queue Reminder Flow</button>
            </form>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">Automation Workflow</h2>
            <div className="mt-3 space-y-2">
              {workflow.map((w, idx) => (
                <div key={w.step} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <p className="text-xs uppercase tracking-wide text-zinc-500">Step {idx + 1}</p>
                  <p className="font-medium text-zinc-100">{w.step}</p>
                  <p className="text-xs text-zinc-400">{w.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="glass p-5">
          <h2 className="text-lg font-semibold">Sell this as a package</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-200">
            <li>Setup: $99-$199</li>
            <li>Monthly optimization: $49-$99</li>
            <li>Promise: reduce no-shows and increase kept appointments</li>
          </ul>
        </section>
      </div>
    </DashboardShell>
  );
}
