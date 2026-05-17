export type NetworkSeverity = "ok" | "warn" | "critical" | "info";
export type NetworkStatus = "online" | "degraded" | "offline" | "unknown";

export type NetworkMetric = {
  label: string;
  value: string;
  delta?: string;
  severity: NetworkSeverity;
};

export type NetworkEvent = {
  id: string;
  ts: string;
  title: string;
  detail: string;
  severity: NetworkSeverity;
  source: string;
};

export type NetworkDevice = {
  id: string;
  name: string;
  hostname: string;
  ip: string;
  platform: string;
  status: NetworkStatus;
  direct: boolean;
  derpRegion?: string;
  lastSeen: string;
  tailnet?: string;
};

export type MonitoredSite = {
  id: string;
  name: string;
  url: string;
  status: NetworkStatus;
  uptime: string;
  latencyMs: number;
  ssl: "valid" | "expiring" | "expired";
  incidentCount: number;
  trend: { label: string; latencyMs: number; errorRate: number }[];
};

export type NetworkSnapshot = {
  generatedAt: string;
  gatewayStatus: NetworkStatus;
  websocketStatus: NetworkStatus;
  heartbeatStatus: NetworkStatus;
  uptimePct: number;
  responseTimeMs: number;
  reconnectCount: number;
  tailscaleStatus: NetworkStatus;
  directPathPct: number;
  derpPathPct: number;
  tailnet: string;
  deviceCount: number;
  lastNetcheck: string;
  siteUptimePct: number;
  sslHealthyPct: number;
  siteLatencyMs: number;
  incidents: number;
  trafficDeltaPct: number;
  errorDeltaPct: number;
};

export type NetworkData = {
  snapshot: NetworkSnapshot;
  metrics: NetworkMetric[];
  devices: NetworkDevice[];
  sites: MonitoredSite[];
  events: NetworkEvent[];
};

export const mockNetworkData: NetworkData = {
  snapshot: {
    generatedAt: new Date().toISOString(),
    gatewayStatus: "online",
    websocketStatus: "online",
    heartbeatStatus: "online",
    uptimePct: 99.94,
    responseTimeMs: 184,
    reconnectCount: 2,
    tailscaleStatus: "online",
    directPathPct: 78,
    derpPathPct: 22,
    tailnet: "kace-tailnet",
    deviceCount: 6,
    lastNetcheck: "32s ago",
    siteUptimePct: 99.91,
    sslHealthyPct: 100,
    siteLatencyMs: 212,
    incidents: 1,
    trafficDeltaPct: 12,
    errorDeltaPct: -4,
  },
  metrics: [
    { label: "Gateway", value: "Online", delta: "stable", severity: "ok" },
    { label: "WebSocket", value: "Online", delta: "2 reconnects", severity: "ok" },
    { label: "Heartbeat", value: "Healthy", delta: "last check 32s", severity: "ok" },
    { label: "Uptime", value: "99.94%", delta: "+0.02%", severity: "ok" },
    { label: "Response", value: "184 ms", delta: "-21 ms", severity: "info" },
    { label: "Tailscale", value: "Online", delta: "direct 78%", severity: "ok" },
  ],
  devices: [
    { id: "dev-1", name: "Kace MacBook Pro", hostname: "kace-mbp", ip: "100.64.18.21", platform: "macOS", status: "online", direct: true, lastSeen: "now", tailnet: "kace-tailnet" },
    { id: "dev-2", name: "Quincy iPhone", hostname: "quincy-iphone", ip: "100.64.18.44", platform: "iOS", status: "online", direct: false, derpRegion: "sfo", lastSeen: "1m ago", tailnet: "kace-tailnet" },
    { id: "dev-3", name: "OpenClaw VPS", hostname: "openclaw-vps", ip: "100.64.19.8", platform: "Linux", status: "online", direct: true, lastSeen: "2m ago", tailnet: "kace-tailnet" },
    { id: "dev-4", name: "Office Desktop", hostname: "office-desktop", ip: "100.64.19.31", platform: "Windows", status: "degraded", direct: false, derpRegion: "iad", lastSeen: "6m ago", tailnet: "kace-tailnet" },
  ],
  sites: [
    {
      id: "site-1",
      name: "OpenClaw Dashboard",
      url: "https://openclaw.local/dashboard",
      status: "online",
      uptime: "99.98%",
      latencyMs: 148,
      ssl: "valid",
      incidentCount: 0,
      trend: [
        { label: "Mon", latencyMs: 142, errorRate: 0.2 },
        { label: "Tue", latencyMs: 155, errorRate: 0.1 },
        { label: "Wed", latencyMs: 149, errorRate: 0.3 },
        { label: "Thu", latencyMs: 148, errorRate: 0.2 },
      ],
    },
    {
      id: "site-2",
      name: "Cozy Leads",
      url: "https://openclaw.local/cozy-leads",
      status: "online",
      uptime: "99.88%",
      latencyMs: 211,
      ssl: "valid",
      incidentCount: 1,
      trend: [
        { label: "Mon", latencyMs: 201, errorRate: 0.6 },
        { label: "Tue", latencyMs: 220, errorRate: 0.4 },
        { label: "Wed", latencyMs: 214, errorRate: 0.3 },
        { label: "Thu", latencyMs: 211, errorRate: 0.5 },
      ],
    },
    {
      id: "site-3",
      name: "Boss Console",
      url: "https://openclaw.local/boss",
      status: "degraded",
      uptime: "99.72%",
      latencyMs: 256,
      ssl: "expiring",
      incidentCount: 2,
      trend: [
        { label: "Mon", latencyMs: 240, errorRate: 0.8 },
        { label: "Tue", latencyMs: 262, errorRate: 1.1 },
        { label: "Wed", latencyMs: 249, errorRate: 0.7 },
        { label: "Thu", latencyMs: 256, errorRate: 0.9 },
      ],
    },
  ],
  events: [
    { id: "evt-1", ts: new Date(Date.now() - 2 * 60 * 1000).toISOString(), title: "WebSocket reconnected", detail: "Re-established after brief network drop", severity: "info", source: "gateway" },
    { id: "evt-2", ts: new Date(Date.now() - 8 * 60 * 1000).toISOString(), title: "DERP relay fallback", detail: "Office Desktop routed over iad relay", severity: "warn", source: "tailscale" },
    { id: "evt-3", ts: new Date(Date.now() - 25 * 60 * 1000).toISOString(), title: "SSL warning", detail: "Boss Console cert expires in 18 days", severity: "warn", source: "site-check" },
    { id: "evt-4", ts: new Date(Date.now() - 42 * 60 * 1000).toISOString(), title: "Latency spike resolved", detail: "Cozy Leads returned to normal response time", severity: "ok", source: "site-check" },
  ],
};
