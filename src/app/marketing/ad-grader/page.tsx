import Link from "next/link";

export default function AdGraderPage() {
  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-black/25 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Unique Mechanism</p>
        <h1 className="mt-2 text-3xl font-semibold">Ad Grader</h1>
        <p className="mt-2 text-zinc-300">Score your ads on hook strength, offer clarity, visual hierarchy, and conversion CTA.</p>
        <div className="mt-5 flex gap-2">
          <Link className="btn btn-primary" href="/marketing/social-grader">Open Ad Grader Tool</Link>
          <Link className="btn" href="/portal">Back to Portal</Link>
        </div>
      </div>
    </main>
  );
}
