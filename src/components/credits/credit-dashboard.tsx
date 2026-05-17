"use client";

import { useEffect, useMemo, useState } from "react";

type CreditsPayload = {
  ok: boolean;
  generatedAt?: string;
  kpis?: {
    runs24: number;
    runs7d: number;
    success24: number;
    errors24: number;
    successRate24: number;
  };
  models?: {
    defaultModel: string | null;
    fallbacks: string[];
  };
  providers?: { provider: string; status: string; remainingMs?: number }[];
  usageProxy?: { byAgent24: Record<string, number> };
  risk?: { level: "low" | "medium" | "high" };
  error?: string;
};

function fmtHours(ms?: number) {
  if (!ms || ms <= 0) return "—";
  return `${Math.round(ms / 1000 / 60 / 60)}h`;
}

export default function CreditDashboard() {
  const [data, setData] = useState<CreditsPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const res = await fetch("/api/credits", { cache: "no-store" });
        const json = (await res.json()) as CreditsPayload;
        if (mounted) setData(json);
      } catch {
        if (mounted) setData({ ok: false, error: "Failed to load credit telemetry." });
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void load();
    const t = setInterval(load, 30000);
    return () => {
      mounted = false;
      clearInterval(t);
    };
  }, []);

  const riskTone = useMemo(() => {
    const level = data?.risk?.level ?? "low";
    if (level === "high") return "border-red-400/40 bg-red-500/10 text-red-200";
    if (level === "medium") return "border-amber-400/40 bg-amber-500/10 text-amber-100";
    return "border-emerald-400/30 bg-emerald-500/10 text-emerald-100";
  }, [data?.risk?.level]);

  return (
    <div className="space-y-6">
      <section className="surface-band p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-orange-200/70">Kayson Command Center</p>
            <h1 className="mt-1 text-3xl font-semibold">AI Credit Use</h1>
            <p className="mt-1 text-sm text-zinc-300">Live every 30s · warm risk signaling · OpenAI + Anthropic + OpenRouter</p>
          </div>
          <div className={`rounded-full border px-3 py-1 text-xs font-medium ${riskTone}`}>
            Risk: {(data?.risk?.level ?? "low").toUpperCase()}
          </div>
        </div>
      </section>

      {loading ? (
        <div className="split-panel p-5 text-sm text-zinc-300">Loading telemetry…</div>
      ) : !data?.ok ? (
        <div className="split-panel p-5 text-sm text-red-200">{data?.error ?? "Unable to load credit telemetry."}</div>
      ) : (
        <>
          {data.risk?.level !== "low" ? (
            <section className={`rounded-xl border px-4 py-3 text-sm ${data.risk?.level === "high" ? "border-red-400/50 bg-red-500/10 text-red-100" : "border-amber-400/50 bg-amber-500/10 text-amber-100"}`}>
              {data.risk?.level === "high"
                ? "Critical: provider credit/auth risk detected. Use fallbacks and refresh auth now."
                : "Warning: one or more providers are nearing expiry. Plan refresh before peak work."}
            </section>
          ) : null}

          <section className="metric-rail grid overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
            <Stat title="Runs (24h)" value={String(data.kpis?.runs24 ?? 0)} />
            <Stat title="Runs (7d)" value={String(data.kpis?.runs7d ?? 0)} />
            <Stat title="Success Rate" value={`${data.kpis?.successRate24 ?? 0}%`} />
            <Stat title="Errors (24h)" value={String(data.kpis?.errors24 ?? 0)} />
          </section>

          <section className="grid gap-4 lg:grid-cols-3">
            <div className="split-panel p-5 lg:col-span-2">
              <h2 className="text-lg font-semibold">Model Routing</h2>
              <p className="mt-1 text-sm text-zinc-300">Primary and fallback path when providers fail or expire.</p>

              <div className="mt-4 rounded-xl border border-orange-300/20 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-400">Primary</p>
                <p className="mt-1 text-lg font-medium text-zinc-100">{data.models?.defaultModel ?? "—"}</p>
              </div>

              <div className="mt-3">
                <p className="mb-2 text-xs uppercase tracking-wide text-zinc-400">Fallback chain</p>
                <div className="flex flex-wrap gap-2">
                  {(data.models?.fallbacks ?? []).map((m) => (
                    <span key={m} className="rounded-full border border-purple-300/30 bg-purple-500/10 px-3 py-1 text-xs text-purple-100">{m}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="split-panel p-5">
              <h2 className="text-lg font-semibold">Realtime Pulse</h2>
              <p className="mt-1 text-sm text-zinc-300">Provider auth/expiry health.</p>
              <div className="mt-4 space-y-2">
                {(data.providers ?? []).map((p) => (
                  <div key={p.provider} className="flex items-center justify-between border-b border-white/10 pb-2 text-sm last:border-0">
                    <div>
                      <p className="font-medium text-zinc-100">{p.provider}</p>
                      <p className="text-xs text-zinc-400">{p.status}</p>
                    </div>
                    <p className="text-xs text-zinc-300">{fmtHours(p.remainingMs)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="split-panel p-5">
            <h2 className="text-lg font-semibold">Agent Usage Heat (24h)</h2>
            <p className="mt-1 text-sm text-zinc-300">Proxy for credit burn until direct provider billing sync is wired.</p>
            <div className="mt-4 space-y-2">
              {Object.entries(data.usageProxy?.byAgent24 ?? {}).map(([agent, count]) => (
                <div key={agent}>
                  <div className="mb-1 flex items-center justify-between text-xs text-zinc-300">
                    <span>{agent}</span>
                    <span>{count}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div className="h-full rounded-full bg-gradient-to-r from-orange-500 to-purple-500" style={{ width: `${Math.min(100, count * 10)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <p className="text-xs text-zinc-500">Last update: {data.generatedAt ? new Date(data.generatedAt).toLocaleString() : "—"}</p>
        </>
      )}
    </div>
  );
}

function Stat({ title, value }: { title: string; value: string }) {
  return (
    <div className="metric-tile border-b border-white/10 sm:border-b-0 sm:border-r sm:border-white/10 lg:last:border-r-0">
      <p className="stat-title">{title}</p>
      <p className="stat-value mt-2">{value}</p>
    </div>
  );
}
