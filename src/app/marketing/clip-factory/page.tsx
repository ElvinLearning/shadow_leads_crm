import Link from "next/link";

export default function ClipFactoryPage() {
  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-black/25 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Unique Mechanism</p>
        <h1 className="mt-2 text-3xl font-semibold">Clip Factory (Gemini)</h1>
        <p className="mt-2 text-zinc-300">Generate short-form clip angles, hooks, and visual concepts for Reels/TikTok ads and organic content.</p>
        <div className="mt-5 rounded-xl border border-amber-300/20 bg-amber-500/10 p-4 text-sm text-zinc-200">
          Tip: Keep prompts offer-specific (service, audience, CTA) to get higher-converting clip concepts.
        </div>
        <div className="mt-5 flex gap-2">
          <Link className="btn btn-primary" href="/scripts">Open Script Vault</Link>
          <Link className="btn" href="/portal">Back to Portal</Link>
        </div>
      </div>
    </main>
  );
}
