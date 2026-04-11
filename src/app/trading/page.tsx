import DashboardShell from "@/components/dashboard/shell";
import { brokerActivity, mockChain, mockJournal, mockPositions, mockTradingState, mockWatchlist, tradingAlerts, tradingStats } from "@/lib/trading";
import { getAlpacaAccount, getOptionsSnapshot, getStockQuote } from "@/lib/market-data";

export default async function TradingPage() {
  const state = mockTradingState;
  const watchlist = mockWatchlist;
  let liveBalance = state.accountBalance;
  const liveQuotes: Record<string, number> = {};
  let marketGate = "Between prior day high/low is blocked";
  try {
    const acct = await getAlpacaAccount();
    liveBalance = Number(acct.buying_power ?? acct.cash ?? liveBalance);
  } catch {}
  for (const symbol of ["SPY", "QQQ", "IWM", "NVDA", "AAPL"]) {
    try {
      const q = await getStockQuote(symbol);
      const bid = Number(q?.quote?.bp);
      const ask = Number(q?.quote?.ap);
      liveQuotes[symbol] = Number.isFinite(bid) && Number.isFinite(ask) ? (bid + ask) / 2 : Number(q?.quote?.ap ?? q?.quote?.bp ?? NaN);
    } catch {}
  }
  try {
    const snap = await getOptionsSnapshot("SPY");
    if (snap) marketGate = "Live options snapshot ready";
  } catch {}
  try {
    const snap = await getOptionsSnapshot("SPY");
    marketGate = snap ? "Live options snapshot ready" : marketGate;
  } catch {}

  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="glass p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Trading</p>
              <h2 className="mt-1 text-2xl font-semibold text-white">Options day trading control center</h2>
              <p className="mt-2 max-w-3xl text-sm text-zinc-400">Fast, serious, risk-aware workspace for monitoring trades, journaling decisions, and catching bad habits early.</p>
              <p className="mt-2 inline-flex rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-200">Today is green, nice work.</p>
              <p className="mt-2 inline-flex rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs text-amber-200">{marketGate}</p>
              <p className="mt-2 inline-flex rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs text-amber-200">{marketGate}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="btn btn-primary">Refresh Market</button>
              <button className="btn">Paper Mode</button>
              <button className="btn">Export Journal</button>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-8">
          <Metric label="Realized P&L" value={fmtPnl(tradingStats.estimatedRealizedPnl)} tone={tradingStats.estimatedRealizedPnl >= 0 ? "emerald" : "rose"} />
          <Metric label="Estimated Win Rate" value={`${tradingStats.estimatedWinRate}%`} tone="emerald" />
          <Metric label="Options Trades" value={String(tradingStats.optionsTrades)} tone="cyan" />
          <Metric label="Canceled Orders" value={String(tradingStats.canceledOrders)} tone="amber" />
          <Metric label="Account Mode" value={state.accountMode} tone={state.accountMode === "restricted" ? "rose" : "amber"} />
          <Metric label="Account" value={`${liveBalance.toLocaleString()}`} tone="cyan" />
          <Metric label="Daily P&L" value={fmtPnl(state.dailyPnL)} tone={state.dailyPnL >= 0 ? "emerald" : "rose"} />
          <Metric label="Weekly P&L" value={fmtPnl(state.weeklyPnL)} tone={state.weeklyPnL >= 0 ? "emerald" : "rose"} />
          <Metric label="Win Rate" value={`${state.winRate}%`} tone="emerald" />
          <Metric label="Trades Today" value={String(state.tradesToday)} tone="amber" />
          <Metric label="Max DD Today" value={fmtPnl(state.maxDrawdownToday)} tone="rose" />
          <Metric label="Buying Power" value={`${liveBalance.toLocaleString()}`} tone="cyan" />
        </section>

        <section className="grid gap-4 xl:grid-cols-3">
          <div className="glass p-5 xl:col-span-2">
            <SectionTitle title="Watchlist" subtitle="Sort, star, and monitor momentum names" />
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-zinc-300">
              <button className="btn btn-primary">Momentum</button><button className="btn">Volume</button><button className="btn">IV</button><button className="btn">% Change</button>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-zinc-400"><tr><th className="py-2 pr-4">Ticker</th><th className="py-2 pr-4">Price</th><th className="py-2 pr-4">Chg %</th><th className="py-2 pr-4">Vol</th><th className="py-2 pr-4">RVOL</th><th className="py-2 pr-4">IV</th><th className="py-2 pr-4">ATR</th><th className="py-2 pr-4">Trend</th><th className="py-2 pr-4">Alert</th><th className="py-2 pr-4">Note</th></tr></thead>
                <tbody>
                  {watchlist.map((item) => (
                    <tr key={item.ticker} className="border-t border-white/10">
                      <td className="py-3 pr-4 text-white"><span className="mr-2">{item.favorite ? "★" : ""}</span>{item.ticker}</td>
                      <td className="py-3 pr-4">{typeof item.price === "number" ? `${item.price.toFixed(2)}` : "—"}</td>
                      <td className={`py-3 pr-4 ${typeof item.changePct === "number" && item.changePct >= 0 ? "text-emerald-300" : "text-rose-300"}`}>{typeof item.changePct === "number" ? `${item.changePct >= 0 ? "+" : ""}${item.changePct.toFixed(2)}%` : "—"}</td>
                      <td className="py-3 pr-4">{item.volume}</td>
                      <td className="py-3 pr-4">{typeof item.relativeVolume === "number" ? item.relativeVolume.toFixed(2) : "—"}</td>
                      <td className="py-3 pr-4">{typeof item.iv === "number" ? `${item.iv.toFixed(1)}%` : "—"}</td>
                      <td className="py-3 pr-4">{typeof item.atr === "number" ? item.atr.toFixed(1) : "—"}</td>
                      <td className="py-3 pr-4">{item.trend ?? "—"}</td>
                      <td className="py-3 pr-4">{item.unusual ? "⚠️" : ""}</td>
                      <td className="py-3 pr-4 text-zinc-400">{item.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass p-5">
            <SectionTitle title="Risk manager" subtitle="Hard guardrails before you click" />
            <div className="mt-4 space-y-3 text-sm">
              <InfoRow label="Daily loss limit" value={fmtPnl(state.dailyLossLimit)} />
              <InfoRow label="Current drawdown" value={fmtPnl(state.currentDrawdown)} />
              <InfoRow label="Risk / trade" value={`$${state.riskPerTrade}`} />
              <InfoRow label="Total exposure" value={`$${state.totalExposure.toLocaleString()}`} />
              <InfoRow label="Consecutive losses" value={String(state.consecutiveLosses)} />
              <InfoRow label="Market bias" value={state.marketBias} />
            </div>
            <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-black/20 p-3 text-sm text-zinc-200">
              <p>• PDT-restricted account, options day trading should be treated as paper/planning only.</p>
              <p>• Your cash balance is under the day-trading threshold.</p>
              <p>• Keep sizes tiny and rules explicit.</p>
              <p>• No entries when price is trapped between the previous day&#39;s high and low.</p>
            </div>
          </div>
        </section>

        <section className="glass p-5">
          <SectionTitle title="Broker history" subtitle="Your actual recent transactions" />
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-zinc-400"><tr><th className="py-2 pr-4">Date</th><th className="py-2 pr-4">Action</th><th className="py-2 pr-4">Details</th><th className="py-2 pr-4">Amount</th><th className="py-2 pr-4">Status</th></tr></thead>
              <tbody>
                {brokerActivity.map((row, idx) => (
                  <tr key={`${row.date}-${row.action}-${idx}`} className="border-t border-white/10">
                    <td className="py-3 pr-4 text-zinc-300">{row.date}</td>
                    <td className="py-3 pr-4 text-white">{row.action}</td>
                    <td className="py-3 pr-4 text-zinc-400">{row.details}</td>
                    <td className="py-3 pr-4 text-zinc-300">{row.amount || "—"}</td>
                    <td className="py-3 pr-4 text-zinc-300">{row.status || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-2">
          <div className="glass p-5">
            <SectionTitle title="Options chain snapshot" subtitle="ATM contracts, spreads, and greeks" />
            <div className="mt-4 flex flex-wrap gap-2 text-xs"><button className="btn btn-primary">Calls</button><button className="btn">Puts</button><button className="btn">Closest expiry</button><button className="btn">Tight spreads</button><button className="btn">High OI</button></div>
            <p className="mt-2 text-xs text-zinc-500">Live options feed wiring starts with Alpaca snapshots.</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-zinc-400"><tr><th className="py-2 pr-4">Ticker</th><th className="py-2 pr-4">Exp</th><th className="py-2 pr-4">Strike</th><th className="py-2 pr-4">Side</th><th className="py-2 pr-4">Bid/Ask</th><th className="py-2 pr-4">Vol</th><th className="py-2 pr-4">OI</th><th className="py-2 pr-4">IV</th><th className="py-2 pr-4">Δ</th><th className="py-2 pr-4">Spread</th></tr></thead>
                <tbody>
                  {mockChain.map((c) => (
                    <tr key={`${c.ticker}-${c.side}-${c.strike}`} className="border-t border-white/10">
                      <td className="py-3 pr-4 text-white">{c.ticker}</td><td className="py-3 pr-4">{c.expiry}</td><td className="py-3 pr-4">{c.strike}</td><td className="py-3 pr-4">{c.side}</td><td className="py-3 pr-4">{c.bid.toFixed(2)} / {c.ask.toFixed(2)}</td><td className="py-3 pr-4">{c.volume}</td><td className="py-3 pr-4">{c.openInterest}</td><td className="py-3 pr-4">{c.iv.toFixed(1)}%</td><td className="py-3 pr-4">{c.delta?.toFixed(2)}</td><td className="py-3 pr-4">{c.spreadPct.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass p-5">
            <SectionTitle title="Open positions" subtitle="Manage risk, exits, and trade quality" />
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm"><thead className="text-left text-zinc-400"><tr><th className="py-2 pr-4">Ticker</th><th className="py-2 pr-4">Contract</th><th className="py-2 pr-4">Entry</th><th className="py-2 pr-4">Now</th><th className="py-2 pr-4">Qty</th><th className="py-2 pr-4">P&L</th><th className="py-2 pr-4">Stop</th><th className="py-2 pr-4">Target</th><th className="py-2 pr-4">Time</th><th className="py-2 pr-4">Tag</th></tr></thead><tbody>{mockPositions.map((p) => { const pnl = (p.current - p.entry) * p.quantity * 100; return <tr key={p.contract} className="border-t border-white/10"><td className="py-3 pr-4 text-white">{p.ticker}</td><td className="py-3 pr-4">{p.contract}</td><td className="py-3 pr-4">{p.entry.toFixed(2)}</td><td className="py-3 pr-4">{p.current.toFixed(2)}</td><td className="py-3 pr-4">{p.quantity}</td><td className={`py-3 pr-4 ${pnl >= 0 ? "text-emerald-300" : "text-rose-300"}`}>{fmtPnl(pnl)}</td><td className="py-3 pr-4">{p.stop.toFixed(2)}</td><td className="py-3 pr-4">{p.target.toFixed(2)}</td><td className="py-3 pr-4">{p.minutesInTrade}m</td><td className="py-3 pr-4"><span className={`rounded-full border px-2 py-0.5 text-xs ${p.riskTag === "green" ? "border-emerald-400/30 bg-emerald-500/20 text-emerald-200" : p.riskTag === "yellow" ? "border-amber-400/30 bg-amber-500/20 text-amber-200" : "border-red-400/30 bg-red-500/20 text-red-200"}`}>{p.conviction} / {p.riskTag}</span></td></tr> })}</tbody></table>
            </div>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-3">
          <div className="glass p-5 xl:col-span-2">
            <SectionTitle title="Trade journal" subtitle="History, filters, and recurring mistakes" />
            <div className="mt-4 space-y-3">
              {mockJournal.map((entry) => (
                <article key={entry.id} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-center justify-between gap-3"><p className="font-medium text-white">{entry.ticker} · {entry.setup}</p><span className={`text-xs ${entry.result === "green" ? "text-emerald-300" : entry.result === "red" ? "text-rose-300" : "text-zinc-300"}`}>{entry.result}</span></div>
                  <p className="mt-2 text-sm text-zinc-400">In: {entry.reasonIn}</p>
                  <p className="mt-1 text-sm text-zinc-400">Out: {entry.reasonOut || "—"}</p>
                  <p className="mt-1 text-sm text-zinc-400">Lesson: {entry.lesson}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="glass p-5">
            <SectionTitle title="Alerts & insights" subtitle="Short, practical callouts" />
            <div className="mt-4 space-y-2 text-sm text-zinc-300">{tradingAlerts.map((a) => <div key={a} className="rounded-xl border border-white/10 bg-black/20 p-3">{a}</div>)}</div>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) { return (<div><h3 className="text-lg font-semibold text-white">{title}</h3><p className="mt-1 text-sm text-zinc-400">{subtitle}</p></div>); }
function Metric({ label, value, tone }: { label: string; value: string; tone: "emerald" | "amber" | "rose" | "cyan" }) { const cls = tone === 'emerald' ? 'text-emerald-300' : tone === 'amber' ? 'text-amber-300' : tone === 'rose' ? 'text-rose-300' : 'text-cyan-300'; return (<div className="glass p-4"><p className="text-xs uppercase tracking-[0.18em] text-zinc-500">{label}</p><p className={`mt-2 text-2xl font-semibold ${cls}`}>{value}</p></div>); }
function InfoRow({ label, value }: { label: string; value: string }) { return (<div className="flex items-center justify-between gap-4 border-b border-white/5 pb-2"><span className="text-zinc-500">{label}</span><span className="text-zinc-100">{value}</span></div>); }
function fmtPnl(v: number) { return `${v >= 0 ? '+' : ''}$${Math.abs(v).toLocaleString()}`; }
