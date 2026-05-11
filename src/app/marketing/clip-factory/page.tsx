"use client";

import { useState } from "react";
import Link from "next/link";

type ClipResult = unknown;

export default function ClipFactoryPage() {
  const [business, setBusiness] = useState("Cozy Digital");
  const [offer, setOffer] = useState("Social media growth services");
  const [audience, setAudience] = useState("Barbershop owners and local service businesses");
  const [platform, setPlatform] = useState("Instagram Reels");
  const [tone, setTone] = useState("Premium, direct-response");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ClipResult | null>(null);

  async function generate() {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/clip-factory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ business, offer, audience, platform, tone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Generation failed");
      setResult(data.result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-black/25 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Unique Mechanism</p>
        <h1 className="mt-2 text-3xl font-semibold">Clip Factory (Gemini)</h1>
        <p className="mt-2 text-zinc-300">Generate premium ad clip angles, hooks, shot lists, captions, and hashtags.</p>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <input className="input" value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="Business" />
          <input className="input" value={offer} onChange={(e) => setOffer(e.target.value)} placeholder="Offer" />
          <input className="input" value={audience} onChange={(e) => setAudience(e.target.value)} placeholder="Audience" />
          <input className="input" value={platform} onChange={(e) => setPlatform(e.target.value)} placeholder="Platform" />
          <input className="input md:col-span-2" value={tone} onChange={(e) => setTone(e.target.value)} placeholder="Tone" />
        </div>

        <div className="mt-5 flex gap-2">
          <button className="btn btn-primary" onClick={generate} disabled={loading}>{loading ? "Generating..." : "Generate Clip Pack"}</button>
          <Link className="btn" href="/portal">Back to Portal</Link>
        </div>

        {error ? <p className="mt-4 text-sm text-red-300">{error}</p> : null}

        {result ? (
          <pre className="mt-5 overflow-auto rounded-xl border border-white/10 bg-black/40 p-4 text-xs text-zinc-200">{JSON.stringify(result, null, 2)}</pre>
        ) : null}
      </div>
    </main>
  );
}
