import DashboardShell from "@/components/dashboard/shell";
import { mockNetworkData } from "@/lib/network";
import { formatDistanceToNow } from "date-fns";

export default async function NetworkPage() {
  const data = mockNetworkData;

  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="glass p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Network</p>
              <h2 className="mt-1 text-2xl font-semibold text-white">Operational visibility for dashboard, tailnet, and sites</h2>
              <p className="mt-2 max-w-3xl text-sm text-zinc-400">Fast diagnosis for gateway, WebSocket, Tailscale, connected devices, and monitored websites.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="btn btn-primary">Refresh</button>
              <button className="btn">Export</button>
              <button className="btn">Filters</button>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
          {data.metrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </section>

        <section className="grid gap-4 xl:grid-cols-3">
          <div className="glass p-5 xl:col-span-2">
            <SectionTitle title="Live status" subtitle="Gateway, WebSocket, heartbeat, and Tailscale" />
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <StatusPill label="Gateway" status={data.snapshot.gatewayStatus} detail={`${data.snapshot.responseTimeMs} ms response`} />
              <StatusPill label="WebSocket" status={data.snapshot.websocketStatus} detail={`${data.snapshot.reconnectCount} reconnects`} />
              <StatusPill label="Heartbeat" status={data.snapshot.heartbeatStatus} detail={`${data.snapshot.uptimePct}% uptime`} />
              <StatusPill label="Tailscale" status={data.snapshot.tailscaleStatus} detail={`${data.snapshot.directPathPct}% direct, ${data.snapshot.derpPathPct}% DERP`} />
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              <MiniChart title="Latency" subtitle="ms over time" data={data.sites[0].trend.map((p) => p.latencyMs)} labels={data.sites[0].trend.map((p) => p.label)} tone="cyan" />
              <MiniChart title="Uptime" subtitle="percent over time" data={data.sites[1].trend.map((p) => Math.round(100 - p.errorRate))} labels={data.sites[1].trend.map((p) => p.label)} tone="emerald" />
            </div>
          </div>

          <div className="glass p-5">
            <SectionTitle title="Tailscale health" subtitle="Tailnet and netcheck snapshot" />
            <div className="mt-4 space-y-3 text-sm">
              <InfoRow label="Tailnet" value={data.snapshot.tailnet} />
              <InfoRow label="Last netcheck" value={data.snapshot.lastNetcheck} />
              <InfoRow label="Connected devices" value={String(data.snapshot.deviceCount)} />
              <InfoRow label="Direct path" value={`${data.snapshot.directPathPct}%`} />
              <InfoRow label="DERP relay" value={`${data.snapshot.derpPathPct}%`} />
              <InfoRow label="Reconnects" value={String(data.snapshot.reconnectCount)} />
            </div>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-2">
          <div className="glass p-5">
            <SectionTitle title="Connected devices" subtitle="Tailnet device inventory" />
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-zinc-400">
                  <tr>
                    <th className="py-2 pr-4">Device</th>
                    <th className="py-2 pr-4">IP</th>
                    <th className="py-2 pr-4">Path</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2 pr-4">Last seen</th>
                  </tr>
                </thead>
                <tbody>
                  {data.devices.map((device) => (
                    <tr key={device.id} className="border-t border-white/10">
                      <td className="py-3 pr-4">
                        <div className="font-medium text-white">{device.name}</div>
                        <div className="text-xs text-zinc-500">{device.hostname} · {device.platform}</div>
                      </td>
                      <td className="py-3 pr-4 text-zinc-300">{device.ip}</td>
                      <td className="py-3 pr-4 text-zinc-300">{device.direct ? "Direct" : `DERP ${device.derpRegion || "-"}`}</td>
                      <td className="py-3 pr-4"><Badge status={device.status} /></td>
                      <td className="py-3 pr-4 text-zinc-300">{device.lastSeen}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass p-5">
            <SectionTitle title="Recent events" subtitle="Alerts and timeline" />
            <div className="mt-4 space-y-3">
              {data.events.map((event) => (
                <div key={event.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge status={event.severity === "critical" ? "degraded" : event.severity === "warn" ? "degraded" : "online"} />
                        <p className="font-medium text-white">{event.title}</p>
                      </div>
                      <p className="mt-1 text-sm text-zinc-400">{event.detail}</p>
                    </div>
                    <span className="text-xs text-zinc-500">{formatDistanceToNow(new Date(event.ts), { addSuffix: true })}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="glass p-5">
          <SectionTitle title="Monitored websites" subtitle="Uptime, SSL, latency, and incidents" />
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-zinc-400">
                <tr>
                  <th className="py-2 pr-4">Site</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2 pr-4">Uptime</th>
                  <th className="py-2 pr-4">Latency</th>
                  <th className="py-2 pr-4">SSL</th>
                  <th className="py-2 pr-4">Incidents</th>
                </tr>
              </thead>
              <tbody>
                {data.sites.map((site) => (
                  <tr key={site.id} className="border-t border-white/10">
                    <td className="py-3 pr-4">
                      <div className="font-medium text-white">{site.name}</div>
                      <div className="text-xs text-zinc-500">{site.url}</div>
                    </td>
                    <td className="py-3 pr-4"><Badge status={site.status} /></td>
                    <td className="py-3 pr-4 text-zinc-300">{site.uptime}</td>
                    <td className="py-3 pr-4 text-zinc-300">{site.latencyMs} ms</td>
                    <td className="py-3 pr-4 text-zinc-300">{site.ssl}</td>
                    <td className="py-3 pr-4 text-zinc-300">{site.incidentCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-2">
          <div className="glass p-5">
            <SectionTitle title="Traffic and error trends" subtitle="Quick signal for ops triage" />
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <TrendCard label="Traffic" value={`${data.snapshot.trafficDeltaPct > 0 ? "+" : ""}${data.snapshot.trafficDeltaPct}%`} tone="emerald" />
              <TrendCard label="Errors" value={`${data.snapshot.errorDeltaPct > 0 ? "+" : ""}${data.snapshot.errorDeltaPct}%`} tone="rose" />
            </div>
          </div>
          <div className="glass p-5">
            <SectionTitle title="Responsive notes" subtitle="Ready for live integrations" />
            <ul className="mt-4 space-y-2 text-sm text-zinc-300">
              <li>• Search, filters, and refresh are top-right for fast diagnosis.</li>
              <li>• Tables are horizontally scrollable on small screens.</li>
              <li>• Cards and charts are grouped by operational priority.</li>
              <li>• Mock data can be replaced by live API feeds later.</li>
            </ul>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-1 text-sm text-zinc-400">{subtitle}</p>
    </div>
  );
}

function MetricCard({ label, value, delta, severity }: { label: string; value: string; delta?: string; severity: string }) {
  return (
    <div className="glass p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">{label}</p>
      <div className="mt-2 flex items-end justify-between gap-2">
        <p className="text-2xl font-semibold text-white">{value}</p>
        {delta ? <span className={`text-xs ${severity === "critical" ? "text-red-300" : severity === "warn" ? "text-amber-300" : "text-emerald-300"}`}>{delta}</span> : null}
      </div>
    </div>
  );
}

function StatusPill({ label, status, detail }: { label: string; status: string; detail: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-white">{label}</p>
        <Badge status={status as "online" | "degraded" | "offline" | "unknown"} />
      </div>
      <p className="mt-2 text-xs text-zinc-400">{detail}</p>
    </div>
  );
}

function Badge({ status }: { status: "online" | "degraded" | "offline" | "unknown" }) {
  const styles = {
    online: "border-emerald-400/30 bg-emerald-500/20 text-emerald-200",
    degraded: "border-amber-400/30 bg-amber-500/20 text-amber-200",
    offline: "border-red-400/30 bg-red-500/20 text-red-200",
    unknown: "border-zinc-500/30 bg-zinc-700/20 text-zinc-200",
  };
  return <span className={`rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wide ${styles[status]}`}>{status}</span>;
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-2">
      <span className="text-zinc-500">{label}</span>
      <span className="text-zinc-100">{value}</span>
    </div>
  );
}

function MiniChart({ title, subtitle, data, labels, tone }: { title: string; subtitle: string; data: number[]; labels: string[]; tone: "cyan" | "emerald" }) {
  const max = Math.max(...data, 1);
  const color = tone === "cyan" ? "bg-cyan-400" : "bg-emerald-400";
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-4">
      <div className="mb-3">
        <p className="font-medium text-white">{title}</p>
        <p className="text-xs text-zinc-400">{subtitle}</p>
      </div>
      <div className="flex h-28 items-end gap-2">
        {data.map((value, idx) => (
          <div key={labels[idx]} className="flex-1">
            <div className={`rounded-t ${color}`} style={{ height: `${Math.max(12, (value / max) * 100)}%` }} />
            <p className="mt-1 text-center text-[10px] text-zinc-500">{labels[idx]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrendCard({ label, value, tone }: { label: string; value: string; tone: "emerald" | "rose" }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">{label}</p>
      <p className={`mt-2 text-3xl font-semibold ${tone === "emerald" ? "text-emerald-300" : "text-rose-300"}`}>{value}</p>
    </div>
  );
}
